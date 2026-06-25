document.getElementById('registrationForm').addEventListener('submit', function(event) {
    event.preventDefault(); // Зупиняємо стандартну відправку форми

    const fullName = document.getElementById('fullName').value.trim();
    const email = document.getElementById('email').value.trim();
    const age = Number(document.getElementById('age').value);
    const terms = document.getElementById('terms').checked;
    const messageDiv = document.getElementById('message');

    // Логіка валідації
    if (fullName === "") {
        messageDiv.innerHTML = '<p class="error">Full name is required.</p>';
    } else if (!email.includes('@')) {
        messageDiv.innerHTML = '<p class="error">Email is invalid.</p>';
    } else if (age < 18) {
        messageDiv.innerHTML = '<p class="error">Age must be at least 18.</p>';
    } else if (!terms) {
        messageDiv.innerHTML = '<p class="error">You must accept the terms.</p>';
    } else {
        // Успішна реєстрація: додаємо користувача в динамічний список
        const userList = document.getElementById('userList');
        const li = document.createElement('li');
        
        li.textContent = `${fullName} - ${document.getElementById('technology').value} (Age: ${age})`;
        userList.appendChild(li);
        
        // Очищуємо поля форми після успішного додавання
        document.getElementById('registrationForm').reset();
        messageDiv.innerHTML = '<p class="success">User added to the list!</p>';
    }
});