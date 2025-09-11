import { DataService } from '../services/dataService.js';
import { toast } from '../ui.js';

export function TeachersView(){
  const v = document.getElementById('view');
  v.innerHTML = `<div class="card">
    <h2>Teachers</h2>
    <div class="inline-form">
      <input id="fullName" placeholder="Full Name"/>
      <input id="department" placeholder="Department"/>
      <button id="save">Save</button>
    </div>
    <hr/>
    <table class="table" id="tbl"></table>
  </div>`;
  const render = ()=>{
    const rows = DataService.list('teachers');
    const tbl = document.getElementById('tbl');
    tbl.innerHTML = '<tr><th>Id</th><th>Full Name</th><th>Department</th><th></th></tr>' + rows.map(r=>`<tr>
      <td>${r.id}</td><td>${r.fullName}</td><td>${r.department}</td>
      <td class="table-actions"><button data-id="${r.id}" class="ghost del">Sil</button></td></tr>`).join('');
    tbl.querySelectorAll('.del').forEach(b=> b.addEventListener('click', e=>{
      DataService.remove('teachers', Number(e.target.getAttribute('data-id'))); toast('Silindi'); render();
    }));
  };
  document.getElementById('save').onclick = ()=>{
    const item = { id:0, fullName:document.getElementById('fullName').value.trim(), department:document.getElementById('department').value.trim() };
    if (!item.fullName) return toast('Name required');
    DataService.upsert('teachers', item); toast('Kaydedildi'); render();
  };
  render();
}
