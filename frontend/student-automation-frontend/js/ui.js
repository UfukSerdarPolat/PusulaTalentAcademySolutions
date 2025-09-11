import { getCurrentUser, logout } from './services/authService.js';

export function renderSidebar(){
  const el = document.getElementById('sidebar');
  el.innerHTML = `<ul class="nav-list">
    <li><a href="#/">Dashboard</a></li>
    <li><a href="#/students">Students</a></li>
    <li><a href="#/teachers">Teachers</a></li>
    <li><a href="#/courses">Courses</a></li>
    <li><a href="#/grades">Grades</a></li>
  </ul>`;
}

export function renderTopbar(){
  const user = getCurrentUser();
  const el = document.getElementById('topbarUser');
  if (!user){
    el.innerHTML = `<a href="#/login" class="pill">Login</a>`;
  } else {
    el.innerHTML = `<span class="pill">${user.fullName} • ${user.role}</span>
    <button class="ghost" id="btnLogout">Logout</button>`;
    document.getElementById('btnLogout').addEventListener('click', ()=>{
      logout(); location.hash = '#/login';
    });
  }
}

export function toast(msg){
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.remove('hidden');
  setTimeout(()=> t.classList.add('show'), 10);
  setTimeout(()=>{
    t.classList.remove('show');
    setTimeout(()=> t.classList.add('hidden'), 180);
  }, 1600);
}
