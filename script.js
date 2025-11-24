let text = document.getElementById("text");
let content = document.getElementById("content");
let btn = document.getElementById("btn");
let arryTasks = [];

if (localStorage.getItem("tasks")) {
    arryTasks = JSON.parse(localStorage.getItem("tasks"))
}
getlocalS();

btn.onclick = () => {
    if (text.value !== "") {
        addTask_arry(text.value);
        text.value = "";
    }
}
content.addEventListener("click", (e) => {
    if (e.target.classList.contains("close")) {
        removeFromLoSt(e.target.parentElement.getAttribute("data-id"))
        e.target.parentElement.remove();
    }
    if (e.target.classList.contains("con")) {
        toggleCompleted(e.target.getAttribute("data-id"))
        e.target.classList.toggle("done")
    }
})

function addTask_arry(taskText) {
    const task = {
        id: Date.now(),
        title: taskText,
        completed: false
    }
    //push
    arryTasks.push(task);
    addTaskToCon(arryTasks);
    addToStorage(arryTasks)
}


function addTaskToCon(addtasks) {

    content.innerHTML = "";
    addtasks.forEach((task) => {
        let divContent = document.createElement("div");
        divContent.className = "con";
        //check if completed
        if (task.completed == true) {
            divContent.className = "con done";
        }
        divContent.setAttribute("data-id", task.id);
        divContent.appendChild(document.createTextNode(task.title));
       let close = document.createElement("i")
        close.className = "fa-solid fa-close";
        divContent.appendChild(close);
        content.appendChild(divContent);
    })
}

//Clear Button
let clearAll = document.getElementById("clear");
clearAll.onclick = () => {
    content.innerHTML = "";
    arryTasks = [];
    window.localStorage.removeItem("tasks")
}
function addToStorage(arryTasks) {
    window.localStorage.setItem("tasks", JSON.stringify(arryTasks))
}
function getlocalS() {
    let data = window.localStorage.getItem("tasks")
    if (data) {
        let tasks = JSON.parse(data);
        addTaskToCon(tasks)
    }
}
function removeFromLoSt(taskId) {
    arryTasks = arryTasks.filter((task) => task.id != taskId);
    addToStorage(arryTasks);
}
function toggleCompleted(taskId) {
    for (let i = 0; i < arryTasks.length; i++) {
        if (arryTasks[i].id == taskId) {
            arryTasks[i].completed =false ?
                (arryTasks[i].completed = true) :
                (arryTasks[i].completed =false)
        }
    }
    addToStorage(arryTasks);
}

