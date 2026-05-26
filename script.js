const todoInput =
document.getElementById(
'todo-input'
);

const addBtn =
document.getElementById(
'add-btn'
);

const todoList =
document.getElementById(
'todo-list'
);

const errorMessage =
document.getElementById(
'error-message'
);

const filterBtns =
document.querySelectorAll(
'.filter-btn'
);



let todos=
JSON.parse(
localStorage.getItem(
'todos'
)
)||[];


let currentFilter='all';




function saveToLocalStorage(){

localStorage.setItem(
'todos',
JSON.stringify(
todos
)
);

}




function renderTodos(){

todoList.innerHTML='';

let filteredTodos=todos;


if(
currentFilter==='active'
){

filteredTodos=
todos.filter(
todo=>
!todo.completed
);

}


if(
currentFilter==='completed'
){

filteredTodos=
todos.filter(
todo=>
todo.completed
);

}



filteredTodos.forEach(
(todo)=>{


const li=
document.createElement(
'li'
);

li.className=
'todo-item flex justify-between items-center p-3 rounded';


li.innerHTML=`

<span
onclick="toggleTodo(${todo.id})"

style="
cursor:pointer;
${
todo.completed
?
'text-decoration:line-through;color:gray;'
:
''
}
"
>

${todo.text}

</span>


<div class="flex gap-3">

<button
onclick=
"editTodo(${todo.id})"
class="edit-btn"
>

✏️

</button>

<button
onclick=
"deleteTodo(${todo.id})"
class="delete-btn"
>

🗑️

</button>

</div>

`;

todoList.appendChild(
li
);

});

saveToLocalStorage();

}




function addTodo(){

const value=
todoInput.value.trim();


if(value===''){

todoInput.classList.add(
'input-error'
);

errorMessage.classList.remove(
'hidden'
);

return;

}



const todoBaru={

id:Date.now(),

text:value,

completed:false

};


todos=[
...todos,
todoBaru
];


todoInput.value='';

renderTodos();

}




function toggleTodo(id){

todos=todos.map(
(todo)=>

todo.id===id

?

{
...todo,
completed:
!todo.completed
}

:

todo

);

renderTodos();

}




function deleteTodo(id){

todos=
todos.filter(
todo=>
todo.id!==id
);

renderTodos();

}




function editTodo(id){

const todo=
todos.find(
t=>
t.id===id
);

const newText=
prompt(
'Edit tugas',
todo.text
);

if(

newText!==null
&&
newText.trim()!==''
){

todos=
todos.map(
t=>

t.id===id

?

{
...t,
text:newText
}

:

t
);

renderTodos();

}

}




todoInput.addEventListener(
'input',
()=>{

todoInput.classList.remove(
'input-error'
);

errorMessage.classList.add(
'hidden'
);

}
);



filterBtns.forEach(
(btn)=>{

btn.addEventListener(
'click',
()=>{

filterBtns.forEach(
b=>
b.classList.remove(
'filter-active'
)
);

btn.classList.add(
'filter-active'
);

currentFilter=
btn.dataset.filter;

renderTodos();

}

);

}

);



addBtn.addEventListener(
'click',
addTodo
);


todoInput.addEventListener(
'keypress',
(e)=>{

if(
e.key==='Enter'
){

addTodo();

}

}
);



document
.querySelector(
'[data-filter="all"]'
)
.classList.add(
'filter-active'
);


renderTodos();