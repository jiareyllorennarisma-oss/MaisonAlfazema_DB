const SCRIPT_URL = "https://script.google.com/macros/s/AKfycbwi12l4mAxZYho_NgJRyVk0YCHWfoPfY0QTpKiWSblTyHzkvhVLYLaoMfMYQrHQTUD7/exec"; // Replace with your deployed URL

document.addEventListener("DOMContentLoaded", () => {
    const grid = document.getElementById("product-grid");
    if (!grid) return;

    fetch(SCRIPT_URL)
        .then(res => res.json())
        .then(data => {
            grid.innerHTML = "";
            data.forEach(item => {
                const card = document.createElement("div");
                card.style.border = "1px solid #e0deda";
                card.style.padding = "1rem";
                card.innerHTML = `
                    <img src="${item.image}" alt="${item.name}" style="width: 100%; height: 350px; object-fit: cover;">
                    <h3 style="margin-top: 1rem; font-family: var(--font-serif);">${item.name}</h3>
                    <p style="color: #666; margin: 0.5rem 0;">$${item.price}</p>
                    <button class="btn" onclick="alert('Secure checkout integration ready for order ID: ${item.id}')">Acquire Piece</button>
                `;
                grid.appendChild(card);
            });
        })
        .catch(err => {
            grid.innerHTML = "<p>Unable to load collection at this moment.</p>";
        });
});