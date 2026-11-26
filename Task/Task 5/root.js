const rootForm = document.getElementById("root-form");
const rootResult = document.getElementById("result");

rootForm.addEventListener("submit", function (event) {
  event.preventDefault();
  const formData = new FormData(rootForm);
  const number = Number(formData.get("number"));
  const degree = Number(formData.get("degree"));
  const isNegative = number < 0;

  if (degree < 1 || degree % 1 !== 0 || (isNegative && degree % 2 === 0)) {
    rootResult.textContent = "Enter a positive whole root; a negative number needs an odd root.";
    return;
  }

  const target = isNegative ? -number : number;
  let low = 0;
  let high = target > 1 ? target : 1;
  let middle = 0;

  for (let iteration = 0; iteration < 100; iteration += 1) {
    middle = (low + high) / 2;
    let power = 1;
    for (let count = 0; count < degree; count += 1) power *= middle;
    if (power > target) high = middle;
    else low = middle;
  }

  const answer = isNegative ? -middle : middle;
  rootResult.textContent = "The " + degree + "th root of " + number + " is approximately " + answer;
});
