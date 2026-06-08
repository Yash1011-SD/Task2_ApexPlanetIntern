// ========================================
// CONTACT FORM VALIDATION
// ========================================

const contactForm = document.getElementById('contactForm');
const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const phoneInput = document.getElementById('phone');
const subjectInput = document.getElementById('subject');
const messageInput = document.getElementById('message');
const formSuccess = document.getElementById('formSuccess');

// Validation helper functions
function validateName(name) {
    if (!name.trim()) {
        return 'Full name is required';
    }
    if (name.trim().length < 2) {
        return 'Name must be at least 2 characters';
    }
    return '';
}

function validateEmail(email) {
    if (!email.trim()) {
        return 'Email address is required';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
        return 'Please enter a valid email address (e.g., name@example.com)';
    }
    return '';
}

function validatePhone(phone) {
    if (phone.trim() === '') {
        return ''; // Phone is optional
    }
    const phonePattern = /^[\+]?[(]?[0-9]{1,4}[)]?[-\s\.]?[0-9]{1,4}[-\s\.]?[0-9]{4,10}$/;
    if (!phonePattern.test(phone)) {
        return 'Please enter a valid phone number';
    }
    return '';
}

function validateSubject(subject) {
    if (!subject.trim()) {
        return 'Subject is required';
    }
    if (subject.trim().length < 3) {
        return 'Subject must be at least 3 characters';
    }
    return '';
}

function validateMessage(message) {
    if (!message.trim()) {
        return 'Message is required';
    }
    if (message.trim().length < 10) {
        return 'Message must be at least 10 characters';
    }
    return '';
}

// Real-time validation (optional but improves UX)
nameInput.addEventListener('input', () => {
    const error = validateName(nameInput.value);
    document.getElementById('nameError').innerText = error;
});

emailInput.addEventListener('input', () => {
    const error = validateEmail(emailInput.value);
    document.getElementById('emailError').innerText = error;
});

phoneInput.addEventListener('input', () => {
    const error = validatePhone(phoneInput.value);
    document.getElementById('phoneError').innerText = error;
});

subjectInput.addEventListener('input', () => {
    const error = validateSubject(subjectInput.value);
    document.getElementById('subjectError').innerText = error;
});

messageInput.addEventListener('input', () => {
    const error = validateMessage(messageInput.value);
    document.getElementById('messageError').innerText = error;
});

// Form submit handler
contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Validate all fields
    const nameError = validateName(nameInput.value);
    const emailError = validateEmail(emailInput.value);
    const phoneError = validatePhone(phoneInput.value);
    const subjectError = validateSubject(subjectInput.value);
    const messageError = validateMessage(messageInput.value);
    
    // Display errors
    document.getElementById('nameError').innerText = nameError;
    document.getElementById('emailError').innerText = emailError;
    document.getElementById('phoneError').innerText = phoneError;
    document.getElementById('subjectError').innerText = subjectError;
    document.getElementById('messageError').innerText = messageError;
    
    // Check if form is valid
    if (!nameError && !emailError && !phoneError && !subjectError && !messageError) {
        // Show success message
        formSuccess.innerHTML = '<i class="fas fa-check-circle"></i> Thank you! Your message has been sent successfully.';
        formSuccess.classList.add('show');
        
        // Reset form
        contactForm.reset();
        
        // Clear errors
        document.getElementById('nameError').innerText = '';
        document.getElementById('emailError').innerText = '';
        document.getElementById('subjectError').innerText = '';
        document.getElementById('messageError').innerText = '';
        
        // Hide success message after 5 seconds
        setTimeout(() => {
            formSuccess.classList.remove('show');
        }, 5000);
    } else {
        formSuccess.innerHTML = '<i class="fas fa-exclamation-triangle"></i> Please fix the errors above.';
        formSuccess.classList.add('show');
        setTimeout(() => {
            formSuccess.classList.remove('show');
        }, 3000);
    }
});

// ========================================
// DYNAMIC TO-DO LIST
// ========================================

// Task array to store tasks
let tasks = [];
let currentFilter = 'all';

// DOM elements for to-do list
const taskInput = document.getElementById('taskInput');
const addTaskBtn = document.getElementById('addTaskBtn');
const taskList = document.getElementById('taskList');
const taskCountSpan = document.getElementById('taskCount');
const clearCompletedBtn = document.getElementById('clearCompletedBtn');
const filterBtns = document.querySelectorAll('.filter-btn');

// Load tasks from localStorage on page load
function loadTasks() {
    const savedTasks = localStorage.getItem('apexPlanetTasks');
    if (savedTasks) {
        tasks = JSON.parse(savedTasks);
    }
    renderTasks();
}

// Save tasks to localStorage
function saveTasks() {
    localStorage.setItem('apexPlanetTasks', JSON.stringify(tasks));
}

