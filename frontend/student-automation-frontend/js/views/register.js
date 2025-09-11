import { register } from '../services/authService.js';
import { toast } from '../ui.js';

export function RegisterView(){
  const v = document.getElementById('view');
  v.innerHTML = `<div class="card" style="max-width:520px">
    <h2>Register</h2>
    <div class="inline-form">
      <input id="f" placeholder="Full Name" />
      <input id="u" placeholder="Username" />
      <input id="p" placeholder="Password" type="password" />
      <select id="r">
        <option>Student</option>
        <option>Teacher</option>
        <option>Admin</option>
      </select>
      <button id="btn">Create</button>
    </div>
  </div>`;
  document.getElementById('btn').addEventListener('click', ()=>{
    const res = register(
      document.getElementById('u').value.trim(),
      document.getElementById('p').value,
      document.getElementById('r').value,
      document.getElementById('f').value.trim()
    );
    if (res.ok){ toast('Registered, please login'); location.hash = '#/login'; }
    else toast(res.error,'error');
  });
}
