const chatForm = document.getElementById('chat-form');
const userInput = document.getElementById('user-input');
const chatBox = document.getElementById('chat-box');

chatForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const userMessage = userInput.value.trim();
    if (!userMessage) {
        return;
    }

    // Add user message to chat box
    addMessageToChatBox('user', userMessage);
    userInput.value = '';

    // Show "Thinking..." message
    const thinkingMessageElement = addMessageToChatBox('bot', 'Thinking...');

    try {
        const response = await fetch('/api/chat', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                messages: [{ role: 'user', content: userMessage }],
            }),
        });

        if (!response.ok) {
            thinkingMessageElement.innerHTML = marked.parse('Failed to get response from server.');
            return;
        }

        const data = await response.json();

        if (data.result) {
            thinkingMessageElement.innerHTML = marked.parse(data.result);
        } else {
            thinkingMessageElement.innerHTML = marked.parse('Sorry, no response received.');
        }
    } catch (error) {
        console.error('Error:', error);
        thinkingMessageElement.innerHTML = marked.parse('Failed to get response from server.');
    }

    chatBox.scrollTop = chatBox.scrollHeight;
});

function addMessageToChatBox(role, content) {
    const messageElement = document.createElement('div');
    messageElement.classList.add('chat-message', `${role}-message`);

    if (role === 'bot') {
        messageElement.innerHTML = marked.parse(content);
    } else {
        messageElement.textContent = content;
    }

    chatBox.appendChild(messageElement);
    chatBox.scrollTop = chatBox.scrollHeight;
    return messageElement;
}
