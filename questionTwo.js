const stringInput = "25";
const number = parseInt(stringInput);

console.log(number);

// OPTION 1
const values = [0, "", "hello", null, undefined, NaN];

values.forEach(value => {
  if (value) {
    console.log(value, " is truthy");
  } else {
    console.log(value, " is falsy");
  }
})

// OPTION 2
let valueOne = 0;
if (valueOne) {
  console.log(valueOne + " is truthy");
} else {
  console.log(valueOne + " is falsy");
}

let valueTwo = "";
if (valueTwo) {
  console.log(valueTwo + " is truthy");
} else {
  console.log(valueTwo + " is falsy");
}

let valueThree = "hello";
if (valueThree) {
  console.log(valueThree + " is truthy");
} else {
  console.log(valueThree + " is falsy");
}

let valueFour = null;
if (valueFour) {
  console.log(valueFour + " is truthy");
} else {
  console.log(valueFour + " is falsy");
}

let valueFive = undefined;
if (valueFive) {
  console.log(valueFive + " is truthy");
} else {
  console.log(valueFive + " is falsy");
}

let valueSix = NaN;
if (valueSix) {
  console.log(valueSix + " is truthy");
} else {
  console.log(valueSix + " is falsy");
}