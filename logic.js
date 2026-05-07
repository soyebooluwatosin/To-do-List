const today = new Date();
const weekday = today.toLocaleDateString('en-US', { weekday: 'long' });
const day = today.toLocaleDateString('en-US', { day: '2-digit' });
const month = today.toLocaleDateString('en-US', { month: 'long' });
const year = today.getFullYear();
const formattedDate = `${weekday} ${day} ${month}, ${year}`;

document.getElementById('date').innerText = formattedDate;

const tasks = [];  // (not used for saving, just temporary)
const inputBox = document.getElementById('inputBox');
const listContainer = document.getElementById('listOutputs');
const deletedList = document.getElementById('deleteDiv');

function addTask() {
    if (inputBox.value === '') {
        alert("You have to write something!");
    } else {
        tasks.push(inputBox.value);

        let li = document.createElement("li");
        li.innerHTML = inputBox.value;

        listContainer.appendChild(li);

        let span = document.createElement("span");
        span.innerHTML = "\u00d7";
        li.appendChild(span);
    }

    inputBox.value = "";
    saveData();
}

listContainer.addEventListener("click", function(e) {
    if (e.target.tagName === "LI") {
        e.target.classList.toggle("checked");
    } 
    else if (e.target.tagName === "SPAN") {
        e.target.parentElement.remove();
        document.getElementById('h4').innerText = "Deleted Tasks";

        deletedList.appendChild(e.target.parentElement);
    }

    saveData();
});

deletedList.addEventListener("click", function(d) {
    if (d.target.tagName === "SPAN") {
        d.target.parentElement.remove();
        saveData();
    }
}, false);

function saveData() {
    localStorage.setItem('activeTasks', listContainer.innerHTML);
    localStorage.setItem('deletedTasks', deletedList.innerHTML);
}

function loadData() {
    listContainer.innerHTML = localStorage.getItem('activeTasks') || "";
    deletedList.innerHTML = localStorage.getItem('deletedTasks') || "";
}

loadData();
