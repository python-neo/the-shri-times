// Swap each myna picture for the live SVG so its eyes can follow the pointer.
const holders = [...document.querySelectorAll("[data-myna]")];
if (holders.length) {
  fetch("img/myna.svg")
    .then((r) => (r.ok ? r.text() : Promise.reject(r.status)))
    .then((svg) => {
      for (const h of holders) h.innerHTML = svg;
      addEventListener("pointermove", (e) => {
        for (const h of holders) {
          const box = h.getBoundingClientRect();
          const dx = e.clientX - (box.left + box.width / 2);
          const dy = e.clientY - (box.top + box.height * 0.32);
          const far = Math.hypot(dx, dy) || 1;
          const reach = Math.min(12, far / 12);
          h.querySelector(".pupils").style.transform = `translate(${(dx / far) * reach}px, ${(dy / far) * reach}px)`;
        }
      });
    })
    .catch(() => {}); // the plain picture stays
}

// Home: tap the myna for a story idea.
const talker = document.querySelector(".talker");
if (talker) {
  const ideas = [
    "Write about your favourite movie and why you loved it.",
    "Write about your favourite hobby and why you love it.",
    "Write an alternate ending to a popular fairytale.",
    "Interview the bus didis and bhaiyas.",
    "Write about the best trip you've been on and what made you love it.",
    "Explain the story behind a famous song or folktale.",
    "Write about a childhood memory you will forever treasure.",
    "Describe an exciting experience at school.",
    "Explore a fascinating scientific discovery in space, technology, or psychology.",
    "Answer a weird question you've always wanted to ask.",
    "Share a theory about your favourite fandom.",
    "Write about a famous person you look up to and why.",
    "Share your take on school life, trends, or a debate.",
    "Create your own riddle, crossword, quiz, brain teaser, trivia, game, or interactive idea.",
    "Write about an achievement you're proud of and how you worked towards it.",
  ].sort(() => Math.random() - 0.5);
  const bubble = document.querySelector(".bubble");
  const text = document.querySelector("#idea");
  let i = 0;
  talker.addEventListener("click", () => {
    text.textContent = ideas[i++ % ideas.length];
    for (const [el, name] of [[bubble, "pop"], [talker, "hop"]]) {
      el.classList.remove(name);
      void el.offsetWidth; // restart the animation
      el.classList.add(name);
    }
  });
}

// About: follow a story from rough draft to finished copy.
const steps = [...document.querySelectorAll(".step")];
if (steps.length) {
  const sheets = [...document.querySelectorAll(".sheet")];
  const show = (n) => {
    steps.forEach((s, i) => s.setAttribute("aria-pressed", i === n));
    sheets.forEach((s, i) => {
      s.classList.toggle("done", i < n);
      s.classList.toggle("next", i > n);
    });
  };
  steps.forEach((s, i) => s.addEventListener("click", () => show(i)));
}

// Contact: pick who you need and their classroom door opens.
const corridor = document.querySelector(".corridor");
if (corridor) {
  const doors = [...corridor.querySelectorAll(".door")];
  const chips = [...corridor.querySelectorAll(".chips button")];
  const found = corridor.querySelector(".found");
  let timers = [];
  const pick = (chip) => {
    timers.forEach(clearTimeout);
    timers = [];
    chips.forEach((c) => c.setAttribute("aria-pressed", c === chip));
    const shown = doors.filter((d) => d.dataset.for === chip.dataset.pick);
    doors.forEach((d) => {
      d.classList.remove("open");
      d.hidden = !shown.includes(d);
    });
    shown.forEach((d, i) => timers.push(setTimeout(() => d.classList.add("open"), 250 + i * 250)));
    found.textContent = shown.map((d) => `${d.querySelector("h3").textContent}: ${d.querySelector(".plate").textContent}.`).join(" ");
  };
  corridor.querySelector(".chips").hidden = false;
  chips.forEach((c) => c.addEventListener("click", () => pick(c)));
  pick(chips[0]);
}
