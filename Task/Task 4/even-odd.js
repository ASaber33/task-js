const parityForm = document.getElementById("number-form");
const parityResult = document.getElementById("result");

parityForm.addEventListener("submit", function (event) {
  event.preventDefault();
  const number = Number(new FormData(parityForm).get("number"));
  const parity = number % 2 === 0 ? "even" : "odd";
  parityResult.textContent = number + " is " + parity + ".";
});
