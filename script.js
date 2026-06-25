document.getElementById('registrationForm').addEventListener('submit', function(event) {
    event.preventDefault(); 
    const fullName = document.getElementById('fullName').value.trim();
    const email = document.getElementById('email').value.trim();
    const age = Number(document.getElementById('age').value);
    const terms = document.getElementById('terms').checked;
    const messageDiv = document.getElementById('message');

    if (fullName === "") {
        messageDiv.innerHTML = '<p class="error">Full name is required.</p>';
    } else if (!email.includes('@')) {
        messageDiv.innerHTML = '<p class="error">Email is invalid.</p>';
    } else if (age < 18) {
        messageDiv.innerHTML = '<p class="error">Age must be at least 18.</p>';
    } else if (!terms) {
        messageDiv.innerHTML = '<p class="error">You must accept the terms.</p>';
    } else {
        messageDiv.innerHTML = `
            <p class="success">${fullName} has been registered for the event.</p>
            <p>Technology: ${document.getElementById('technology').value}</p>
            <p>Age: ${age}</p>
        `;
    }
});