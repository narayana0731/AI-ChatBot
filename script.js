const API_KEY = ""; // Add your Gemini API key here when running locally

async function sendMessage() {

    let input = document.getElementById("messageInput");
    let chatBox = document.getElementById("chatBox");

    let message = input.value.trim();

    if (message === "") {
        return;
    }

    chatBox.innerHTML +=
    `<div class="user-message">${message}</div>`;

    input.value = "";

    try {

        chatBox.innerHTML +=
        `<div class="bot-message" id="loading">Thinking...</div>`;

        // If no API key is provided
        if (API_KEY === "") {

            document.getElementById("loading").remove();

            chatBox.innerHTML +=
            `<div class="bot-message">
            API key removed for GitHub upload.<br>
            Add your Gemini API key in script.js to enable AI responses.
            </div>`;

            return;
        }

        const response = await fetch(
            `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${API_KEY}`,
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    contents: [
                        {
                            parts: [
                                {
                                    text: `
Answer the user's question in this format:

1. Definition
2. Key Points
3. Features/Types (if applicable)
4. Example
5. Interview Highlights
6. Short Summary

Use headings, bullet points, and simple language.

Question: ${message}
`
                                }
                            ]
                        }
                    ]
                })
            }
        );

        const data = await response.json();

        if (!response.ok) {

            document.getElementById("loading").remove();

            chatBox.innerHTML +=
            `<div class="bot-message">
            ${data.error?.message || "API Error"}
            </div>`;

            return;
        }

        document.getElementById("loading").remove();

        let botReply =
            data.candidates[0].content.parts[0].text;

        let botDiv = document.createElement("div");

        botDiv.className = "bot-message";

        chatBox.appendChild(botDiv);

        let i = 0;

        let typing = setInterval(() => {

            botDiv.innerHTML += botReply.charAt(i);

            i++;

            if (i >= botReply.length) {

                clearInterval(typing);

                localStorage.setItem(
                    "chatHistory",
                    chatBox.innerHTML
                );
            }

        }, 20);

        chatBox.scrollTop = chatBox.scrollHeight;

    } catch (error) {

        let loading =
            document.getElementById("loading");

        if (loading) {
            loading.remove();
        }

        chatBox.innerHTML +=
        `<div class="bot-message">
        Error: ${error.message}
        </div>`;

        console.log(error);
    }
}

document.getElementById("messageInput")
.addEventListener("keypress", function(event) {

    if (event.key === "Enter") {
        sendMessage();
    }

});

function clearChat() {

    document.getElementById("chatBox").innerHTML = "";

    localStorage.removeItem("chatHistory");
}

function toggleTheme() {

    document.body.classList.toggle("dark-mode");
}

window.onload = function() {

    let savedChat =
        localStorage.getItem("chatHistory");

    if (savedChat) {

        document.getElementById("chatBox").innerHTML =
            savedChat;
    }
};