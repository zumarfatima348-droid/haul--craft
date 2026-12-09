let selected=[];
function showList(){
let s=document.getElementById('search').value.trim().toLowerCase();
let f=document.getElementById('filter').value.toLowerCase();
let filtered=courses.filter(c=>(c.name.toLowerCase().includes(s)) && (f===''||c.category.toLowerCase()===f));
let box=document.getElementById('list');
if(filtered.length===0){box.textContent='Kuch nahi mila';return;}
let html='<table><tr><th>Name</th><th>Price</th><th>Action</th></tr>';
filtered.forEach(c=>{html+='<tr><td>'+c.name+'</td><td>PKR '+c.price+'</td><td><button onclick="addItem('+c.id+')">Add</button></td></tr>';});
box.innerHTML=html+'</table>';
}
function addItem(id){
let f=selected.find(x=>x.id===id);
if(f){if(f.qty>=4){alert('Max 4!');return;} f.qty++;}
else{let c=courses.find(x=>x.id===id); selected.push({id:c.id,name:c.name,price:c.price,qty:1});}
showPlan();
}
function showPlan(){
let p=document.getElementById('plan');
if(selected.length===0){p.textContent='Abhi kuch select nahi kiya';document.getElementById('out').textContent='';return;}
let h='';
selected.forEach((x,i)=>{h+=x.name+' - PKR '+(x.price*x.qty)+' <button onclick="chg('+i+',1)">+</button> <button onclick="chg('+i+',-1)">-</button> <button onclick="rem('+i+')">Remove</button><br>';});
p.innerHTML=h; calc();
}
function chg(i,d){selected[i].qty+=d; if(selected[i].qty>4)selected[i].qty=4; if(selected[i].qty<1)selected[i].qty=1; showPlan();}
function rem(i){selected.splice(i,1); showPlan();}
function calc(){
let sub=0; selected.forEach(x=>sub+=x.price*x.qty);
let disc=selected.length>=3?sub*0.07:0;
let total=selected.length===0?0:sub-disc+140;
document.getElementById('out').innerHTML='Items: '+selected.length+'<br>Subtotal: '+sub.toFixed(2)+'<br>Discount: '+disc.toFixed(2)+'<br>Service: '+(selected.length?140:0)+'<br><b>Total: '+total.toFixed(2)+'</b>';
}
function checkBudget(){
let b=document.getElementById('budget').value; let m=document.getElementById('budgetMsg');
if(b===''||isNaN(b)||+b<0){m.textContent='Budget sahi likho';m.style.color='red';return;}
let sub=0; selected.forEach(x=>sub+=x.price*x.qty); let disc=selected.length>=3?sub*0.07:0; let total=selected.length===0?0:sub-disc+140;
if(+b>total){m.textContent='Budget me hai, bache '+(+b-total).toFixed(2);m.style.color='green';}
else if(+b===total){m.textContent='Bilkul budget pe hai';m.style.color='orange';}
else{m.textContent='Zyada hai '+(total-+b).toFixed(2);m.style.color='red';}
}
function clearPlan(){if(confirm('Clear karna hai?')){selected=[];showPlan();}}
document.getElementById('search').addEventListener('input',showList);
document.getElementById('filter').addEventListener('change',showList);
showList();