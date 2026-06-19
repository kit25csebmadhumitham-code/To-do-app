let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

const taskInput=document.getElementById("taskInput");
const priority=document.getElementById("priority");
const date=document.getElementById("date");
const taskList=document.getElementById("taskList");

function saveTasks(){
localStorage.setItem("tasks",JSON.stringify(tasks));
}

function updateStats(){

document.getElementById("total").innerText=tasks.length;

let completed=tasks.filter(t=>t.completed).length;

document.getElementById("completed").innerText=completed;

document.getElementById("pending").innerText=tasks.length-completed;

let percent=0;

if(tasks.length>0)
percent=(completed/tasks.length)*100;

document.getElementById("progressBar").style.width=percent+"%";
}

function render(list=tasks){

taskList.innerHTML="";

list.forEach((task,index)=>{

let li=document.createElement("li");

li.classList.add(task.priority.toLowerCase());

if(task.completed)
li.classList.add("completed");

li.innerHTML=`

<div>
<h3>${task.text}</h3>
<p>Priority : ${task.priority}</p>
<p>Due : ${task.date}</p>
</div>

<div class="actions">

<button onclick="toggleTask(${index})">✔</button>

<button onclick="editTask(${index})">✏</button>

<button onclick="deleteTask(${index})">🗑</button>

</div>

`;

taskList.appendChild(li);

});

updateStats();

}

document.getElementById("addBtn").addEventListener("click",()=>{

if(taskInput.value==="")
return;

tasks.push({
text:taskInput.value,
priority:priority.value,
date:date.value,
completed:false
});

saveTasks();

render();

taskInput.value="";
date.value="";

});

function toggleTask(index){

tasks[index].completed=!tasks[index].completed;

saveTasks();

render();

}

function editTask(index){

let newTask=prompt("Edit Task",tasks[index].text);

if(newTask){

tasks[index].text=newTask;

saveTasks();

render();

}

}

function deleteTask(index){

if(confirm("Delete task?")){

tasks.splice(index,1);

saveTasks();

render();

}

}

function showAll(){
render(tasks);
}

function showActive(){

render(tasks.filter(task=>!task.completed));

}

function showCompleted(){

render(tasks.filter(task=>task.completed));

}

document.getElementById("search").addEventListener("keyup",()=>{

let value=document.getElementById("search").value.toLowerCase();

let filtered=tasks.filter(task=>
task.text.toLowerCase().includes(value)
);

render(filtered);

});

document.getElementById("themeBtn").onclick=()=>{

document.body.classList.toggle("dark");

};

render();