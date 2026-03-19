const radius = [1, 2, 3, 4];

function calculateArea(radius) {
  const output = [];
  for (let i = 0; i < radius.length; i++) {
    output.push(Math.PI * radius[i] * radius[i]);
  }
  return output;
}
console.log(calculateArea(radius));

const area = function (radius) {
  return Math.PI * radius * radius;
};
function calculate(radius, logic) {
  const output = [];
  for (let i = 0; i < radius.length; i++) {
    output.push(logic(radius[i]));
  }
  return output;
}
console.log(calculate(radius, area));
console.log(radius.map(area));

//Map
const arr = [1, 2, 3, 4, 5];
console.log(
  arr.map((arr) => {
    return arr * 2;
  }),
);

//Filter
console.log(
  arr.filter((arr) => {
    return (arr = arr % 2 == 0);
  }),
);

//reduce
function calculateSum(arr) {
  sum = 0;
  for (let i = 0; i < arr.length; i++) {
    sum = sum + arr[i];
  }
  return sum;
}
console.log(calculateSum(arr));

console.log(
  arr.reduce((acc, cur) => {
    return acc + cur;
  }),
);