// Add new task
function addTask() {
    const taskText = taskInput.value.trim();
    
    if (taskText === '') {
        alert('Please enter a task!');
        return;
    }
    
    const newTask = {
        id: Date.now(),
        text: taskText,
        completed: false,
        createdAt: new Date().toISOString()
    };
    
    tasks.push(newTask);
    saveTasks();
    renderTasks();
    taskInput.value = '';
}

// Delete task
function deleteTask(taskId) {
    tasks = tasks.filter(task => task.id !== parseInt(taskId));
    saveTasks();
    renderTasks();
}

// Toggle task completion
function toggleTask(taskId) {
    const task = tasks.find(t => t.id === parseInt(taskId));
    if (task) {
        task.completed = !task.completed;
        saveTasks();
        renderTasks();
    }
}

// Clear completed tasks
function clearCompletedTasks() {
    tasks = tasks.filter(task => !task.completed);
    saveTasks();
    renderTasks();
}

// Get filtered tasks based on current filter
function getFilteredTasks() {
    if (currentFilter === 'completed') {
        return tasks.filter(task => task.completed);
    } else if (currentFilter === 'pending') {
        return tasks.filter(task => !task.completed);
    }
    return tasks;
}

// Update task count
function updateTaskCount() {
    const totalTasks = tasks.length;
    const completedTasks = tasks.filter(task => task.completed).length;
    const pendingTasks = totalTasks - completedTasks;
    
    if (currentFilter === 'completed') {
        taskCountSpan.innerText = `${completedTasks} completed tasks`;
    } else if (currentFilter === 'pending') {
        taskCountSpan.innerText = `${pendingTasks} pending tasks`;
    } else {
        taskCountSpan.innerText = `${totalTasks} total tasks (${pendingTasks} pending)`;
    }
}

// Render tasks to DOM
function renderTasks() {
    const filteredTasks = getFilteredTasks();
    
    if (filteredTasks.length === 0) {
        let message = '';
        if (currentFilter === 'completed') {
            message = 'No completed tasks yet. Complete some tasks!';
        } else if (currentFilter === 'pending') {
            message = 'No pending tasks. All done! 🎉';
        } else {
            message = 'No tasks yet. Add your first task above!';
        }
        
        taskList.innerHTML = `
            <li class="empty-message">
                <i class="fas fa-clipboard-list"></i>
                <p>${message}</p>
            </li>
        `;
        updateTaskCount();
        return;
    }
    
    taskList.innerHTML = filteredTasks.map(task => `
        <li class="task-item" data-task-id="${task.id}">
            <input type="checkbox" class="task-checkbox" ${task.completed ? 'checked' : ''}>
            <span class="task-text ${task.completed ? 'completed' : ''}">${escapeHtml(task.text)}</span>
            <button class="delete-task">
                <i class="fas fa-trash-alt"></i>
            </button>
        </li>
    `).join('');
    
    // Add event listeners to checkboxes and delete buttons
    document.querySelectorAll('.task-checkbox').forEach((checkbox, index) => {
        const taskId = filteredTasks[index].id;
        checkbox.addEventListener('change', () => toggleTask(taskId));
    });
    
    document.querySelectorAll('.delete-task').forEach((button, index) => {
        const taskId = filteredTasks[index].id;
        button.addEventListener('click', () => deleteTask(taskId));
    });
    
    updateTaskCount();
}

// Escape HTML to prevent XSS
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// Handle filter buttons
filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        currentFilter = btn.getAttribute('data-filter');
        renderTasks();
    });
});

// Event listeners for to-do list
addTaskBtn.addEventListener('click', addTask);
taskInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        addTask();
    }
});
clearCompletedBtn.addEventListener('click', clearCompletedTasks);

// Initialize to-do list
loadTasks();

// ========================================
// ADDITIONAL FEATURE: Mobile menu toggle
// ========================================
const mobileMenuBtn = document.querySelector('.mobile-menu');
const navLinks = document.querySelector('.nav-links');

if (mobileMenuBtn) {
    mobileMenuBtn.addEventListener('click', () => {
        if (navLinks.style.display === 'flex') {
            navLinks.style.display = 'none';
        } else {
            navLinks.style.display = 'flex';
            navLinks.style.flexDirection = 'column';
            navLinks.style.position = 'absolute';
            navLinks.style.top = '70px';
            navLinks.style.left = '0';
            navLinks.style.right = '0';
            navLinks.style.background = 'rgba(15, 25, 45, 0.98)';
            navLinks.style.padding = '1.5rem';
            navLinks.style.gap = '1rem';
            navLinks.style.backdropFilter = 'blur(10px)';
        }
    });
}

// Update mobile menu on window resize
window.addEventListener('resize', () => {
    if (window.innerWidth > 768) {
        if (navLinks) {
            navLinks.style.display = '';
            navLinks.style.position = '';
            navLinks.style.flexDirection = '';
            navLinks.style.background = '';
        }
    }
});

console.log('✅ Task 2 loaded successfully! Contact Form + To-Do List ready.');