(() => {
  const $ = id => document.getElementById(id);
  const tabFile = $('tab-file'), tabUrl = $('tab-url');
  const panelFile = $('panel-file'), panelUrl = $('panel-url');
  const fileInput = $('file-input'), dropzone = $('dropzone');
  const feedback = $('feedback'), canvas = $('canvas'), ctx = canvas.getContext('2d', {willReadFrequently:true});
  let currentObjectUrl = null;
  const HISTORY_KEY = 'qrscan-history-v1';

  function setTab(which) {
    const isFile = which === 'file';
    tabFile.classList.toggle('active', isFile); tabUrl.classList.toggle('active', !isFile);
    tabFile.setAttribute('aria-selected', String(isFile)); tabUrl.setAttribute('aria-selected', String(!isFile));
    panelFile.classList.toggle('hidden', !isFile); panelUrl.classList.toggle('hidden', isFile);
    setFeedback('');
  }
  tabFile.addEventListener('click', () => setTab('file'));
  tabUrl.addEventListener('click', () => setTab('url'));

  function setFeedback(message, kind='') {
    feedback.textContent = message;
    feedback.className = 'feedback' + (kind ? ' ' + kind : '');
  }
  function showPreview(src, name) {
    $('preview').src = src; $('preview-title').textContent = name || 'Image QR';
    $('preview-wrap').classList.remove('hidden');
  }
  function clearPreview() {
    $('preview-wrap').classList.add('hidden');
    $('preview').removeAttribute('src');
    if (currentObjectUrl) { URL.revokeObjectURL(currentObjectUrl); currentObjectUrl = null; }
  }
  $('clear-image').addEventListener('click', () => { clearPreview(); fileInput.value=''; $('file-name').textContent=''; setFeedback('Image retirée.'); });

  async function decodeImage(img) {
    if (!window.jsQR) throw new Error('La bibliothèque de lecture n’a pas pu être chargée. Vérifiez votre connexion puis rechargez la page.');
    const maxSide = 2600;
    let w = img.naturalWidth || img.width, h = img.naturalHeight || img.height;
    if (!w || !h) throw new Error('Impossible de lire cette image.');
    const scale = Math.min(1, maxSide / Math.max(w,h));
    canvas.width = Math.round(w*scale); canvas.height = Math.round(h*scale);
    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
    const pixels = ctx.getImageData(0,0,canvas.width,canvas.height);
    const code = jsQR(pixels.data, pixels.width, pixels.height, {inversionAttempts:'attemptBoth'});
    if (!code) throw new Error('Aucun QR code détecté. Essayez une image plus nette ou mieux cadrée.');
    displayResult(code.data);
    saveHistory(code.data);
    setFeedback('QR code décodé avec succès.', 'success');
  }

  function displayResult(value) {
    $('result-empty').classList.add('hidden');
    $('result-content').classList.remove('hidden');
    $('result-state').textContent = 'DÉCODÉ';
    $('result-state').style.color = '#67d6a0';
    $('result-text').textContent = value;
    const isUrl = /^https?:\/\/\S+$/i.test(value);
    $('result-type').textContent = isUrl ? 'LIEN DÉTECTÉ' : 'TEXTE DÉTECTÉ';
    const open = $('open-result');
    if (isUrl) { open.href = value; open.classList.remove('hidden'); }
    else { open.classList.add('hidden'); open.removeAttribute('href'); }
  }
  function showError(err) {
    setFeedback(err && err.message ? err.message : 'Une erreur est survenue.', 'error');
    $('result-state').textContent = 'ÉCHEC';
    $('result-state').style.color = '#ff6673';
  }
  function loadFile(file) {
    if (!file) return;
    if (!file.type.startsWith('image/')) { showError(new Error('Veuillez sélectionner un fichier image.')); return; }
    clearPreview();
    currentObjectUrl = URL.createObjectURL(file);
    showPreview(currentObjectUrl, file.name);
    $('file-name').textContent = file.name;
    setFeedback('Lecture de l’image…');
    const img = new Image();
    img.onload = () => decodeImage(img).catch(showError);
    img.onerror = () => showError(new Error('Cette image ne peut pas être ouverte.'));
    img.src = currentObjectUrl;
  }
  fileInput.addEventListener('change', e => loadFile(e.target.files[0]));
  ['dragenter','dragover'].forEach(ev => dropzone.addEventListener(ev, e => { e.preventDefault(); dropzone.classList.add('dragover'); }));
  ['dragleave','drop'].forEach(ev => dropzone.addEventListener(ev, e => { e.preventDefault(); dropzone.classList.remove('dragover'); }));
  dropzone.addEventListener('drop', e => loadFile(e.dataTransfer.files[0]));

  $('scan-url').addEventListener('click', async () => {
    const url = $('image-url').value.trim();
    if (!url) { setFeedback('Collez d’abord une URL d’image.', 'error'); return; }
    let parsed;
    try { parsed = new URL(url); } catch { setFeedback('Cette URL ne semble pas valide.', 'error'); return; }
    if (!['http:','https:'].includes(parsed.protocol)) { setFeedback('Utilisez une URL HTTP ou HTTPS.', 'error'); return; }
    clearPreview(); setFeedback('Chargement de l’image distante…');
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => { showPreview(url, parsed.hostname); decodeImage(img).catch(err => {
      if (err.name === 'SecurityError') showError(new Error('Le serveur de cette image bloque l’accès externe (CORS). Téléchargez l’image puis importez-la depuis votre appareil.'));
      else showError(err);
    }); };
    img.onerror = () => showError(new Error('Impossible de charger cette image. Vérifiez l’URL et les autorisations CORS du serveur.'));
    img.src = url;
  });
  $('image-url').addEventListener('keydown', e => { if (e.key === 'Enter') $('scan-url').click(); });
  $('copy-result').addEventListener('click', async () => {
    const value = $('result-text').textContent;
    try { await navigator.clipboard.writeText(value); $('copy-result').textContent='COPIÉ ✓'; setTimeout(()=>$('copy-result').textContent='COPIER LE RÉSULTAT',1600); }
    catch { setFeedback('Copie impossible dans ce navigateur. Sélectionnez le texte pour le copier.', 'error'); }
  });

  function getHistory() { try { return JSON.parse(localStorage.getItem(HISTORY_KEY) || '[]'); } catch { return []; } }
  function saveHistory(value) {
    const items = getHistory();
    items.unshift({value, date:new Date().toISOString()});
    const unique = items.filter((item,index,arr)=>arr.findIndex(x=>x.value===item.value)===index).slice(0,20);
    try { localStorage.setItem(HISTORY_KEY, JSON.stringify(unique)); } catch {}
    renderHistory();
  }
  function renderHistory() {
    const list = $('history-list'), items = getHistory();
    list.replaceChildren();
    if (!items.length) { const empty=document.createElement('div'); empty.className='history-empty'; empty.textContent='Vos derniers scans apparaîtront ici.'; list.append(empty); return; }
    items.forEach(item => {
      const row=document.createElement('div'); row.className='history-item';
      const sym=document.createElement('span'); sym.className='history-symbol'; sym.textContent='⌗';
      const detail=document.createElement('div'); detail.className='history-detail';
      const strong=document.createElement('strong'); strong.textContent=item.value;
      const small=document.createElement('small'); small.textContent=new Date(item.date).toLocaleString('fr-FR');
      detail.append(strong,small);
      const copy=document.createElement('button'); copy.type='button'; copy.title='Copier'; copy.setAttribute('aria-label','Copier cet élément'); copy.textContent='⧉';
      copy.addEventListener('click', async()=>{try{await navigator.clipboard.writeText(item.value);copy.textContent='✓';setTimeout(()=>copy.textContent='⧉',1200)}catch{}});
      row.append(sym,detail,copy); list.append(row);
    });
  }
  $('clear-history').addEventListener('click', () => { localStorage.removeItem(HISTORY_KEY); renderHistory(); });
  renderHistory();
})();