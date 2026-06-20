function sendMessage() {

    let input = document.getElementById("messageInput");
    let chatBox = document.getElementById("chatBox");

    let message = input.value.toLowerCase();

    if (message === "") {
        return;
    }

    chatBox.innerHTML +=
`<div class="user-message">${message}</div>`;
    let botReply = "";

    if (message === "hello") {
        botReply = "Hi! How are you?";
    }
    else if (message === "how are you") {
        botReply = "I am fine. Thanks for asking!";
    }
    else if (message === "your name") {
        botReply = "I am your AI ChatBot.";
    }
    else {
        botReply = "Sorry, I don't understand that yet.";
    }

    chatBox.innerHTML +=
`<div class="bot-message">${botReply}</div>`;
    input.value = "";
}
document.getElementById("messageInput")
.addEventListener("keypress", function(event){

    if(event.key === "Enter"){
        sendMessage();
    }
    chatBox.scrollTop = chatBox.scrollHeight;

});