/* =================================
   PAGE NAVIGATION
================================= */

const roomPage = document.getElementById("roomPage");
const letterPage = document.getElementById("letterPage");

const openLetterButton = document.getElementById("openLetter");
const backButton = document.getElementById("backToRoom");

function changePage(from, to) {
  from.classList.remove("active");

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });

  setTimeout(() => {
    to.classList.add("active");
  }, 180);
}

openLetterButton.addEventListener("click", () => {
  changePage(roomPage, letterPage);
});

backButton.addEventListener("click", () => {
  changePage(letterPage, roomPage);
});


/* =================================
   INTERACTIVE MESSAGE PANEL
================================= */

const messagePanel = document.getElementById("messagePanel");
const messageText = document.getElementById("messageText");
const closeMessage = document.getElementById("closeMessage");

function showMessage(message) {
  messageText.textContent = message;

  messagePanel.classList.remove("message-pop");

  void messagePanel.offsetWidth;

  messagePanel.classList.add("message-pop");
}

closeMessage.addEventListener("click", () => {
  messageText.textContent =
    "A cozy little room with a very happy kitten.";
});


/* =================================
   INTERACTIVE DECORATIONS
================================= */

document.querySelectorAll("[data-message]").forEach(item => {

  item.addEventListener("click", event => {

    event.stopPropagation();

    const message = item.dataset.message;

    showMessage(message);

  });

});


/* =================================
   LAMP: TURN LIGHTS ON AND OFF
================================= */

const room = document.querySelector(".room");
const lamp = document.getElementById("lamp");

let lampOn = false;

lamp.addEventListener("click", () => {

  lampOn = !lampOn;

  room.classList.toggle("lamp-on", lampOn);

  if (lampOn) {
    showMessage("The little lamp is glowing. Everything feels warmer now. ✨");
  } else {
    showMessage("The little lamp has been turned off. A peaceful evening.");
  }

});


/* =================================
   WINDOW: CHANGE DAY AND NIGHT
================================= */

const windowDecoration =
  document.querySelector(".window-decoration");

let nightMode = false;

windowDecoration.addEventListener("click", () => {

  nightMode = !nightMode;

  room.classList.toggle("night", nightMode);

  if (nightMode) {
    showMessage("The sun has gone down. Hello, little evening stars. 🌙");
  } else {
    showMessage("A lovely sunny afternoon has returned. ☀");
  }

});


/* =================================
   CAT INTERACTION
================================= */

const cat = document.getElementById("cat");

const catMessages = [
  "The little kitten is having the best day ever.",
  "A tiny bundle of peach-colored happiness. ♡",
  "The kitten has spotted another toy!",
  "Someone is very busy exploring.",
  "A little friend deserves a little rest.",
  "Prrrr... everything is lovely here."
];

let catMessageIndex = 0;

cat.addEventListener("click", () => {

  showMessage(catMessages[catMessageIndex]);

  catMessageIndex++;

  if (catMessageIndex >= catMessages.length) {
    catMessageIndex = 0;
  }

  createHearts();

});


/* =================================
   FLOATING HEART EFFECT
================================= */

function createHearts() {

  const heart = document.createElement("div");

  heart.textContent = "♡";

  heart.className = "floating-heart";

  const catPosition = cat.getBoundingClientRect();

  heart.style.left =
    (catPosition.left + catPosition.width / 2) + "px";

  heart.style.top =
    (catPosition.top + 5) + "px";

  document.body.appendChild(heart);

  setTimeout(() => {
    heart.remove();
  }, 1800);

}


/* =================================
   TOY CLICK EFFECT
================================= */

document.querySelectorAll(".toy").forEach(toy => {

  toy.addEventListener("click", () => {

    toy.classList.remove("toy-bounce");

    void toy.offsetWidth;

    toy.classList.add("toy-bounce");

  });

});


/* =================================
   RANDOM AMBIENT SPARKLES
================================= */

function createSparkle() {

  if (!roomPage.classList.contains("active")) {
    return;
  }

  const sparkle = document.createElement("div");

  sparkle.className = "random-sparkle";

  sparkle.textContent =
    Math.random() > 0.5 ? "✦" : "✧";

  sparkle.style.left =
    Math.random() * 95 + "%";

  sparkle.style.top =
    Math.random() * 90 + "%";

  room.appendChild(sparkle);

  setTimeout(() => {
    sparkle.remove();
  }, 2500);

}

setInterval(createSparkle, 900);


/* =================================
   WELCOME MESSAGE
================================= */

window.addEventListener("load", () => {

  setTimeout(() => {

    showMessage(
      "Welcome! Take your time and explore this little world. ♡"
    );

  }, 700);

});
Sent
Compose
Write a message
