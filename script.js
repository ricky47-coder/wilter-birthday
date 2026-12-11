
function openLetter() {
    const letter = document.getElementById("loveLetter");
    const envelope = document.getElementById("envelopeButton");

    letter.classList.add("show");
    letter.setAttribute("aria-hidden", "false");

    envelope.classList.add("opened");
    envelope.querySelector(".open-text").textContent = "YOUR LETTER IS OPEN ❤️";

    createConfetti();

    setTimeout(() => {
        letter.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });
    }, 200);
}

function closeLetter() {
    const letter = document.getElementById("loveLetter");
    const envelope = document.getElementById("envelopeButton");

    letter.classList.remove("show");
    letter.setAttribute("aria-hidden", "true");

    envelope.classList.remove("opened");
    envelope.querySelector(".open-text").textContent = "TAP TO OPEN YOUR LETTER";
}

function createConfetti() {
    const container = document.getElementById("confetti");
    const decorations = ["❤️", "✨", "💗", "🌸", "🎉", "💕"];

    for (let i = 0; i < 45; i++) {
        const piece = document.createElement("span");

        piece.className = "confetti-piece";
        piece.textContent = decorations[Math.floor(Math.random() * decorations.length)];
        piece.style.left = Math.random() * 100 + "vw";
        piece.style.animationDelay = Math.random() * 1.5 + "s";
        piece.style.fontSize = (14 + Math.random() * 18) + "px";

        container.appendChild(piece);

        setTimeout(() => piece.remove(), 5000);
    }
}
