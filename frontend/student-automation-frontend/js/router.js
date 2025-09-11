import { getCurrentUser } from './services/authService.js';
import { LoginView } from './views/login.js';
import { RegisterView } from './views/register.js';
import { DashboardView } from './views/dashboard.js';
import { StudentsView } from './views/students.js';
import { TeachersView } from './views/teachers.js';
import { CoursesView } from './views/courses.js';
import { GradesView } from './views/grades.js';

const routes = {
  '#/login': { view: LoginView, auth: false },
  '#/register': { view: RegisterView, auth: false },
  '#/': { view: DashboardView, auth: true },
  '#/students': { view: StudentsView, auth: ['Admin','Teacher'] },
  '#/teachers': { view: TeachersView, auth: ['Admin'] },
  '#/courses': { view: CoursesView, auth: ['Admin','Teacher'] },
  '#/grades': { view: GradesView, auth: ['Admin','Teacher','Student'] },
};

function guard(route){
  const conf = routes[route] || routes['#/'];
  const user = getCurrentUser();
  if (conf.auth === false) return conf;
  if (!user) { location.hash = '#/login'; return null; }
  if (Array.isArray(conf.auth) && !conf.auth.includes(user.role)) {
    location.hash = '#/'; return null;
  }
  return conf;
}

function render(){
  const conf = guard(location.hash || '#/');
  if (!conf) return;
  document.getElementById('view').innerHTML = '';
  conf.view();
  const map = {
    '#/': 'Dashboard',
    '#/students': 'Students',
    '#/teachers': 'Teachers',
    '#/courses': 'Courses',
    '#/grades': 'Grades & Attendance',
    '#/login': 'Login',
    '#/register': 'Register',
  };
  document.getElementById('pageTitle').textContent = map[location.hash || '#/'] || 'Dashboard';
  document.querySelectorAll('#sidebar a').forEach(a=>{
    a.classList.toggle('active', a.getAttribute('href')===location.hash);
  });
}

export function initRouter(){
  window.addEventListener('hashchange', render);
  if (!location.hash) location.hash = '#/login';
  render();
}
