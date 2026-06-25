document.addEventListener('DOMContentLoaded', loadUsers); // Завантажуємо користувачів при відкритті сторінки

document.getElementById('registrationForm').addEventListener('submit', function(event) {
    event.preventDefault();

    const fullName = document.getElementById('fullName').value.trim();
    const email = document.getElementById('email').value.trim();
    const age = Number(document.getElementById('age').value);
    const terms = document.getElementById('terms').checked;
    const technology = document.getElementById('technology').value;
    const messageDiv = document.getElementById('message');

    if (fullName === "" || !email.includes('@') || age < 18 || !terms) {
        messageDiv.innerHTML = '<p class="error">Please check your input fields.</p>';
    } else {
        const userData = { fullName, technology, age };
        saveUser(userData);
        addUserToList(userData);
        document.getElementById('registrationForm').reset();
        messageDiv.innerHTML = '<p class="success">User added to the list!</p>';
    }
});

function saveUser(user) {
    let users = JSON.parse(localStorage.getItem('registeredUsers') || '[]');
    users.push(user);
    localStorage.setItem('registeredUsers', JSON.stringify(users));
}

function loadUsers() {
    let users = JSON.parse(localStorage.getItem('registeredUsers') || '[]');
    users.forEach(addUserToList);
}

function addUserToList(user) {
    const userList = document.getElementById('userList');
    const li = document.createElement('li');
    li.textContent = `${user.fullName} - ${user.technology} (Age: ${user.age})`;
    userList.appendChild(li);
}