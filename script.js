
const message = document.getElementById("message");

const text = "Mujhe pata hai ke meri kisi baat se tumhara dil dukha hai. Mera bilkul bhi irada nahi tha tumhein hurt karne ka. Please mujhe maaf kar do. Tumhari friendship mere liye bohat special hai. ❤️";

let index = 0;

function typeMessage() {
    if (index < text.length) {
        message.textContent += text.charAt(index);
        index++;
        setTimeout(typeMessage, 45);
    }
}

typeMessage();


// ❤️ Floating Hearts - Only 10 Hearts
const heartsContainer = document.getElementById("hearts");

let heartCount = 0;
const maxHearts = 10;

function createHeart() {

    if (heartCount >= maxHearts) return;

    const heart = document.createElement("div");

    heart.classList.add("heart");

    heart.innerHTML = ["❤️", "💗", "💕", "💖", "🌸"][
        Math.floor(Math.random() * 5)
    ];

    heart.style.left = Math.random() * 100 + "vw";
    heart.style.fontSize = (15 + Math.random() * 20) + "px";

    heartsContainer.appendChild(heart);

    heartCount++;

    setTimeout(() => {
        heart.remove();
    }, 6000);
}

const heartInterval = setInterval(() => {

    if (heartCount >= maxHearts) {
        clearInterval(heartInterval);
        return;
    }

    createHeart();

}, 400);


// 💗 Yes Button
const yesBtn = document.getElementById("yesBtn");
const response = document.getElementById("response");

yesBtn.addEventListener("click", () => {

    response.innerHTML =
        "Yayyyyy! 🥹❤️ Thank You So Much! <br> You Made My Day! 🌸💗";

    // Celebration hearts are not added here,
    // so the total remains limited to 10.

    yesBtn.innerText = "You're The Best! ❤️";
    yesBtn.disabled = true;

});


// 🥺 No Button
const noBtn = document.getElementById("noBtn");

noBtn.addEventListener("click", () => {

    response.innerHTML =
        "It's okay 🥺 Take your time. I will respect your feelings. ❤️";

});
