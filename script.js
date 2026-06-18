document.getElementById("contactForm").addEventListener("submit", function(event) {
    event.preventDefault();

    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let message = document.getElementById("message").value.trim();

    let valid = true;

    // Clear all errors
    document.getElementById("nameError").innerText = "";
    document.getElementById("emailError").innerText = "";
    document.getElementById("messageError").innerText = "";

    if (name === "") {
        document.getElementById("nameError").innerText = "Name is required";
        valid = false;
    } else if (name.length < 3) {
        document.getElementById("nameError").innerText = "Name must be at least 3 characters";
        valid = false;
    }

    let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (email === "") {
        document.getElementById("emailError").innerText = "Email is required";
        valid = false;
    } else if (!emailPattern.test(email)) {
        document.getElementById("emailError").innerText = "Please enter a valid email";
        valid = false;
    }

    if (message === "") {
        document.getElementById("messageError").innerText = "Message is required";
        valid = false;
    } else if (message.length < 10) {
        document.getElementById("messageError").innerText = "Message must be at least 10 characters";
        valid = false;
    }

    if (valid) {
        showSuccessMessage("Form submitted successfully! We'll be in touch soon.");
        document.getElementById("contactForm").reset();
    }
});

function addTask() {
    let taskInput = document.getElementById("taskInput");
    let task = taskInput.value.trim();

    if (task === "") {
        showErrorMessage("Please enter a task");
        return;
    }

    let li = document.createElement("li");
    li.innerHTML = `
        <span>${escapeHtml(task)}</span>
        <button class="delete-btn"><i class="fas fa-trash"></i></button>
    `;

    li.querySelector(".delete-btn").addEventListener("click", function() {
        li.style.animation = "slideOut 0.3s ease";
        setTimeout(() => {
            li.remove();
            updateEmptyState();
        }, 300);
    });

    document.getElementById("taskList").appendChild(li);
    taskInput.value = "";
    updateEmptyState();
}

function updateEmptyState() {
    let taskList = document.getElementById("taskList");
    let emptyState = document.getElementById("emptyState");
    
    if (taskList.children.length === 0) {
        emptyState.style.display = "flex";
        emptyState.style.flexDirection = "column";
    } else {
        emptyState.style.display = "none";
    }
}

function escapeHtml(text) {
    let map = {
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#039;'
    };
    return text.replace(/[&<>"']/g, m => map[m]);
}

function showSuccessMessage(message) {
    const notification = document.createElement("div");
    notification.className = "notification success";
    notification.innerHTML = `<i class="fas fa-check-circle"></i> ${message}`;
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.classList.add("show");
    }, 10);
    
    setTimeout(() => {
        notification.classList.remove("show");
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

function showErrorMessage(message) {
    const notification = document.createElement("div");
    notification.className = "notification error";
    notification.innerHTML = `<i class="fas fa-exclamation-circle"></i> ${message}`;
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.classList.add("show");
    }, 10);
    
    setTimeout(() => {
        notification.classList.remove("show");
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

document.addEventListener("DOMContentLoaded", function() {
    updateEmptyState();
});

const notificationStyles = `
    .notification {
        position: fixed;
        bottom: 20px;
        right: 20px;
        padding: 1rem 1.5rem;
        border-radius: 8px;
        display: flex;
        align-items: center;
        gap: 0.75rem;
        font-weight: 600;
        opacity: 0;
        transform: translateY(20px);
        transition: all 0.3s ease;
        z-index: 1000;
    }
    
    .notification.success {
        background: #10b981;
        color: white;
        box-shadow: 0 4px 12px rgba(16, 185, 129, 0.3);
    }
    
    .notification.error {
        background: #ef4444;
        color: white;
        box-shadow: 0 4px 12px rgba(239, 68, 68, 0.3);
    }
    
    .notification.show {
        opacity: 1;
        transform: translateY(0);
    }
    
    @keyframes slideOut {
        from {
            opacity: 1;
            transform: translateX(0);
        }
        to {
            opacity: 0;
            transform: translateX(100px);
        }
    }
`;

let styleSheet = document.createElement("style");
styleSheet.textContent = notificationStyles;
document.head.appendChild(styleSheet);