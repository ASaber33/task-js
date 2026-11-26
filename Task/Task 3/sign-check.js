const signForm = document.getElementById("number-form");
const signResult = document.getElementById("result");

signForm.addEventListener("submit", function (event) {
  event.preventDefault();
  const number = Number(new FormData(signForm).get("number"));
  let description;

  if (number > 0) description = "positive";
  else if (number < 0) description = "negative";
  else description = "zero";

  signResult.textContent = number + " is " + description + ".";
});
