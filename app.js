let btn = document.querySelector("button");
let isUL = document.querySelector("ul");
let inp = document.querySelector("input");

function addTask() {
    let task = inp.value.trim();

    if (task === "") {
        return;
    }

    let item = document.createElement("li");
    item.innerText = task;

    let delBtn = document.createElement("button");
    delBtn.innerText = "Delete";
    delBtn.classList.add("delete");

    item.appendChild(delBtn);

    isUL.appendChild(item);

    inp.value = "";
}

// Button click
btn.addEventListener("click", addTask);

// Enter key press
inp.addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        addTask();
    }
});

// Delete task
isUL.addEventListener("click", function(event) {
    if (event.target.nodeName === "BUTTON") {
        let listItem = event.target.parentElement;
        listItem.remove();
        console.log("deleted");
    }
});