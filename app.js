// Minimal JS to wire form -> preview and export
const form = document.getElementById('resumeForm');
const updateBtn = document.getElementById('updatePreview');
const exportPdfBtn = document.getElementById('exportPdf');
const downloadJsonBtn = document.getElementById('downloadJson');
const loadSampleBtn = document.getElementById('loadSample');
const templateSelect = document.getElementById('templateSelect');

function parseLines(text){
  return text.split('\n').map(s => s.trim()).filter(Boolean);
}

function render(data){
  // classic
  document.getElementById('p-name').innerText = data.name || '';
  document.getElementById('p-title').innerText = data.title || '';
  document.getElementById('p-summary').innerText = data.summary || '';
  const expList = document.getElementById('p-experience'); expList.innerHTML = '';
  parseLines(data.experience||'').forEach(line => {
    const li = document.createElement('li'); li.innerText = line; expList.appendChild(li);
  });
  const eduList = document.getElementById('p-education'); eduList.innerHTML = '';
  parseLines(data.education||'').forEach(line => {
    const li = document.createElement('li'); li.innerText = line; eduList.appendChild(li);
  });
  document.getElementById('p-skills').innerText = data.skills || '';
  document.getElementById('p-website').innerText = data.website || '';

  // modern
  document.getElementById('m-name').innerText = data.name || '';
  document.getElementById('m-title').innerText = data.title || '';
  document.getElementById('m-summary').innerText = data.summary || '';
  const mexp = document.getElementById('m-experience'); mexp.innerHTML = '';
  parseLines(data.experience||'').forEach(line => {
    const li = document.createElement('li'); li.innerText = line; mexp.appendChild(li);
  });
  const medu = document.getElementById('m-education'); medu.innerHTML = '';
  parseLines(data.education||'').forEach(line => {
    const li = document.createElement('li'); li.innerText = line; medu.appendChild(li);
  });
  document.getElementById('m-skills').innerText = data.skills || '';
  document.getElementById('m-website').innerText = data.website || '';

  // template switch
  document.querySelectorAll('.template').forEach(t => t.classList.add('hidden'));
  const sel = templateSelect.value === 'modern' ? 'template-modern' : 'template-classic';
  document.getElementById(sel).classList.remove('hidden');
}

function getFormData(){
  const fd = new FormData(form);
  return {
    name: fd.get('name') || '',
    title: fd.get('title') || '',
    summary: fd.get('summary') || '',
    experience: fd.get('experience') || '',
    education: fd.get('education') || '',
    skills: fd.get('skills') || '',
    website: fd.get('website') || ''
  };
}

updateBtn.addEventListener('click', () => {
  const data = getFormData();
  render(data);
});

// Export to PDF using html2pdf
exportPdfBtn.addEventListener('click', () => {
  const sel = templateSelect.value === 'modern' ? document.getElementById('template-modern') : document.getElementById('template-classic');
  const opt = {
    margin:       0.4,
    filename:     (document.getElementById('p-name').innerText || 'resume').replace(/\s+/g,'_') + '.pdf',
    image:        { type: 'jpeg', quality: 0.98 },
    html2canvas:  { scale: 2 },
    jsPDF:        { unit: 'in', format: 'a4', orientation: 'portrait' }
  };
  // clone to avoid on-screen layout issues
  const clone = sel.cloneNode(true);
  clone.style.padding = '20px';
  const wrapper = document.createElement('div');
  wrapper.appendChild(clone);
  html2pdf().from(wrapper).set(opt).save();
});

// Download JSON
downloadJsonBtn.addEventListener('click', () => {
  const data = getFormData();
  const blob = new Blob([JSON.stringify(data, null, 2)], {type:'application/json'});
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url; a.download = (data.name||'resume') + '.json'; document.body.appendChild(a); a.click(); a.remove();
  URL.revokeObjectURL(url);
});

// Load sample
loadSampleBtn.addEventListener('click', () => {
  const sample = {
    name: "Jane Doe",
    title: "Frontend Developer",
    summary: "Frontend developer with 4+ years building modern web apps. Skilled in React, accessibility, and UI design.",
    experience: "Senior Frontend Engineer | Acme Co | 2022–Present\nFrontend Developer | BetaLabs | 2019–2022",
    education: "B.Sc. Computer Science | University X | 2015–2019",
    skills: "JavaScript, React, CSS, HTML, TypeScript",
    website: "https://janedoe.dev"
  };
  // fill form
  for(const k in sample){
    const el = form.querySelector('[name="'+k+'"]');
    if(el) el.value = sample[k];
  }
  render(sample);
});

// template change updates preview style
templateSelect.addEventListener('change', () => {
  const data = getFormData();
  render(data);
});

// initial render with empty
render({});
