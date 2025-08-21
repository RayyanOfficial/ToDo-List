var taskInput = document.getElementById("task");
var list = document.getElementById("list");
var editLi = null;

function addTask() {
  var txt = taskInput.value.trim();
  if (!txt) return;

  if (editLi) {
    editLi.firstChild.nodeValue = txt;
    editLi = null;
  } else {
    var li = document.createElement("li");
    li.textContent = txt;
    li.onclick = () => li.classList.toggle("completed");
    li.innerHTML += ' <button onclick="editTask(this)">Edit</button> <button onclick="delTask(this)">Del</button>';
    list.appendChild(li);
  }
  taskInput.value = "";
}

function delTask(btn) {
  btn.parentElement.remove();
}

function editTask(btn) {
  editLi = btn.parentElement;
  taskInput.value = editLi.firstChild.nodeValue;
}
