import { DataService, toCSV } from '../services/dataService.js';
import { download } from '../services/exportService.js';
import { toast } from '../ui.js';

export function StudentsView(){
  const v = document.getElementById('view');
  v.innerHTML = `<div class="card">
    <h2>Students</h2>
    <div class="inline-form">
      <input id="fullName" placeholder="Full Name"/>
      <input id="email" placeholder="Email"/>
      <button id="save">Save</button>
      <button id="export" class="ghost">Export CSV</button>
    </div>
    <hr/>
    <table class="table" id="tbl"></table>
  </div>`;
  const render = ()=>{
    const rows = DataService.list('students');
    const tbl = document.getElementById('tbl');
    tbl.innerHTML = '<tr><th>Id</th><th>Full Name</th><th>Email</th><th></th></tr>' + rows.map(r=>`<tr>
      <td>${r.id}</td><td>${r.fullName}</td><td>${r.email}</td>
      <td class="table-actions">
        <button data-id="${r.id}" class="ghost del">Sil</button>
      </td>
    </tr>`).join('');
    tbl.querySelectorAll('.del').forEach(b=> b.addEventListener('click', e=>{
      DataService.remove('students', Number(e.target.getAttribute('data-id'))); toast('Silindi'); render();
    }));
    document.getElementById('export').onclick = ()=> download('students.csv', toCSV(rows), 'text/csv');
  };
  document.getElementById('save').onclick = ()=>{
    const item = { id:0, fullName:document.getElementById('fullName').value.trim(), email:document.getElementById('email').value.trim() };
    if (!item.fullName) return toast('Name required');
    DataService.upsert('students', item); toast('Kaydedildi'); render();
  };
  render();
}
