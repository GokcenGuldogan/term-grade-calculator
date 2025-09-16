const vize = Math.floor(Math.random() * 101);
const final = Math.floor(Math.random() * 101);
const donemNotu = 0.3 * vize + 0.7 * final;
let harfNotu;
if (donemNotu >= 90) {
  harfNotu = 'A';
} else if (donemNotu >= 80 && donemNotu < 90) {
  harfNotu = 'B';
} else if (donemNotu >= 70 && donemNotu < 80) {
  harfNotu = 'C';
} else if (donemNotu >= 60 && donemNotu < 70) {
  harfNotu = 'D';
} else if (donemNotu >= 50 && donemNotu < 60) {
  harfNotu = 'E';
} else {
  harfNotu = 'F';
}
console.log("Average:", donemNotu);
console.log("Letter grade:", harfNotu);
