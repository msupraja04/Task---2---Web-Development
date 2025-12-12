const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");

if (contactForm) {
    contactForm.addEventListener("submit", function(e) {
        e.preventDefault();  

        const name = document.getElementById("cname").value.trim();
        const email = document.getElementById("cemail").value.trim();

        if (name === "" || email === "") {
            formStatus.style.color = "red";
            formStatus.textContent = "Please fill all fields!";
            return;
        }

        if (!email.includes("@") || !email.includes(".")) {
            formStatus.style.color = "red";
            formStatus.textContent = "Please enter a valid email!";
            return;
        }

        formStatus.style.color = "green";
        formStatus.textContent = "Form Submitted Successfully!";
        contactForm.reset();
    });
}


const todoInput = document.getElementById("todoInput");
const addTodo = document.getElementById("addTodo");
const todoList = document.getElementById("todoList");

if (addTodo) {
    addTodo.addEventListener("click", function () {
        const task = todoInput.value.trim();

        if (task === "") {
            alert("Please enter a task!");
            return;
        }

        const li = document.createElement("li");
        li.innerHTML = `
            ${task}
            <button class="delete-btn">✖</button>
        `;

        li.querySelector(".delete-btn").addEventListener("click", function () {
            li.remove();
        });

        todoList.appendChild(li);
        todoInput.value = "";
    });
}

