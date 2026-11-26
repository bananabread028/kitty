const roomPage = document.getElementById("roomPage");
const letterPage = document.getElementById("letterPage");

const room = document.querySelector(".room");
const messageText = document.getElementById("messageText");
const messagePanel = document.getElementById("messagePanel");

function showMessage(message) {
  messageText.textContent = message;
  messagePanel.classList.remove("message-pop");
  void messagePanel.offsetWidth;
  messagePanel.classList.add("message-pop");
}

/* PAGE NAVIGATION */

document.getElementById("openLetter").addEventListener("click", () => {
  roomPage.classList.remove("active");
  letterPage.classList.add("active");
  window.scrollTo(0, 0);
});

document.getElementById("backToRoom").addEventListener("click", () => {
  letterPage.classList.remove("active");
  roomPage.classList.add("active");
  window.scrollTo(0, 0);
});

/* CLOSE MESSAGE */

document.getElementById("closeMessage").addEventListener("click", () => {
  showMessage("A cozy little room with a very happy kitten. ♡");
});

/* ALL ROOM INTERACTIONS */

room.addEventListener("click", function(event) {

  const target = event.target;

  // Find the nearest interactive decoration
  const decoration = target.closest("[data-message]");

  if (decoration && room.contains(decoration)) {
    event.stopPropagation();
    showMessage(decoration.dataset.message);

    if (decoration.classList.contains("toy")) {
      decoration.classList.remove("toy-bounce");
      void decoration.offsetWidth;
      decoration.classList.add("toy-bounce");
    }

    return;
  }

  // Window: day and night
  if (target.closest(".window-decoration")) {
    room.classList.toggle("night");

    showMessage(
      room.classList.contains("night")
        ? "The evening sky is here. Goodnight, little world. 🌙"
        : "The sunshine is back! What a lovely day. ☀"
    );

    return;
  }

  // Lamp
  if (target.closest("#lamp")) {
    room.classList.toggle("lamp-on");

    showMessage(
      room.classList.contains("lamp-on")
        ? "A warm little glow fills the room. ✨"
        : "The lamp is resting for now."
    );

    return;
  }

  // Cat
  if (target.closest("#cat")) {
    const messages = [
      "Prrrr... hello there! ♡",
      "The kitten wants to play!",
      "A little peach-colored bundle of happiness.",
      "Someone is having a wonderful day!",
      "The kitten sends you a tiny bit of happiness."
    ];

    const message = messages[
      Math.floor(Math.random() * messages.length)
    ];

    showMessage(message);

    const heart = document.createElement("div");
    heart.className = "floating-heart";
    heart.textContent = "♡";

    const position = target.closest("#cat").getBoundingClientRect();

    heart.style.left = position.left + "px";
    heart.style.top = position.top + "px";

    document.body.appendChild(heart);

    setTimeout(() => heart.remove(), 1800);

  }

});

/* SPARKLES */

function createSparkle() {
  if (!roomPage.classList.contains("active")) return;

  const sparkle = document.createElement("div");

  sparkle.className = "random-sparkle";
  sparkle.textContent = Math.random() > 0.5 ? "✦" : "✧";

  sparkle.style.left = Math.random() * 95 + "%";
  sparkle.style.top = Math.random() * 90 + "%";

  room.appendChild(sparkle);

  setTimeout(() => sparkle.remove(), 2500);
}

setInterval(createSparkle, 1200);

/* WELCOME */

window.addEventListener("load", () => {
  showMessage("Welcome! Explore every little corner. ♡");
});
