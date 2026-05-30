let number = document.getElementById("num");
let kvadrat = document.getElementById("kvadrat");
let img_area = document.getElementById("img-area");
let ism = document.getElementById("ism");

let time = document.getElementById("time");

let text = document.getElementById("userText")

number.innerHTML = Math.round(Math.random() * 100);

let btn = document.getElementById("btn");
let btn2 = document.getElementById("btn2");
let btn3 = document.getElementById("btn3");
let btn4 = document.getElementById("btn4");

btn.addEventListener("click", function () {
    let userText = prompt("Text kiriting");
    text.innerHTML = userText;
})
let a = 360;

btn2.addEventListener("click", function (a) {
    kvadrat.classList.toggle("aylan")
})

let img = document.createElement("img");
btn3.addEventListener("click", function (a) {
    img.src = `https://picsum.photos/${Math.round(Math.random() * 100)}/${Math.round(Math.random() * 100)}`;
    img_area.appendChild(img)

})



// random ism
let ismlar = ["Alijon", "Omonjon", "Ozodbek", "Sardor", "Bekzod", "Zohirjon", "Muhammadali", "Laziz", "Sunnatilla", "Komiljon"]
btn4.addEventListener("click", function () {
    ism.innerHTML = ismlar[Math.round(Math.random() * 9)]
})


/// time 

let hour = document.getElementById("hour")
let minut = document.getElementById("minut")
let second = document.getElementById("second")


setInterval(function () {

    let realTime = new Date();

    hour.innerHTML = realTime.getHours();
    minut.innerHTML = realTime.getMinutes();
    second.innerHTML = realTime.getSeconds();
}, 1000)



/// counter


let count = document.getElementById("count");
let son = 0;
count.innerHTML=son;
function counter(e) {
    son += e;

    count.innerHTML = son;  
}

// change color

let colors = document.getElementById("colors");
let colorsArr = colors.children;
console.log(colorsArr)
let square = document.getElementById("square")
console.log(typeof colorsArr[0].id);

// colorsArr[0].addEventListener("click", function(){
//     console.log("red");
//     square.style.backgroundColor="red";
// })

for(let i=0; i<colorsArr.length; i++){
     colorsArr[i].addEventListener('click', function(){
        // console.log(colorsArr[i])
        square.style.backgroundColor=colorsArr[i].id
    })
}

 