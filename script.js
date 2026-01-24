const projects = [
  { id:1, title:'Personal Website', desc:'A responsive personal website with blog integration.', tags:['web'], details:'Built with HTML/CSS/JS. Features dynamic project rendering and responsive design.' },
  { id:2, title:'Cloud Cost Visualizer', desc:'Small dashboard to visualize cloud costs.', tags:['data','cloud'], details:'Fetches sample CSV data and renders charts.' },
  { id:3, title:'Chatbot Prototype', desc:'Prototype chatbot using transformer APIs.', tags:['web','data'], details:'Simple UI + backend integration for conversational flows.' },
  { id:4, title:'CI/CD Demo', desc:'Automated pipeline examples and docs.', tags:['cloud'], details:'Includes GitHub Actions and sample infra-as-code for deployments.' }
];

const grid = document.getElementById('projectsGrid');
const searchInput = document.getElementById('search');
const filters = document.querySelectorAll('.filter');
const modal = document.getElementById('modal');
const modalBody = document.getElementById('modalBody');
const modalClose = document.getElementById('modalClose');

function setYear(){document.getElementById('year').textContent = new Date().getFullYear()}

function render(list){
  grid.innerHTML = '';
  if(!list.length){ grid.innerHTML = '<p style="color:var(--muted)">No projects found.</p>'; return }
  list.forEach(p=>{
    const el = document.createElement('article');
    el.className = 'project-card';
    el.tabIndex = 0;
    el.innerHTML = `<h4>${p.title}</h4><p class="meta">${p.desc}</p><div class="tags">${p.tags.map(t=>`<span class="tag">${t}</span>`).join('')}</div>`;
    el.addEventListener('click',()=>openModal(p));
    el.addEventListener('keypress',e=>{ if(e.key === 'Enter') openModal(p) });
    grid.appendChild(el);
  })
}

function openModal(p){
  modal.setAttribute('aria-hidden','false');
  modalBody.innerHTML = `<h3>${p.title}</h3><p class="meta">${p.desc}</p><p>${p.details}</p><p class="tags">${p.tags.map(t=>`<span class="tag">${t}</span>`).join('')}</p>`;
}

function closeModal(){ modal.setAttribute('aria-hidden','true'); modalBody.innerHTML = '' }

modalClose.addEventListener('click',closeModal);
modal.addEventListener('click',e=>{ if(e.target === modal) closeModal() });

function applyFilter(){
  const active = document.querySelector('.filter.active').dataset.filter;
  const q = (searchInput.value||'').toLowerCase().trim();
  let res = projects.filter(p=>{
    const matchesFilter = active === 'all' ? true : p.tags.includes(active);
    const matchesQ = !q || p.title.toLowerCase().includes(q) || p.desc.toLowerCase().includes(q) || p.tags.join(' ').includes(q);
    return matchesFilter && matchesQ;
  });
  render(res);
}

filters.forEach(btn=>btn.addEventListener('click',()=>{
  filters.forEach(b=>b.classList.remove('active'));
  btn.classList.add('active');
  applyFilter();
}));

searchInput.addEventListener('input',()=>applyFilter());

setYear();
render(projects);

/* Calculator implementation */
(() => {
  const display = document.getElementById('calcDisplay');
  if(!display) return; // calculator not present

  let expr = '';

  function update(){ display.textContent = expr || '0' }

  function clearAll(){ expr = ''; update() }

  function appendKey(k){
    if(k === '.' ){
      // avoid multiple dots in the same number
      const parts = expr.split(/[^0-9.]/);
      const last = parts[parts.length-1] || '';
      if(last.includes('.')) return;
    }
    expr += k;
    update();
  }

  function applyEquals(){
    if(!expr) return;
    try{
      // Evaluate safely in strict mode
      // Note: expression is user-entered; it's local-only in this app
      // Allow digits, operators and decimal only
      const safe = expr.replace(/[^0-9+\-*/(). ]/g, '');
      const result = Function('"use strict";return (' + safe + ')')();
      expr = String(result);
    }catch(e){ expr = 'Error' }
    update();
  }

  document.querySelectorAll('.calc-btn').forEach(btn=>{
    btn.addEventListener('click', ()=>{
      const key = btn.dataset.key;
      const action = btn.dataset.action;
      if(action === 'clear'){ clearAll(); return }
      if(action === 'equals'){ applyEquals(); return }
      if(key) appendKey(key);
    });
  });

  // keyboard support
  window.addEventListener('keydown', e=>{
    const k = e.key;
    if(/^[0-9]$/.test(k) || ['+','-','*','/','.','(',')'].includes(k)){
      appendKey(k);
      e.preventDefault();
      return;
    }
    if(k === 'Enter') { applyEquals(); e.preventDefault(); return }
    if(k === 'Backspace'){ expr = expr.slice(0,-1); update(); e.preventDefault(); return }
    if(k === 'Escape'){ clearAll(); e.preventDefault(); return }
  });

})();
