function searchUser() {
    const query = document.getElementById('friend-search').value;
    const users = JSON.parse(localStorage.getItem('users')) || [];
    const currentUser = localStorage.getItem('currentUser');
    const user = users.find(u => u.username === query && u.username !== currentUser);
    if (user) {
        const requests = JSON.parse(localStorage.getItem('friendRequests')) || [];
        requests.push({ from: currentUser, to: user.username });
        localStorage.setItem('friendRequests', JSON.stringify(requests));
        alert('Request sent.');
    } else {
        alert('User not found.');
    }
}

function loadFriends() {
    const currentUser = localStorage.getItem('currentUser');
    const friends = JSON.parse(localStorage.getItem('friends')) || {};
    const userFriends = friends[currentUser] || [];
    document.getElementById('friends-list').innerHTML = userFriends.map(f => `<li>${f}</li>`).join('');
}

function loadRequests() {
    const currentUser = localStorage.getItem('currentUser');
    const requests = JSON.parse(localStorage.getItem('friendRequests')) || [];
    const userRequests = requests.filter(r => r.to === currentUser);
    document.getElementById('friend-requests').innerHTML = userRequests.map(r => `
        <li>${r.from} <button onclick="acceptRequest('${r.from}')">Accept</button> <button onclick="declineRequest('${r.from}')">Decline</button></li>
    `).join('');
}

function acceptRequest(from) {
    const currentUser = localStorage.getItem('currentUser');
    const friends = JSON.parse(localStorage.getItem('friends')) || {};
    if (!friends[currentUser]) friends[currentUser] = [];
    if (!friends[from]) friends[from] = [];
    friends[currentUser].push(from);
    friends[from].push(currentUser);
    localStorage.setItem('friends', JSON.stringify(friends));
    const requests = JSON.parse(localStorage.getItem('friendRequests')) || [];
    const updated = requests.filter(r => !(r.from === from && r.to === currentUser));
    localStorage.setItem('friendRequests', JSON.stringify(updated));
    loadFriends();
    loadRequests();
}

function declineRequest(from) {
    const currentUser = localStorage.getItem('currentUser');
    const requests = JSON.parse(localStorage.getItem('friendRequests')) || [];
    const updated = requests.filter(r => !(r.from === from && r.to === currentUser));
    localStorage.setItem('friendRequests', JSON.stringify(updated));
    loadRequests();
}

document.addEventListener('DOMContentLoaded', () => {
    loadFriends();
    loadRequests();
});