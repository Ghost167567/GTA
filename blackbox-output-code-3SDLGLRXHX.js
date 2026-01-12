document.addEventListener('DOMContentLoaded', () => {
    const loginBtn = document.getElementById('login-btn');
    const registerBtn = document.getElementById('register-btn');
    const form = document.getElementById('auth-form');
    const usernameField = document.getElementById('username');
    const submitBtn = document.getElementById('submit-btn');
    const message = document.getElementById('message');

    let isRegister = false;

    loginBtn.addEventListener('click', () => {
        isRegister = false;
        loginBtn.classList.add('active');
        registerBtn.classList.remove('active');
        usernameField.style.display = 'none';
        submitBtn.textContent = 'LOGIN';
    });

    registerBtn.addEventListener('click', () => {
        isRegister = true;
        registerBtn.classList.add('active');
        loginBtn.classList.remove('active');
        usernameField.style.display = 'block';
        submitBtn.textContent = 'REGISTER';
    });

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const email = document.getElementById('email').value;
        const password = document.getElementById('password').value;
        const username = document.getElementById('username').value;

        const users = JSON.parse(localStorage.getItem('users')) || [];

        if (isRegister) {
            if (users.find(u => u.username === username)) {
                message.textContent = 'Username taken.';
                return;
            }
            users.push({ email, password, username, platform: 'PC', avatar: 'assets/img/avatars/default.png' });
            localStorage.setItem('users', JSON.stringify(users));
            localStorage.setItem('currentUser', username);
            window.location.href = 'dashboard.html';
        } else {
            const user = users.find(u => u.email === email && u.password === password);
            if (user) {
                localStorage.setItem('currentUser', user.username);
                window.location.href = 'dashboard.html';
            } else {
                message.textContent = 'Invalid credentials.';
            }
        }
    });
});