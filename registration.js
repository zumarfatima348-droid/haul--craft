document.getElementById('comments').addEventListener('input',function(){
document.getElementById('count').textContent=this.value.length+' / 200';
});
document.getElementById('form').addEventListener('submit',function(e){
e.preventDefault();
let ok=true;
let name=document.getElementById('name').value.trim();
let email=document.getElementById('email').value.trim();
let age=document.getElementById('age').value;
let date=document.getElementById('date').value;
let course=document.getElementById('course').value;
let mode=document.querySelector('input[name="mode"]:checked');
let topics=document.querySelectorAll('.topic:checked');

document.getElementById('eName').textContent=name===''?'Name likho, sirf space nahi chalega':'';
if(name==='')ok=false;
document.getElementById('eEmail').textContent=email.includes('@')?'':'Email sahi likho';
if(!email.includes('@'))ok=false;
document.getElementById('eAge').textContent=(+age>=16&&+age<=65)?'':'Age 16 se 65 ke beech honi chahiye';
if(!( +age>=16&&+age<=65))ok=false;
let today=new Date(); today.setHours(0,0,0,0);
let d=new Date(date);
document.getElementById('eDate').textContent=(date&&d>=today)?'':'Date aaj se pehle nahi ho sakti';
if(!(date&&d>=today))ok=false;
document.getElementById('eCourse').textContent=course?'':'Course select karo';
if(!course)ok=false;
document.getElementById('eMode').textContent=mode?'':'Mode select karo';
if(!mode)ok=false;
document.getElementById('eTopic').textContent=topics.length>=1?'':'Kam se kam 1 topic select karo';
if(topics.length===0)ok=false;

if(!ok)return;
try{
if(!name) throw 'Name missing';
document.getElementById('summary').innerHTML='<b>Ho gaya!</b><br>Name: '+name+'<br>Email: '+email+'<br>Age: '+age+'<br>Course: '+course+'<br>Mode: '+mode.value;
document.getElementById('summary').style.color='green';
}catch(err){alert(err);}
});
document.getElementById('form').addEventListener('reset',function(){
document.getElementById('summary').textContent='';
document.getElementById('count').textContent='0 / 200';
document.querySelectorAll('p').forEach(p=>p.textContent='');
});