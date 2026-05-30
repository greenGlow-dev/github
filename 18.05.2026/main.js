// // objectlarni bo'laklash

// let person1 = {
//     id:143,
//     username:"alijon",
//     email:"alijon123@gmail.com",
//     phone_number:998879676,
//     school:67
// }

// let x = ['id','username','email','phone_number'];
//  let y =[143,"alijon","alijon123@gmail.com",89708908790]



//  // Object kalitlarini massiv qilish:
// //  Object.keys()
// // Object qiymatlarini massiv qilish:
// // Object.values()

// let keys = Object.keys(person1)
// console.log(keys)
// let values = Object.values(person1)
// console.log(values)
// // obj.username = "islom";

// // let anotherObj = obj;

// // anotherObj.username = "ozodbek";
// // console.log(obj);//
// // console.log(anotherObj);//

// // let x =10;
// // let y = x;// 10
// // y = 20;
// // console.log(x)// 10
// // console.log(y)// 20


// // // ma'lumot turlari : oddi va murakkab
// // // oddiy: number, string , boolean , null , undefined, Symbol , bigInt;
// // // murakkab: object , array, function

// // // ma'lumot ko'chishi:




// // // object dasturlash jihatidan : 2 qismdan iborat
// // // 1-qism: keys -kalit so'zlar;
// // // 2-qism : values ; qiymatlar;

// // // object bu aniq bir narsaning xususiyatlari jamlammasi,
// // // objectlar birlashmasi ma'lumotlar bazasini hosil qiladi

// // // objectlardan nusxa olish usuli:
// // // spread operaori (...)
// // let obj2 = {...obj};

// // obj2.username="sardor"

// // console.log(obj2)


// // let data = [
// //      {
// //     id:143,
// //     username:"alijon",
// //     email:"alijon123@gmail.com",
// //     phone_number:998879676,
// // },
// //  {
// //     id:141,
// //     username:"valijon",
// //     email:"valijon123@gmail.com",
// //     phone_number:9989879676,
// // },
// //  {
// //     id:140,
// //     username:"alijon1",
// //     email:"alijon1123@gmail.com",
// //     phone_number:9988796176,
// // }
// // ]

// // // console.log(data[1].id)

// // object qiymatlarini alohida massiv qiling
// const user = {
//   id: 101,
//   name: "Ali",
//   role: "admin"
// };
// // mevalar sonining ying'indisi toping
// const cart = {
//   apple: 15000,
//   banana: 22000,
//   orange: 18000
// };
// // qiymatlarni ajratib olib ularni barchasini katta bosh xarflarga o'tkazing
// const settings = {
//   theme: "dark",
//   language: "uz",
//   notifications: "true"
// };



// let setArr = Object.values(settings)
// let newarr =[]
// for(let i=0; i<setArr.length ; i++){
//     // console.log(setArr[i].toLocaleUpperCase())
//     newarr.push(setArr[i].toUpperCase())
// }

// console.log(newarr)


// Objectlar

// obyekt - xususiyatga ega bo'lgan narsa
// arr da : [];
// obj da : {};
let mashina = {
    carname:"onix",
    weight:"1100kg",
    color:"black",
    price:"16000$"
}
// obj ikki qismdan iborat
// key - kalit so'z
// value - qiymat
// obj murojaat . orqali bo'ladi
console.log(mashina.price);
// obj da qiymatni almashtirish
mashina.price="15500$";

console.log(mashina);

// obj ga murojaatning ikkinchi usuli:

console.log(mashina["color"])

// 5 ta obj tuzish
// 4 ta kalit so'z

// console.log


// Object ma'lumotlarini html ga yo'naltirish

let user = {
    id:0,
    username:"Zohirjon",
    age:14,
    school:60
}

let ul = document.getElementById("ul");

let li1 = document.createElement("li");
li1.innerHTML=`id:${user.id}`;
ul.appendChild(li1)
let li2 = document.createElement("li");
li2.innerHTML=`username:${user.username}`
ul.appendChild(li2)
let li3 = document.createElement("li");
li3.innerHTML=`age:${user.age}`;
ul.appendChild(li3)
let li4 = document.createElement("li");
li4.innerHTML=`school:${user.school}`;
ul.appendChild(li4)