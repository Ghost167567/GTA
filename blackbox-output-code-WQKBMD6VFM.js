function loadChatFriends() {
    const currentUser = localStorage.getItem('currentUser');
    const friends = JSON.parse(localStorage.getItem('friends')) || {};
    const userFriends = friends[currentUser] || [];
    document.getElementById('chat-friends').innerHTML = userFriends.map(f => `<button onclick="selectChat('${f}')">${f}</button>`).join('');
}

let selectedFriend = null;

function selectChat(friend) {
    selectedFriend = friend;
    loadMessages();
}

function loadMessages() {
    if (!selectedFriend) return;
    const currentUser = localStorage.getItem('currentUser');
    const chats = JSON.parse