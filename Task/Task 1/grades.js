const gradesForm = document.getElementById("grades-form");
const gradesResult = document.getElementById("result");

gradesForm.addEventListener("submit", function (event) {
  event.preventDefault();
  const marks = Array.from(new FormData(gradesForm).values(), Number);
  const total = marks.reduce(function (sum, mark) { return sum + mark; }, 0);
  const percentage = total / 300 * 100;
  let grade;

  if (percentage >= 90) grade = "A";
  else if (percentage >= 80) grade = "B";
  else if (percentage >= 70) grade = "C";
  else if (percentage >= 60) grade = "D";
  else if (percentage >= 40) grade = "E";
  else grade = "F";

  gradesResult.textContent = "Total: " + total + "/300 | Percentage: " + percentage.toFixed(2) + "% | Grade: " + grade;
  gradesResult.className = "grade-" + grade.toLowerCase();
});

