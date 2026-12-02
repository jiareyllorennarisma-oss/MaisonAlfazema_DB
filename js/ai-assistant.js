document.addEventListener("DOMContentLoaded", () => {
    const toggleBtn = document.getElementById("ai-toggle-btn");
    const chatBox = document.getElementById("ai-chat-box");
    const sendBtn = document.getElementById("ai-send");
    const inputField = document.getElementById("ai-input");
    const messages = document.getElementById("ai-messages");

    if (!toggleBtn) return;

    toggleBtn.addEventListener("click", () => {
        chatBox.style.display = chatBox.style.display === "block" ? "none" : "block";
    });

    sendBtn.addEventListener("click", handleUserQuery);
    inputField.addEventListener("keypress", (e) => {
        if (e.key === "Enter") handleUserQuery();
    });

    function handleUserQuery() {
        const text = inputField.value.trim();
        if (!text) return;

        messages.innerHTML += `<p style="margin: 0.5rem 0; text-align: right;"><strong>You:</strong> ${text}</p>`;
        inputField.value = "";

        setTimeout(() => {
            let reply = "Maison Alfazema offers standard unisex tailored sizing. Would you like assistance with measurements or fabric compositions?";
            const lower = text.toLowerCase();
            if (lower.includes("shipping") || lower.includes("delivery")) {
                reply = "We provide complimentary global express shipping on all orders over $300.";
            } else if (lower.includes("return")) {
                reply = "Returns are accepted within 14 days of delivery for unworn items in pristine condition.";
            }
            messages.innerHTML += `<p style="margin: 0.5rem 0; color: var(--accent-color);"><strong>Stylist:</strong> ${reply}</p>`;
            messages.scrollTop = messages.scrollHeight;
        }, 600);
    }
});