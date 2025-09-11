import { read, write } from '../store.js';

const KEY_SESSION = 'currentUser';

export function register(username, password, role, fullName){
  const db = read();
  if (db.users.some(u=>u.username===username)) return { ok:false, error:'Username exists' };
  const id = (db.users.at(-1)?.id || 0) + 1;
  db.users.push({id, username, password, role, fullName});
  write(db);
  return { ok:true };
}

export function login(username, password){
  const db = read();
  const u = db.users.find(u=>u.username===username && u.password===password);
  if(!u) return {ok:false, error:'Invalid credentials'};
  localStorage.setItem(KEY_SESSION, JSON.stringify(u));
  return {ok:true, user:u};
}
export function logout(){ localStorage.removeItem(KEY_SESSION); }
export function getCurrentUser(){ return JSON.parse(localStorage.getItem(KEY_SESSION) || 'null'); }
