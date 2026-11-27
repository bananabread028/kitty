
document.addEventListener("DOMContentLoaded", () => {

  // =====================================
  // ELEMENTS
  // =====================================

  const room = document.querySelector(".room");
  const roomPage = document.getElementById("roomPage");
  const letterPage = document.getElementById("letterPage");

  const cat = document.getElementById("cat");
  const foodBowl = document.getElementById("foodBowl");
  const waterBowl = document.getElementById("waterBowl");

  const message = document.getElementById("messageText");

  let foodAvailable = true;
  let waterAvailable = true;
  let catBusy = false;
  let wanderTimer = null;

  const say = text => {
    if (message) message.textContent = text;
  };

  const wait = ms =>
    new Promise(resolve => setTimeout(resolve, ms));


  // =====================================
  // DAY AND NIGHT
  // =====================================

  function setTime(isNight) {

    room.classList.toggle("night", isNight);

    document.getElementById("dayButton")
      .classList.toggle("selected", !isNight);

    document.getElementById("nightButton")
      .classList.toggle("selected", isNight);

    say(
      isNight
        ? "Goodnight! The stars are out. ☾"
        : "Hello sunshine! ☀"
    );

  }

  document.getElementById("dayButton")
    .addEventListener("click", () => setTime(false));

  document.getElementById("nightButton")
    .addEventListener("click", () => setTime(true));

  document.querySelector(".window-decoration")
    .addEventListener("click", () => {
      setTime(!room.classList.contains("night"));
    });


  // =====================================
  // LAMP
  // =====================================

  document.getElementById("lamp")
    .addEventListener("click", event => {

      event.stopPropagation();

      room.classList.toggle("lamp-on");

      say(
        room.classList.contains("lamp-on")
          ? "The lamp is glowing warmly. ✨"
          : "The lamp is resting. ♡"
      );

    });


  // =====================================
  // CLICKABLE DECORATIONS
  // =====================================

  document.querySelectorAll("[data-message]")
    .forEach(item => {

      item.addEventListener("click", event => {

        event.stopPropagation();

        say(item.dataset.message);

        if (item.classList.contains("toy")) {

          item.animate(
            [
              { transform: "translateY(0)" },
              { transform: "translateY(-9px)" },
              { transform: "translateY(0)" }
            ],
            { duration: 350 }
          );

        }

      });

    });


  // =====================================
  // CAT FACING DIRECTION
  // =====================================

  function setFacing(targetLeft) {

    const current = parseFloat(cat.style.left) || 44;

    cat.classList.toggle(
      "facing-left",
      targetLeft < current
    );

  }


  // =====================================
  // CAT MOVEMENT
  // =====================================

  async function moveCat(leftPercent, bottomPercent) {

    if (!cat || !room) return;

    setFacing(leftPercent);

    cat.classList.add("walking");

    cat.style.left =
      `${Math.max(0, Math.min(88, leftPercent))}%`;

    cat.style.bottom =
      `${Math.max(3, Math.min(35, bottomPercent))}%`;

    await wait(1550);

    cat.classList.remove("walking");

  }


  // =====================================
  // WALK TO FOOD OR WATER BOWL
  // =====================================

  async function walkToBowl(bowl) {

    const roomRect = room.getBoundingClientRect();
    const bowlRect = bowl.getBoundingClientRect();

    const catWidth = cat.getBoundingClientRect().width;

    const leftPx =
      bowlRect.left - roomRect.left - catWidth * 0.72;

    const leftPercent =
      (leftPx / roomRect.width) * 100;

    const bottomPx =
      roomRect.bottom - bowlRect.bottom + 2;

    const bottomPercent =
      (bottomPx / roomRect.height) * 100;

    await moveCat(leftPercent, bottomPercent);

  }


  // =====================================
  // CAT WANDERING
  // =====================================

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


  // =====================================
  // EATING AND DRINKING
  // =====================================

  async function useBowl(bowl, kind) {

    if (catBusy) return;

    const available =
      kind === "food"
        ? foodAvailable
        : waterAvailable;

    if (!available) {

      say(
        kind === "food"
          ? "The food bowl is empty. Double-click it to refill! ♡"
          : "The water bowl is empty. Double-click it to refill! ♡"
      );

      return;

    }

    catBusy = true;

    clearTimeout(wanderTimer);

    say(
      kind === "food"
        ? "The kitty is walking over for a snack! ♡"
        : "The kitty is walking over for a drink! ♡"
    );

    // Walk towards the selected bowl
    await walkToBowl(bowl);

    // Empty the bowl
    bowl.classList.add("empty");

    if (kind === "food") {
      foodAvailable = false;
    } else {
      waterAvailable = false;
    }

    // Eating or drinking animation
    cat.classList.add(
      kind === "food" ? "eating" : "drinking"
    );

    say(
      kind === "food"
        ? "Munch munch! The kitty is enjoying its food. ♡"
        : "Lap lap lap! Fresh water! 💧"
    );

    await wait(2800);

    cat.classList.remove("eating", "drinking");

    say(
      kind === "food"
        ? "All done! What a happy little kitty. ♡"
        : "The kitty feels refreshed! ♡"
    );

    catBusy = false;

    // Resume wandering
    scheduleWander(900);

  }


  // =====================================
  // FOOD BOWL
  // =====================================

  foodBowl.addEventListener("click", () => {

    useBowl(foodBowl, "food");

  });


  // =====================================
  // WATER BOWL
  // =====================================

  waterBowl.addEventListener("click", () => {

    useBowl(waterBowl, "water");

  });


  // =====================================
  // REFILL FOOD
  // DOUBLE-CLICK THE BOWL
  // =====================================

  foodBowl.addEventListener("dblclick", event => {

    event.preventDefault();
    event.stopPropagation();

    foodAvailable = true;

    foodBowl.classList.remove("empty");

    say("Food refilled! Your kitty can have another snack. ♡");

  });


  // =====================================
  // REFILL WATER
  // DOUBLE-CLICK THE BOWL
  // =====================================

  waterBowl.addEventListener("dblclick", event => {

    event.preventDefault();
    event.stopPropagation();

    waterAvailable = true;

    waterBowl.classList.remove("empty");

    say("Fresh water added! 💧");

  });


  // =====================================
  // PET THE CAT
  // =====================================

  function petCat() {

    if (catBusy) return;

    say("Prrrr... the kitty loves attention! ♡");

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


  // =====================================
  // OPEN LETTER
  // =====================================

  document.getElementById("openLetter")
    .addEventListener("click", () => {

      clearTimeout(wanderTimer);

      roomPage.classList.remove("active");

      letterPage.classList.add("active");

      window.scrollTo(0, 0);

    });


  // =====================================
  // RETURN TO LIVING ROOM
  // =====================================

  document.getElementById("backToRoom")
    .addEventListener("click", () => {

      letterPage.classList.remove("active");

      roomPage.classList.add("active");

      window.scrollTo(0, 0);

      scheduleWander(300);

    });


  // =====================================
  // CLOSE MESSAGE
  // =====================================

  document.getElementById("closeMessage")
    .addEventListener("click", () => {

      say("A cozy little room with a happy kitten. ♡");

    });


  // =====================================
  // START THE LITTLE WORLD
  // =====================================

  say("Welcome! Explore every little corner. ♡");

  scheduleWander(700);

});
