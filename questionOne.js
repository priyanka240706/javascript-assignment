let grade = 100;
let result = "";

switch (true) {
  case (grade <= 100 && grade >= 90):
    result = "A";
    break;
  case (grade <= 89 && grade >= 80):
    result = "B";
    break;
  case (grade <= 79 && grade >= 70):
    result = "C";
    break;
  case (grade <= 69 && grade >= 60):
    result = "D";
    break;
  case (grade < 60):
    result = "F";
    break;
  default:
    result = "Please enter a valid grade value";
}

let gradeOutcome = (grade >= 60) ? "Passed" : "Failed";

console.log("Grade: " + result);
console.log("Result: " + gradeOutcome);