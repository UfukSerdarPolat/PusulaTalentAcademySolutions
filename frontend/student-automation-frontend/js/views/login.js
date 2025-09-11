import { login } from '../services/authService.js';
import { renderTopbar, toast } from '../ui.js';

export function LoginView(){
  const v = document.getElementById('view');
  v.innerHTML = `<div class="card" style="max-width:420px">
    <h2>Login</h2>
    <div class="inline-form">
      <input id="u" placeholder="Username" />
      <input id="p" placeholder="Password" type="password" />
      <button id="btn">Login</button>
    </div>
    <p class="text-muted">Test users: admin/admin, teacher/teacher, student/student</p>
    <p>Hesabın yok mu? <a href="#/register">Register</a></p>
  </div>`;
  document.getElementById('btn').addEventListener('click', ()=>{
    const u = document.getElementById('u').value.trim();
    const p = document.getElementById('p').value;
    const res = login(u,p);
    if (res.ok){ toast('Welcome!'); renderTopbar(); location.hash = '#/'; }
    else toast(res.error,'error');
  });
}
