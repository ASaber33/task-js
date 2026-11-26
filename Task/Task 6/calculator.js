const calculatorForm = document.getElementById("calculator-form");
const calculatorResult = document.getElementById("result");

function calculate(first, second, operation) {
  if ((operation === "/" || operation === "%") && second === 0) {
    return "Cannot divide by zero.";
  }

  if (operation === "+") return first + second;
  if (operation === "-") return first - second;
  if (operation === "*") return first * second;
  if (operation === "/") return first / second;
  if (operation === "%") return first % second;
  return "Choose a valid operation.";
}

calculatorForm.addEventListener("submit", function (event) {
  event.preventDefault();
  const formData = new FormData(calculatorForm);
  const first = Number(formData.get("first"));
  const second = Number(formData.get("second"));
  const operation = formData.get("operation");
  calculatorResult.textContent = "Result: " + calculate(first, second, operation);
});
