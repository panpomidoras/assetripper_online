const input=document.getElementById('fileInput');
const zone=document.getElementById('dropzone');
const list=document.getElementById('fileList');
const analyze=document.getElementById('analyze');
let chosen=[];
function render(files){
  chosen=[...files];
  if(!chosen.length){list.innerHTML='<span class="muted">Nie wybrano jeszcze żadnych plików.</span>';analyze.disabled=true;return;}
  list.innerHTML=chosen.map(f=>`<div class="file-item"><span>▧ ${escapeHtml(f.name)}</span><span class="muted">${(f.size/1024/1024).toFixed(2)} MB</span></div>`).join('');
  analyze.disabled=false;
}
function escapeHtml(s){return s.replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
input.addEventListener('change',e=>render(e.target.files));
['dragenter','dragover'].forEach(ev=>zone.addEventListener(ev,e=>{e.preventDefault();zone.classList.add('over')}));
['dragleave','drop'].forEach(ev=>zone.addEventListener(ev,e=>{e.preventDefault();zone.classList.remove('over')}));
zone.addEventListener('drop',e=>render(e.dataTransfer.files));
analyze.addEventListener('click',()=>alert('Interfejs działa, ale backend AssetRipper nie został jeszcze podłączony. Wybrane pliki pozostały na Twoim urządzeniu i nie zostały wysłane.'));
