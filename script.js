document.addEventListener("DOMContentLoaded", () => {

  const room = document.querySelector(".room");
  const roomPage = document.getElementById("roomPage");
  const letterPage = document.getElementById("letterPage");

  const message = document.getElementById("messageText");
  const panel = document.getElementById("messagePanel");

  function say(text) {
    message.textContent = text;
    panel.classList.remove("message-pop");
    void panel.offsetWidth;
    panel.classList.add("message-pop");
  }

  // LETTER NAVIGATION

  document.getElementById("openLetter").onclick = () => {
    roomPage.classList.remove("active");
    letterPage.classList.add("active");
    window.scrollTo(0, 0);
  };

  document.getElementById("backToRoom").onclick = () => {
    letterPage.classList.remove("active");
    roomPage.classList.add("active");
    window.scrollTo(0, 0);
  };

  // CLOSE MESSAGE

  document.getElementById("closeMessage").onclick = () => {
    say("A cozy little room with a very happy kitten. ♡");
  };

  // DECORATIONS

  document.querySelectorAll(
    "[data-message]:not(#lamp)"
  ).forEach(element => {

    element.addEventListener("click", () => {

      say(element.dataset.message);

      if (element.classList.contains("toy")) {
        element.classList.remove("toy-bounce");
        void element.offsetWidth;
        element.classList.add("toy-bounce");
      }

    });

  });

  // WINDOW

  const windowElement =
    document.querySelector(".window-decoration");

  windowElement.addEventListener("click", () => {

    room.classList.toggle("night");

    say(
      room.classList.contains("night")
        ? "Goodnight, little world. The stars are out! ✨"
        : "The sunshine is back! ☀"
    );

  });

  // LAMP

  const lamp = document.getElementById("lamp");

  lamp.addEventListener("click", () => {

    room.classList.toggle("lamp-on");

    say(
      room.classList.contains("lamp-on")
        ? "A lovely warm glow fills the room. ♡"
        : "The little lamp is taking a rest."
    );

  });

  // KITTEN

  const cat = document.getElementById("cat");

  const catMessages = [
    "Prrrr... hello there! ♡",
    "The kitten wants to play!",
    "Someone is having a lovely day!",
    "A tiny peach-colored bundle of happiness.",
    "The kitten sends you a little happiness."
  ];

  cat.addEventListener("click", () => {

    say(
      catMessages[
        Math.floor(Math.random() * catMessages.length)
      ]
    );

    const heart = document.createElement("span");

    heart.className = "floating-heart";
    heart.textContent = "♡";

    const rect = cat.getBoundingClientRect();

    heart.style.left = rect.left + "px";
    heart.style.top = rect.top + "px";

    document.body.appendChild(heart);

    setTimeout(() => heart.remove(), 1800);

  });

  // SPARKLES

  setInterval(() => {

    if (!roomPage.classList.contains("active")) return;

    const sparkle = document.createElement("span");

    sparkle.className = "random-sparkle";
    sparkle.textContent = Math.random() > 0.5 ? "✦" : "✧";

    sparkle.style.left = Math.random() * 95 + "%";
    sparkle.style.top = Math.random() * 90 + "%";

    room.appendChild(sparkle);

    setTimeout(() => sparkle.remove(), 2500);

  }, 1200);

  say("Welcome! Explore every little corner. ♡");

});
