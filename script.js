let a = ["non", "asal", "banan", "olma", "aziza", "gul", "mashina"];
let b = [];
let c = [];
a.forEach((item) => {
  if (item.includes("n")) {
    b.push(item);
  } else {
    c.push(item);
  }
});
console.log(b, "n harfi ishtirok qilgan");
console.log(c, "n arfh ishtirok etmagan sozlar");
