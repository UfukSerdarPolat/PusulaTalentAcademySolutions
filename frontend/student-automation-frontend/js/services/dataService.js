import { read, write, nextId } from '../store.js';

export const DataService = {
  list(type){ const db = read(); return structuredClone(db[type]); },
  upsert(type, item){
    const db = read();
    const list = db[type];
    if (!item.id){ item.id = nextId(list); list.push(item); }
    else{
      const i = list.findIndex(x=>x.id===item.id);
      if (i>=0) list[i]=item; else list.push(item);
    }
    write(db); return item;
  },
  remove(type, id){
    const db = read(); db[type] = db[type].filter(x=>x.id!==id); write(db);
  },
  studentCourses(studentId){
    const db = read();
    const enrolls = db.enrollments.filter(e=>e.studentId===studentId);
    return enrolls.map(e=> db.courses.find(c=>c.id===e.courseId)).filter(Boolean);
  },
  courseStudents(courseId){
    const db = read();
    const enrolls = db.enrollments.filter(e=>e.courseId===courseId);
    return enrolls.map(e=> db.students.find(s=>s.id===e.studentId)).filter(Boolean);
  },
  gradeAverageByStudent(studentId){
    const db = read();
    const gs = db.grades.filter(g=>g.studentId===studentId).map(g=>g.value);
    if (!gs.length) return 0;
    return Math.round((gs.reduce((a,b)=>a+b,0)/gs.length)*100)/100;
  }
};

export function toCSV(rows){
  if (!rows.length) return '';
  const headers = Object.keys(rows[0]);
  const esc = v => String(v).replaceAll('"','""');
  const body = rows.map(r=> headers.map(h=>`"${esc(r[h])}"`).join(',')).join('\n');
  return headers.join(',') + '\n' + body;
}
