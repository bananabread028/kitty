document.addEventListener("DOMContentLoaded", () => {
  const room = document.querySelector(".room");
  const roomPage = document.getElementById("roomPage");
  const letterPage = document.getElementById("letterPage");
  const panel = document.getElementById("messagePanel");
  const message = document.getElementById("messageText");

  function say(text) {
    if (!message || !panel) return;
    message.textContent = text;
  }

  // Make every decoration clickable
  document.querySelectorAll("[data-message]").forEach(item => {
    if (item.id === "lamp") return;

    item.addEventListener("click", event => {
      event.stopPropagation();
      say(item.dataset.message);

      if (item.classList.contains("toy")) {
        item.classList.remove("toy-bounce");
        void item.offsetWidth;
        item.classList.add("toy-bounce");
      }
    });
  });

  // Window: day/night
  document.querySelector(".window-decoration")
    .addEventListener("click", () => {
      room.classList.toggle("night");
      say(room.classList.contains("night")
        ? "Goodnight! The stars are out. ♡"
        : "Hello sunshine! ☀");
    });

  // Lamp
  document.getElementById("lamp").addEventListener("click", () => {
    room.classList.toggle("lamp-on");
    say(room.classList.contains("lamp-on")
      ? "The room is glowing warmly. ✨"
      : "The lamp is resting.");
  });

  // Cat
  const catMessages = [
    "Prrrr... hello! ♡",
    "The kitten wants to play!",
    "A little bundle of happiness.",
    "Someone is having fun!",
    "Sending you a tiny heart. ♡"
  ];

  document.getElementById("cat").addEventListener("click", () => {
    say(catMessages[Math.floor(Math.random() * catMessages.length)]);
  });

  // Open letter
  document.getElementById("openLetter").addEventListener("click", () => {
    roomPage.classList.remove("active");
    letterPage.classList.add("active");
    window.scrollTo(0, 0);
  });

  // Return to room
  document.getElementById("backToRoom").addEventListener("click", () => {
    letterPage.classList.remove("active");
    roomPage.classList.add("active");
    window.scrollTo(0, 0);
  });

  // Close message
  document.getElementById("closeMessage").addEventListener("click", () => {
    say("A cozy little room with a happy kitten. ♡");
  });

  say("Welcome! Explore every little corner. ♡");
});
