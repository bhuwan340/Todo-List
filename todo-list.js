//Getting all required elements
const inputField = document.querySelector(".input-field textarea"),
    todolists = document.querySelector(".todoLists"),
    pendingNum = document.querySelector(".pending-num"),
    clearBtn = document.querySelector(".clear-button");

//we call this function while adding ,deleting and checking-unchecking the task
function allTasks() {
    let tasks = document.querySelectorAll(".pending");
    pendingNum.textContent = tasks.length === 0 ? "no" :tasks.length;

    let allLists=document.querySelectorAll(".list");
    if(allLists.length>0){
        todolists.computedStyleMap.marginTop="20px";
        clearBtn.style.pointerEvents="auto";
        return ;
    }
    todolists.computedStyleMap.marginTop="0px";
      clearBtn.style.pointerEvents="none";
}

//Add tasks while we put value in text area and press enter
inputField.addEventListener("keyup", (e) => {
    let inputValue = inputField.value.trim();//trim function removes space of front and back of the inputed value
    if (e.key === "Enter" && inputValue.length > 0) {
        let liTag = `<li class="list pending" onclick="handleStatus(this)">
            <input type="checkbox" />
            <span class="task">${inputValue}</span>
            <i class="uil uil-trash" onclick="deleteTask(this)"></i>       
           </li>`;
        todolists.insertAdjacentHTML("beforeend", liTag);//insert Li tag inside the todoList div
        inputField.value = "";//removing the value from the input field
        allTasks();
    }
});

//checking and unchecking the checkbox while we click on the task
function handleStatus(e) {
    const checkbox = e.querySelector("input");//getting checkbox
    checkbox.checked = checkbox.checked ? false : true;
    e.classList.toggle("pending");
    allTasks();
}

//deleting task while click on the delete icon
function deleteTask(e){
    e.parentElement.remove();//getting parent element and remove it 
    allTasks();
}

//deleting all the tasks while we click on the button.
clearBtn.addEventListener("click",()=>{
    todolists.innerHTML="";
    allTasks();
});