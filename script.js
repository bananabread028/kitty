
document.addEventListener("DOMContentLoaded", () => {

  const room = document.querySelector(".room");
  const roomPage = document.getElementById("roomPage");
  const letterPage = document.getElementById("letterPage");

  const panel = document.getElementById("messagePanel");
  const message = document.getElementById("messageText");

  const cat = document.getElementById("cat");
  const lamp = document.getElementById("lamp");

  const dayButton = document.getElementById("dayButton");
  const nightButton = document.getElementById("nightButton");

  const foodBowl = document.getElementById("foodBowl");
  const waterBowl = document.getElementById("waterBowl");

  let foodAvailable = true;
  let waterAvailable = true;

  function say(text) {
    if (!message || !panel) return;
    message.textContent = text;
  }

  // =================================
  // DAY AND NIGHT
  // =================================

  function setTime(isNight) {
    room.classList.toggle("night", isNight);

    if (dayButton) {
      dayButton.classList.toggle("selected", !isNight);
    }

    if (nightButton) {
      nightButton.classList.toggle("selected", isNight);
    }

    say(isNight
      ? "Goodnight! The little room is getting sleepy. ☾"
      : "Good morning! Hello sunshine! ☀");
  }

  dayButton?.addEventListener("click", () => {
    setTime(false);
  });

  nightButton?.addEventListener("click", () => {
    setTime(true);
  });

  // Keep the window clickable too
  document.querySelector(".window-decoration")
    ?.addEventListener("click", () => {
      setTime(!room.classList.contains("night"));
    });

  // =================================
  // LAMP
  // =================================

  lamp?.addEventListener("click", () => {
    room.classList.toggle("lamp-on");

    say(room.classList.contains("lamp-on")
      ? "The little lamp is glowing warmly. ✨"
      : "The lamp has been turned off. ♡");
  });

  // =================================
  // CLICKABLE DECORATIONS
  // =================================

  document.querySelectorAll("[data-message]").forEach(item => {

    if (
      item.id === "lamp" ||
      item.id === "foodBowl" ||
      item.id === "waterBowl"
    ) return;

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

  // =================================
  // CAT WALKING
  // =================================

  let catTimer;

  function moveCat() {

    if (!cat || !room || !roomPage.classList.contains("active")) {
      return;
    }

    const positions = [
      { left: 40, bottom: 12 },
      { left: 53, bottom: 10 },
      { left: 67, bottom: 12 },
      { left: 77, bottom: 9 },
      { left: 61, bottom: 14 },
      { left: 46, bottom: 11 },
      { left: 30, bottom: 10 },
      { left: 18, bottom: 12 }
    ];

    const position =
      positions[Math.floor(Math.random() * positions.length)];

    const currentLeft = parseFloat(cat.style.left) || 43;

    cat.classList.toggle(
      "facing-left",
      position.left < currentLeft
    );

    cat.classList.add("walking");

    cat.style.left = position.left + "%";
    cat.style.bottom = position.bottom + "%";

    clearTimeout(catTimer);

    catTimer = setTimeout(() => {
      cat.classList.remove("walking");

      catTimer = setTimeout(moveCat, 1200 + Math.random() * 1800);

    }, 2500);

  }

  moveCat();

  // =================================
  // CAT INTERACTION
  // =================================

  const catMessages = [
    "Prrrr... hello! ♡",
    "The kitten is exploring its little home!",
    "Meow! Do you want to play?",
    "Someone is having a lovely day!",
    "A tiny orange ball of happiness. ♡",
    "The kitty is looking for snacks!"
  ];

  cat?.addEventListener("click", () => {

    say(catMessages[
      Math.floor(Math.random() * catMessages.length)
    ]);

    cat.classList.add("walking");

    setTimeout(() => {
      cat.classList.remove("walking");
    }, 700);

  });

  // =================================
  // FEED THE CAT
  // =================================

  foodBowl?.addEventListener("click", event => {

    event.stopPropagation();

    if (!foodAvailable) {
      say("The food bowl is empty! Time to refill it. ♡");
      return;
    }

    foodAvailable = false;

    foodBowl.classList.add("empty");

    document.getElementById("foodContent").textContent = "♡";

    foodBowl.classList.add("bowl-bounce");

    say("Yummy! The kitty finished its food! 🐟");

    cat.style.left = "78%";
    cat.style.bottom = "11%";

    cat.classList.remove("facing-left");
    cat.classList.add("walking");

    setTimeout(() => {
      cat.classList.remove("walking");
    }, 2500);

  });

  // =================================
  // GIVE THE CAT WATER
  // =================================

  waterBowl?.addEventListener("click", event => {

    event.stopPropagation();

    if (!waterAvailable) {
      say("The water bowl needs a refill! 💧");
      return;
    }

    waterAvailable = false;

    waterBowl.classList.add("empty");

    document.querySelector("#waterBowl .bowl-content")
      .textContent = "♡";

    waterBowl.classList.add("bowl-bounce");

    say("The kitty had a refreshing drink! 💧");

    cat.style.left = "78%";
    cat.style.bottom = "11%";

    cat.classList.remove("facing-left");
    cat.classList.add("walking");

    setTimeout(() => {
      cat.classList.remove("walking");
    }, 2500);

  });

  // =================================
  // REFILL BOWLS
  // =================================

  function refillBowl(bowl, content, original) {

    bowl.addEventListener("dblclick", event => {

      event.stopPropagation();

      if (bowl === foodBowl) {
        foodAvailable = true;
      } else {
        waterAvailable = true;
      }

      bowl.classList.remove("empty");
      bowl.classList.remove("bowl-bounce");

      content.textContent = original;

      say("All refilled! Your kitty is ready for more. ♡");

    });

  }

  refillBowl(
    foodBowl,
    document.getElementById("foodContent"),
    "🐟"
  );

  refillBowl(
    waterBowl,
    document.querySelector("#waterBowl .bowl-content"),
    "💧"
  );

  // =================================
  // LETTER PAGE
  // =================================

  document.getElementById("openLetter")
    ?.addEventListener("click", () => {

      clearTimeout(catTimer);

      roomPage.classList.remove("active");
      letterPage.classList.add("active");

      window.scrollTo(0, 0);

    });

  document.getElementById("backToRoom")
    ?.addEventListener("click", () => {

      letterPage.classList.remove("active");
      roomPage.classList.add("active");

      window.scrollTo(0, 0);

      moveCat();

    });

  // =================================
  // CLOSE MESSAGE
  // =================================

  document.getElementById("closeMessage")
    ?.addEventListener("click", () => {

      say("A cozy little room with a happy kitten. ♡");

    });

  say("Welcome! Explore every little corner. ♡");

});
