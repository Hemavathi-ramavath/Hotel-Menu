const menuList = document.getElementById("menuList");

function addItem() {
    const input = document.getElementById("foodInput");
    const foodName = input.value.trim();

    if (foodName === "") {
        alert("Please enter a food item");
        return;
    }

    const li = document.createElement("li");

    const span = document.createElement("span");
    span.textContent = foodName;

    const actions = document.createElement("div");
    actions.className = "actions";

    const availableBtn = document.createElement("button");
    availableBtn.textContent = "Available";
    availableBtn.onclick = () => {
        span.classList.toggle("available");
    };

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.className = "delete";
    deleteBtn.onclick = () => li.remove();

    actions.appendChild(availableBtn);
    actions.appendChild(deleteBtn);

    li.appendChild(span);
    li.appendChild(actions);

    menuList.appendChild(li);
    input.value = "";
}
