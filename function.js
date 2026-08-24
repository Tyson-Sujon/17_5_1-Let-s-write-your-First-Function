function prnt(params) {
  console.log("create my first function in JS");
}
prnt();

/**
 * now make a calculator
 * using function
 */

// addition
function addCalculator(num1, num2) {
  let add = num1 + num2;
  return add;
}
const result = addCalculator(10, 10);

console.log("addition is -" + " " + result);

// subtraction
function subCalculator(num1, num2) {
  const sub = num1 - num2;
  return sub;
}
const subresult = subCalculator(50, 20);
console.log("subtraction is -" + " " + subresult);

//divition

function divCalculator(num1, num2) {
  const div = num1 / num2;
  return div;
}

const divResult = divCalculator(100, 2);
console.log("division is - " + divResult);

//multiplication

function multiCalculator(num1, num2) {
  const mul = num1 * num2;
  return mul;
}

const mulResult = multiCalculator(10, 30);
console.log("multiplication is - " + mulResult);
