const KEY = 'app-data';

const seed = {
  users: [
    {id:1, username:'admin', password:'admin', role:'Admin', fullName:'System Admin'},
    {id:2, username:'teacher', password:'teacher', role:'Teacher', fullName:'Jane Teacher'},
    {id:3, username:'student', password:'student', role:'Student', fullName:'John Student'}
  ],
  students: [{id:1, fullName:'John Student', email:'john@example.com'}],
  teachers: [{id:1, fullName:'Jane Teacher', department:'Math'}],
  courses: [{id:1, name:'Algebra I', status:'Started', teacherId:1}],
  enrollments: [{id:1, courseId:1, studentId:1}],
  grades: [{id:1, courseId:1, studentId:1, value:85}],
  attendance: [{id:1, courseId:1, studentId:1, week:1, present:true}]
};

export function ensureSeed(){
  const data = localStorage.getItem(KEY);
  if (!data){
    localStorage.setItem(KEY, JSON.stringify(seed));
  }
}

export function read(){
  return JSON.parse(localStorage.getItem(KEY) || JSON.stringify(seed));
}
export function write(data){
  localStorage.setItem(KEY, JSON.stringify(data));
}
export function nextId(list){ return list.length ? Math.max(...list.map(x=>x.id))+1 : 1; }
