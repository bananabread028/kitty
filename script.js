
document.addEventListener("DOMContentLoaded", () => {

  const room = document.querySelector(".room");
  const cat = document.getElementById("cat");

  const foodBowl = document.getElementById("foodBowl");
  const waterBowl = document.getElementById("waterBowl");

  const message = document.getElementById("messageText");

  const roomPage = document.getElementById("roomPage");
  const letterPage = document.getElementById("letterPage");

  const dayButton = document.getElementById("dayButton");
  const nightButton = document.getElementById("nightButton");

  let foodAvailable = true;
  let waterAvailable = true;
  let catBusy = false;
  let wanderTimer;

  function say(text) {
    if (message) message.textContent = text;
  }

  // DAY AND NIGHT

  function setTime(isNight) {

    room.classList.toggle("night", isNight);

    dayButton.classList.toggle("selected", !isNight);
    nightButton.classList.toggle("selected", isNight);

    say(isNight
      ? "Goodnight, Brimsley! The stars are out. ☾"
      : "Good morning, Brimsley! ☀"
    );

  }

  dayButton.addEventListener("click", () => setTime(false));
  nightButton.addEventListener("click", () => setTime(true));


  // LAMP

  document.getElementById("lamp").addEventListener("click", () => {

    room.classList.toggle("lamp-on");

    say(room.classList.contains("lamp-on")
      ? "The lamp is glowing warmly! ✨"
      : "The lamp has been turned off. ♡"
    );

  });


  // CLICKABLE DECORATIONS AND TOYS

  document.querySelectorAll("[data-message]").forEach(item => {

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


  // CAT DIRECTION

  function faceTarget(target) {

    const current = parseFloat(cat.style.left) || 44;

    cat.classList.toggle("facing-left", target < current);

  }


  // MOVE CAT

  function moveCat(left, bottom) {

    return new Promise(resolve => {

      const safeLeft = Math.max(1, Math.min(87, left));
      const safeBottom = Math.max(4, Math.min(30, bottom));

      faceTarget(safeLeft);

      cat.classList.add("walking");

      cat.style.left = safeLeft + "%";
      cat.style.bottom = safeBottom + "%";

      setTimeout(() => {

        cat.classList.remove("walking");
        resolve();

      }, 1550);

    });

  }


  // WALK TO BOWLS

  async function walkToBowl(bowl) {

    const roomRect = room.getBoundingClientRect();
    const bowlRect = bowl.getBoundingClientRect();

    const catWidth = cat.getBoundingClientRect().width;

    const left =
      ((bowlRect.left - roomRect.left - catWidth * 0.6)
      / roomRect.width) * 100;

    const bottom =
      ((roomRect.bottom - bowlRect.bottom + 3)
      / roomRect.height) * 100;

    await moveCat(left, bottom);

  }


  // RANDOM WALKING

  async function wander() {

    if (catBusy || !roomPage.classList.contains("active")) {
      return;
    }

    const randomLeft = 5 + Math.random() * 80;
    const randomBottom = 7 + Math.random() * 15;

    await moveCat(randomLeft, randomBottom);

    scheduleWander(1200 + Math.random() * 1800);

  }


  function scheduleWander(delay = 1500) {

    clearTimeout(wanderTimer);

    if (!catBusy && roomPage.classList.contains("active")) {

      wanderTimer = setTimeout(wander, delay);

    }

  }


  // EATING AND DRINKING

  async function useBowl(bowl, type) {

    if (catBusy) return;

    const available =
      type === "food" ? foodAvailable : waterAvailable;

    // Empty bowl: clicking refills it.

    if (!available) {

      if (type === "food") {
        foodAvailable = true;
      } else {
        waterAvailable = true;
      }

      bowl.classList.remove("empty");

      say(type === "food"
        ? "Brimsley's food bowl has been refilled! ♡"
        : "Fresh water for Brimsley! 💧"
      );

      return;

    }

    catBusy = true;
    clearTimeout(wanderTimer);

    say(type === "food"
      ? "Brimsley is walking to his food bowl! ♡"
      : "Brimsley is walking to his water bowl! 💧"
    );

    await walkToBowl(bowl);

    if (type === "food") {
      foodAvailable = false;
    } else {
      waterAvailable = false;
    }

    bowl.classList.add("empty");

    cat.classList.add(
      type === "food" ? "eating" : "drinking"
    );

    say(type === "food"
      ? "Munch munch! Brimsley is eating. ♡"
      : "Lap lap lap! Brimsley is drinking. 💧"
    );

    await new Promise(resolve => setTimeout(resolve, 2800));

    cat.classList.remove("eating", "drinking");

    say(type === "food"
      ? "Brimsley finished his food! What a happy kitty."
      : "Brimsley finished drinking! ♡"
    );

    catBusy = false;

    scheduleWander(1000);

  }


  foodBowl.addEventListener("click", () => {
    useBowl(foodBowl, "food");
  });

  waterBowl.addEventListener("click", () => {
    useBowl(waterBowl, "water");
  });


  // PET BRIMSLEY

  function petCat() {

    if (catBusy) return;

    cat.classList.add("petted");

    say("Prrrr... Brimsley loves being petted! ♡");

    setTimeout(() => {
      cat.classList.remove("petted");
    }, 700);

  }

  cat.addEventListener("click", petCat);

  cat.addEventListener("keydown", event => {

    if (event.key === "Enter" || event.key === " ") {

      event.preventDefault();
      petCat();

    }

  });


  // OPEN LETTER

  document.getElementById("openLetter").addEventListener("click", () => {

    clearTimeout(wanderTimer);

    roomPage.classList.remove("active");
    letterPage.classList.add("active");

    window.scrollTo(0, 0);

  });


  // BACK TO ROOM

  document.getElementById("backToRoom").addEventListener("click", () => {

    letterPage.classList.remove("active");
    roomPage.classList.add("active");

    window.scrollTo(0, 0);

    scheduleWander(500);

  });


  // CLOSE MESSAGE

  document.getElementById("closeMessage").addEventListener("click", () => {

    say("Welcome to Brimsley's cozy little home! ♡");

  });


  // START

  say("Welcome to Brimsley's little world! ♡");

  scheduleWander(1000);

});
