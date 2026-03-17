let books = [
  {id:1,title:'Introduction to Physics',author:'H.C. Verma',genre:'Science',isbn:'978-001',copies:3,avail:2,shelf:'A-01',desc:'Classic physics textbook'},
  {id:2,title:'Higher Mathematics',author:'S.L. Loney',genre:'Mathematics',isbn:'978-002',copies:2,avail:2,shelf:'B-03',desc:'Advanced maths guide'},
  {id:3,title:'World History',author:'Arjun Dev',genre:'History',isbn:'978-003',copies:4,avail:3,shelf:'C-07',desc:'Comprehensive world history'}
];

let members = [
  {id:1,name:'Akshay kale',sid:'STU001',email:'akshay@college.edu',dept:'Computer Science',books:1},
  {id:2,name:'Ram',sid:'STU002',email:'ram@college.edu',dept:'Physics',books:2}
];

let issues=[
{
  id:1,bid:5,mid:1,on:'2025-01-10',due:'2025-01-24'}
];

function nav(id, el)
{
document.querySelectorAll('.sec').forEach(s=>s.classList.remove('active'));
document.querySelectorAll('.nav-item').forEach(n=>n.classList.remove('active'));
document.getElementById('sec-'+id).classList.add('active');
}

renderDash();
