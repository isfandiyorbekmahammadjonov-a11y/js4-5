// 1. ['inactive', 'inactive', 'active', 'inactive'] -> Kamida bitta 'active' bor-yo‘qligini tekshiring.
let active = ["inactive", "inactive", "active", "inactive"];
function arr(a) {
  return a.some((item) => item === "active");
}
console.log(arr(active));
//2. [2, 5, 10, -3, 8] -> Barcha sonlar musbat (>0) ekanligini tekshiring.
let num = [2, 5, 10, -3, 8];
function number(num) {
  return num.every((item) => item > 0);
}
console.log(number(num));
// 3. ['user@gmail.com', 'test@yahoo.com', 'admin@company.com'] -> '@company.com' bilan
// tugaydigan emailni toping
let emails = ["user@gmail.com", "test@yahoo.com", "admin@company.com"];
function find(email) {
  return email.find((item) => item.endsWith("@company.com"));
}
console.log(find(emails));
//4. [1, [5, 10], [20, [50]], 3] -> flat qilib eng katta sonni toping.
let son = [1, [5, 10], [20, [50]], 3];
function flat(a) {
  return Math.max(...a.flat(Infinity));
}
console.log(flat(son));
//5. ['hello', 'worlds', 'javascript'] -> Barcha stringlar uzunligi 5 dan katta ekanligini tekshiring.
let uzun = ["hello", "worlds", "javascript"];
function length(a) {
  return a.every((item) => item.length > 5);
}
console.log(length(uzun));
//6. [120, 450, 30, 999, 200] -> Narxi 50 dan kichik product bor-yo‘qligini tekshiring.
let product = [120, 450, 30, 999, 200];
function kichik(a) {
  return a.some((item) => item < 50);
}
console.log(kichik(product));
//7. [5, 10, -2, 8, -1] -> Birinchi manfiy sonni toping.
let manfiy = [5, 10, -2, 8, -1];
function birinchi(a) {
  return a.find((item) => item < 0);
}
console.log(birinchi(manfiy));
//8. [2, [4, 6], [8, [10, 3]]] -> flat qilib toq son bor-yo‘qligini tekshiring.
let toq = [2, [4, 6], [8, [10, 3]]];
let flatt = function (a) {
  return a.flat(Infinity).some((item) => item % 2 === 1);
};
console.log(flatt(toq));
//9. [2, 4, 6, 8, 10] -> Barcha sonlar juft ekanligini tekshiring.
let juft = [2, 4, 6, 8, 10];
let barcha = function (a) {
  return a.every((item) => item % 2 === 0);
};
console.log(barcha(juft));
//10. [10, 50, 99, 120, 30] -> 100 dan katta birinchi sonni toping.
function sonlar(num) {
  return num.find((item) => item > 100);
}
console.log(sonlar([10, 50, 99, 120, 30]));
//Bonus: [1, [2, 3], [4, [5, 6, [7]]]] -> flat qilib barcha sonlar 0 dan katta ekanligini tekshiring va 5 dan
//katta birinchi sonni toping.
let nums = (son) => {
  let flat = son.flat(Infinity);
  console.log(flat.every((item) => item > 0));
  return flat.find((item) => item > 5);
};
console.log(nums([1, [2, 3], [4, [5, 6, [7]]]]));
