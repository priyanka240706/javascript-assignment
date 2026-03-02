const arrOne = [0, 1, 2, 3, 4];
const arrTwo = [5, 6, 7, 8, 9];

const newArr = [...arrOne, ...arrTwo];
console.log(newArr);

for (let i = 0; i < 6; i++) {
  let output = "";
  for (let j = 0; j < 5 - i; j++) {
    output += "   ";
  }
  for (let k = 1; k < i + 1; k++) {
    output += "*   ";
  }
  console.log(output);
}

let num = 10;

while (num >= 1) {
  console.log(num);
  num--;
}