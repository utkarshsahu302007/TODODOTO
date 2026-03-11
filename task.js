let name1 = document.querySelector("#taskname");
let date = document.querySelector("#taskdate");
let time = document.querySelector("#tasktime");
let btn = document.querySelector("button");
let displaydiv = document.querySelector("#displaydiv");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];


tasks.forEach((task, index) => {
    displayTask(task, index);
});

btn.addEventListener("click", function () {

    if (name1.value.trim() === "") {
        alert("Empty Task");
        return;
    }

    let taskdetails = {
        taskname: name1.value,
        taskdate: date.value,
        tasktime: time.value
    };

    tasks.push(taskdetails);

    localStorage.setItem("tasks", JSON.stringify(tasks));

    displayTask(taskdetails, tasks.length - 1);

    name1.value = "";
    date.value = "";
    time.value = "";
});

function displayTask(task, index) {

    let taskCard = document.createElement("div");

    let h2 = document.createElement("h2");
    h2.textContent = `Task ${index + 1}`;

    let p = document.createElement("p");
    p.textContent = task.taskname;

    let h4 = document.createElement("h4");
    h4.textContent = task.taskdate;

    let h3 = document.createElement("h3");
    h3.textContent = task.tasktime;

    let canceltask = document.createElement("button");
    canceltask.textContent = "Cancel";

    taskCard.appendChild(h2);
    taskCard.appendChild(p);
    taskCard.appendChild(h4);
    taskCard.appendChild(h3);
    taskCard.appendChild(canceltask);

    displaydiv.appendChild(taskCard);

    canceltask.addEventListener("click", function(){

        taskCard.remove();

        tasks.splice(index, 1);

        localStorage.setItem("tasks", JSON.stringify(tasks));

    });
}