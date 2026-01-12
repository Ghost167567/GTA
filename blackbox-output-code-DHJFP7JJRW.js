document.addEventListener('DOMContentLoaded', () => {
    const currentUser = localStorage.getItem('currentUser');
    if (!currentUser) {
        window.location.href = 'index.html';
    }

    const users = JSON.parse(localStorage.getItem('users')) || [];
    const user = users.find(u => u.username === currentUser);
    document.getElementById('profile-username').textContent = user.username;
    document.getElementById('profile-platform').textContent = user.platform;
    document.getElementById('profile-avatar').src = user.avatar;

    // Avatar upload
    const avatarInput = document.createElement('input');
    avatarInput.type = 'file';
    avatarInput.accept = 'image/*';
    avatarInput.onchange = (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = () => {
                user.avatar = reader.result;
                localStorage.setItem('users', JSON.stringify(users));
                document.getElementById('profile-avatar').src = reader.result;
            };
            reader.readAsDataURL(file);
        }
    };
    document.querySelector('.profile-card').appendChild(avatarInput);
});

function toggleSidebar() {
    document.getElementById('sidebar').classList.toggle('open');
}

function showPanel(panelId) {
    document.querySelectorAll('.panel').forEach(p => p.classList.remove('active'));
    document.getElementById(panelId + '-panel').classList.add('active');
    toggleSidebar();
}