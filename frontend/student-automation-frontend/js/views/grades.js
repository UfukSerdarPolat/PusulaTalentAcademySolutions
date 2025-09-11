import { DataService } from '../services/dataService.js';
import { toast } from '../ui.js';

export function GradesView(){
  const v = document.getElementById('view');
  v.innerHTML = `<div class="card">
    <h2>Grades & Attendance</h2>
    <h3>Grades</h3>
    <div class="inline-form">
      <input id="gCourse" class="small" type="number" placeholder="CourseId"/>
      <input id="gStudent" class="small" type="number" placeholder="StudentId"/>
      <input id="gValue" class="small" type="number" placeholder="Grade"/>
      <button id="saveGrade">Save</button>
    </div>
    <table class="table" id="tblGrades"></table>
    <hr/>
    <h3>Attendance</h3>
    <div class="inline-form">
      <input id="aCourse" class="small" type="number" placeholder="CourseId"/>
      <input id="aStudent" class="small" type="number" placeholder="StudentId"/>
      <input id="aWeek" class="small" type="number" placeholder="Week"/>
      <select id="aPresent" class="select-small"><option>true</option><option>false</option></select>
      <button id="saveAtt">Save</button>
    </div>
    <table class="table" id="tblAtt"></table>
  </div>`;
  const render = ()=>{
    const gs = DataService.list('grades');
    document.getElementById('tblGrades').innerHTML = '<tr><th>Id</th><th>Course</th><th>Student</th><th>Value</th><th></th></tr>' + gs.map(r=>`<tr>
      <td>${r.id}</td><td>${r.courseId}</td><td>${r.studentId}</td><td>${r.value}</td>
      <td><button data-id="${r.id}" class="ghost delg">Sil</button></td>
    </tr>`).join('');
    document.querySelectorAll('.delg').forEach(b=> b.addEventListener('click', e=>{
      DataService.remove('grades', Number(e.target.getAttribute('data-id'))); toast('Silindi'); render();
    }));
    const att = DataService.list('attendance');
    document.getElementById('tblAtt').innerHTML = '<tr><th>Id</th><th>Course</th><th>Student</th><th>Week</th><th>Present</th><th></th></tr>' + att.map(r=>`<tr>
      <td>${r.id}</td><td>${r.courseId}</td><td>${r.studentId}</td><td>${r.week}</td><td>${r.present}</td>
      <td><button data-id="${r.id}" class="ghost dela">Sil</button></td>
    </tr>`).join('');
    document.querySelectorAll('.dela').forEach(b=> b.addEventListener('click', e=>{
      DataService.remove('attendance', Number(e.target.getAttribute('data-id'))); toast('Silindi'); render();
    }));
  };
  document.getElementById('saveGrade').onclick = ()=>{
    const item = {
      id:0,
      courseId:Number(document.getElementById('gCourse').value||0),
      studentId:Number(document.getElementById('gStudent').value||0),
      value:Number(document.getElementById('gValue').value||0)
    };
    if (!item.courseId || !item.studentId) return toast('Course/Student required');
    DataService.upsert('grades', item); toast('Grade saved'); render();
  };
  document.getElementById('saveAtt').onclick = ()=>{
    const item = {
      id:0,
      courseId:Number(document.getElementById('aCourse').value||0),
      studentId:Number(document.getElementById('aStudent').value||0),
      week:Number(document.getElementById('aWeek').value||0),
      present: document.getElementById('aPresent').value === 'true'
    };
    if (!item.courseId || !item.studentId) return toast('Course/Student required');
    DataService.upsert('attendance', item); toast('Attendance saved'); render();
  };
  render();
}
