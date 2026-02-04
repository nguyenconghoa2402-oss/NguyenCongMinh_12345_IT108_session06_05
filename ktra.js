
let names = "Quý, Nam, Lan, Hùng, Nam";

let students = names.split(", ");
console.log("Mảng students:", students);

students.reverse();
console.log("Mảng sau khi đảo:", students);

if (students.includes("Lan")) {
  console.log("Tên Lan tồn tại trong mảng");
} else {
  console.log("Tên Lan không tồn tại trong mảng");
}

let indexNam = students.indexOf("Nam");
console.log("Vị trí đầu tiên của Nam:", indexNam)

let prices = [100, 200, 300, 400];

console.log("Duyệt bằng for...of:");
for (let price of prices) {
  console.log(price);
}
