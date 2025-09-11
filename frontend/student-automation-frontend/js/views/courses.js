import { DataService } from '../services/dataService.js';
import { toast } from '../ui.js';

export function CoursesView(){
  const v = document.getElementById('view');
  v.innerHTML = `<div class="card">
    <h2>Courses</h2>
    <div class="inline-form">
      <input id="name" placeholder="Course Name"/>
      <select id="status" class="select-small">
        <option>Started</option>
        <option>Finished</option>
      </select>
      <input id="teacherId" class="small" type="number" placeholder="TeacherId"/>
      <button id="save">Save</button>
    </div>
    <hr/>
    <table class="table" id="tbl"></table>
  </div>`;
  const render = ()=>{
    const rows = DataService.list('courses');
    const tbl = document.getElementById('tbl');
    tbl.innerHTML = '<tr><th>Id</th><th>Name</th><th>Status</th><th>TeacherId</th><th></th></tr>' + rows.map(r=>`<tr>
      <td>${r.id}</td><td>${r.name}</td><td>${r.status}</td><td>${r.teacherId}</td>
      <td class="table-actions"><button data-id="${r.id}" class="ghost del">Sil</button></td></tr>`).join('');
    tbl.querySelectorAll('.del').forEach(b=> b.addEventListener('click', e=>{
      DataService.remove('courses', Number(e.target.getAttribute('data-id'))); toast('Silindi'); render();
    }));
  };
  document.getElementById('save').onclick = ()=>{
    const item = {
      id:0, name:document.getElementById('name').value.trim(),
      status:document.getElementById('status').value,
      teacherId:Number(document.getElementById('teacherId').value||0)
    };
    if (!item.name) return toast('Name required');
    DataService.upsert('courses', item); toast('Kaydedildi'); render();
  };
  render();
}
