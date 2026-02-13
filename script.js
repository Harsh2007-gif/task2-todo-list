var input = document.getElementById("taskInput");
var button = document.getElementById("addBtn");
var list = document.getElementById("taskList");

button.addEventListener("click", function() {

    var taskText = input.value;

    if(taskText === "") {
        alert("Please enter a task");
        return;
    }

    var li = document.createElement("li");
    li.textContent = taskText;

    li.addEventListener("click", function() {
        li.classList.toggle("completed");
    });

    var delBtn = document.createElement("button");
    delBtn.textContent = "Delete";

    delBtn.addEventListener("click", function() {
        list.removeChild(li);
    });

    li.appendChild(delBtn);
    list.appendChild(li);

    input.value = "";
});
