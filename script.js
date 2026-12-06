// DEV.140 · Week 8 · Lecture 15 · START. Type every line with the class. No copy and paste.
// After each step: save, refresh the page.

// Slide 8: grab it, change it
const message = document.querySelector(".message");
message.textContent = "JavaScript changed this sentence!";
message.classList.add("highlight");

// Slide 11: a click counter
let count = 0;
const countDisplay = document.querySelector("#count");
const addButton = document.querySelector("#add");
const resetButton = document.querySelector("#reset");

addButton.addEventListener("click", function () {
  count = count + 1;
  countDisplay.textContent = count;
});

resetButton.addEventListener("click", function () {
  count = 0;
  countDisplay.textContent = count;
});
