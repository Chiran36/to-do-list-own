

const addTaskField = document.getElementById("addTaskField");
const addTaskBtn = document.getElementById("addTaskBtn");
const itemLists = document.getElementById("item-lists");
// const list = document.getElementsByTagName("li");
const deleteBtn = document.getElementsByClassName("delete");
const completed = document.getElementById("Completed");
const uncompleted = document.getElementById("Uncompleted");
const total = document.getElementById("total");
let countList = 0;
let count = 0;
addTaskBtn.addEventListener("click", (e) => {
    if (addTaskField.value.trim() == "") {
        return
    }
    else {

        const newTask = addTaskField.value;
        const id = newTask.split(" ").join("_");

        const newList = document.createElement("li");
        newList.innerHTML = `<div class="inside-list" id="inside-list-left">
                        <input id="${id}" class="checkTask" type="checkbox"><label for="${id}">${newTask}</label>
                    </div>
                    <div class="inside-list" id="button-list-container">
                        <button class="delete">Delete</button><button class="edit">Edit</button>
                    </div>`;

        itemLists.append(newList);
        countList++;
        uncompleted.innerText = countList-count;
        total.innerText = countList;
        console.log("countlist", countList);
        addTaskField.value = ""

    }
});


document.addEventListener("click", (e) => {
    let editText = e.target.parentElement.parentElement.children[0].children[1];
    console.log("editText: ", editText);
    if (e.target.classList.contains("delete")) {
        console.log("deleted")
        e.target.parentElement.parentElement.remove();
        countList--;
        console.log("e.target delete",);
        if(e.target.parentElement.parentElement.children[0].children[0].checked){
            count--;
        }
       
    }
    else if (e.target.classList.contains("edit")) {
        console.log("edited");
        addTaskField.value = editText.innerText;
        e.target.parentElement.parentElement.remove();
        countList--;
         if (e.target.parentElement.parentElement.children[0].children[0].checked) {
            
            count--;

        }
       
    }
    else if (e.target.classList.contains("checkTask")) {
        console.log("checkbox");
        if (e.target.checked) {
            count++;

        }
        else {
            count--;

        }



        editText.classList.toggle("checkList")
        console.log(count);

    }
    else { return }
    if (e.target.checked) {

    }
    completed.innerText = count;
    uncompleted.innerText = countList - count;
    total.innerText = countList;
});


