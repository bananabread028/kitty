
document.addEventListener("DOMContentLoaded", () => {

  // ELEMENTS

  const room = document.querySelector(".room");
  const cat = document.getElementById("cat");

  const foodBowl = document.getElementById("foodBowl");
  const waterBowl = document.getElementById("waterBowl");

  const message = document.getElementById("messageText");

  const roomPage = document.getElementById("roomPage");
  const letterPage = document.getElementById("letterPage");

  let foodAvailable = true;
  let waterAvailable = true;
  let catBusy = false;
  let wanderTimer;

  const say = text => {
    message.textContent = text;
  };

  const wait = ms =>
    new Promise(resolve => setTimeout(resolve, ms));


  // DAY AND NIGHT

  function setTime(night) {

    room.classList.toggle("night", night);

    document.getElementById("dayButton")
      .classList.toggle("selected", !night);

    document.getElementById("nightButton")
      .classList.toggle("selected", night);

    say(
      night
        ? "Goodnight, Brimsley! The stars are out. ☾"
        : "Good morning, Brimsley! ☀"
    );

  }

  document.getElementById("dayButton")
    .addEventListener("click", () => {
      setTime(false);
    });

  document.getElementById("nightButton")
    .addEventListener("click", () => {
      setTime(true);
    });


  // LAMP

  document.getElementById("lamp")
    .addEventListener("click", () => {

      room.classList.toggle("lamp-on");

      say(
        room.classList.contains("lamp-on")
          ? "The lamp is glowing warmly. ✨"
          : "The lamp has been turned off. ♡"
      );

    });


  // CLICKABLE DECORATIONS

  document.querySelectorAll("[data-message]")
    .forEach(item => {

      item.addEventListener("click", () => {
        say(item.dataset.message);
      });

    });


  // CAT FACING DIRECTION

  function setFacing(target) {

    const current = parseFloat(cat.style.left) || 44;

    cat.classList.toggle(
      "facing-left",
      target < current
    );

  }


  // CAT MOVEMENT

  async function moveCat(left, bottom) {

    setFacing(left);

    cat.classList.add("walking");

    cat.style.left =
      Math.max(0, Math.min(88, left)) + "%";

    cat.style.bottom =
      Math.max(3, Math.min(35, bottom)) + "%";

    await wait(1550);

    cat.classList.remove("walking");

  }


  // WALK TO BOWL

  async function walkToBowl(bowl) {

    const roomRect = room.getBoundingClientRect();
    const bowlRect = bowl.getBoundingClientRect();

    const catWidth =
      cat.getBoundingClientRect().width;

    const left =
      (bowlRect.left - roomRect.left - catWidth * .72)
      / roomRect.width * 100;

    const bottom =
      (roomRect.bottom - bowlRect.bottom + 2)
      / roomRect.height * 100;

    await moveCat(left, bottom);

  }


  // CAT WANDERING

  function scheduleWander(delay = 1200) {

    clearTimeout(wanderTimer);

    if (
      !catBusy &&
      roomPage.classList.contains("active")
    ) {

      wanderTimer = setTimeout(wander, delay);

    }

  }


  async function wander() {

    if (
      catBusy ||
      !roomPage.classList.contains("active")
    ) return;

    const left = 8 + Math.random() * 78;
    const bottom = 8 + Math.random() * 12;

    await moveCat(left, bottom);

    scheduleWander(
      1300 + Math.random() * 1800
    );

  }


  // EATING AND DRINKING

  async function useBowl(bowl, type) {

    if (catBusy) return;

    const available =
      type === "food"
        ? foodAvailable
        : waterAvailable;

    if (!available) {

      say(
        type === "food"
          ? "Brimsley's food bowl is empty! Double-click to refill. ♡"
          : "Brimsley's water bowl is empty! Double-click to refill. ♡"
      );

      return;

    }

    catBusy = true;

    clearTimeout(wanderTimer);

    say(
      type === "food"
        ? "Brimsley is walking over for a snack! ♡"
        : "Brimsley is walking over for a drink! 💧"
    );

    // Walk towards bowl

    await walkToBowl(bowl);

    // Empty bowl

    if (type === "food") {
      foodAvailable = false;
    } else {
      waterAvailable = false;
    }

    bowl.classList.add("empty");

    // Eating or drinking animation

    cat.classList.add(
      type === "food" ? "eating" : "drinking"
    );

    say(
      type === "food"
        ? "Munch munch! Brimsley is enjoying the food. ♡"
        : "Lap lap lap! Brimsley is drinking fresh water. 💧"
    );

    await wait(2800);

    cat.classList.remove("eating", "drinking");

    say(
      type === "food"
        ? "Brimsley finished the food! What a happy kitty. ♡"
        : "Brimsley feels refreshed! ♡"
    );

    catBusy = false;

    scheduleWander(900);

  }


  // FOOD BOWL

  foodBowl.addEventListener("click", () => {

    useBowl(foodBowl, "food");

  });


  // WATER BOWL

  waterBowl.addEventListener("click", () => {

    useBowl(waterBowl, "water");

  });


  // REFILL FOOD

  foodBowl.addEventListener("dblclick", event => {

    event.preventDefault();

    foodAvailable = true;

    foodBowl.classList.remove("empty");

    say("Brimsley's food bowl has been refilled! ♡");

  });


  // REFILL WATER

  waterBowl.addEventListener("dblclick", event => {

    event.preventDefault();

    waterAvailable = true;

    waterBowl.classList.remove("empty");

    say("Fresh water for Brimsley! 💧");

  });


  // PET THE CAT

  function petCat() {

    if (catBusy) return;

    say("Prrrr... Brimsley loves attention! ♡");

    cat.classList.add("petted");

    setTimeout(() => {

      cat.classList.remove("petted");

    }, 700);

  }


  cat.addEventListener("click", petCat);


  cat.addEventListener("keydown", event => {

    if (
      event.key === "Enter" ||
      event.key === " "
    ) {

      event.preventDefault();

      petCat();

    }

  });


  // OPEN LETTER

  document.getElementById("openLetter")
    .addEventListener("click", () => {

      clearTimeout(wanderTimer);

      roomPage.classList.remove("active");

      letterPage.classList.add("active");

      window.scrollTo(0, 0);

    });


  // BACK TO ROOM

  document.getElementById("backToRoom")
    .addEventListener("click", () => {

      letterPage.classList.remove("active");

      roomPage.classList.add("active");

      window.scrollTo(0, 0);

      scheduleWander(300);

    });


  // CLOSE MESSAGE

  document.getElementById("closeMessage")
    .addEventListener("click", () => {

      say("Welcome to Brimsley's cozy little home! ♡");

    });


  // START BRIMSLEY'S WORLD

  say("Welcome! Brimsley is happy to see you. ♡");

  scheduleWander(700);

});
