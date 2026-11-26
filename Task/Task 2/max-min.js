const numbersForm = document.getElementById("numbers-form");
const numbersResult = document.getElementById("result");

numbersForm.addEventListener("submit", function (event) {
  event.preventDefault();
  const values = Array.from(new FormData(numbersForm).values(), Number);
  let maximum = values[0];
  let minimum = values[0];

  for (let index = 1; index < values.length; index += 1) {
    if (values[index] > maximum) maximum = values[index];
    if (values[index] < minimum) minimum = values[index];
  }

  numbersResult.textContent = "Maximum: " + maximum + " | Minimum: " + minimum;
});
