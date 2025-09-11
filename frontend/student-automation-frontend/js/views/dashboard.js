import { read } from '../store.js';

export function DashboardView(){
  const v = document.getElementById('view');
  const db = read();
  const totalStudents = db.students.length;
  const totalTeachers = db.teachers.length;
  const totalCourses = db.courses.length;
  const grades = db.grades.map(g=>g.value);
  const avg = grades.length ? Math.round(grades.reduce((a,b)=>a+b,0)/grades.length) : 0;

  v.innerHTML = `<div class="grid">
    <div class="card col-3 kpi"><span class="text-muted">Students</span><span class="num">${totalStudents}</span></div>
    <div class="card col-3 kpi"><span class="text-muted">Teachers</span><span class="num">${totalTeachers}</span></div>
    <div class="card col-3 kpi"><span class="text-muted">Courses</span><span class="num">${totalCourses}</span></div>
    <div class="card col-3 kpi"><span class="text-muted">Average Grade</span><span class="num">${avg}</span></div>
    <div class="card col-12"><canvas id="gradeChart" height="80"></canvas></div>
  </div>`;

  const ctx = document.getElementById('gradeChart');
  new Chart(ctx, {
    type: 'bar',
    data: {
      labels: grades.map((_,i)=>'G'+(i+1)),
      datasets: [{ label: 'Grades', data: grades }]
    },
    options: { responsive:true, plugins:{ legend:{ display:false } } }
  });
}
