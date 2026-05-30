let count =  document.getElementById("count");

let num = 0;


function hisobla(k){
    console.log(k);
    num =  num+k;
    count.innerHTML = num;
}

let colorPanel = document.getElementById("colorPanel")
let kvadrat = document.getElementById("square");
console.log(colorPanel.children[0].id);
console.log(colorPanel.children)// ranglar massivi
let ranglarArr = colorPanel.children;

for(let i=0; i<ranglarArr.length; i++){
   
ranglarArr[i].addEventListener("click", function(){
    kvadrat.style.backgroundColor = ranglarArr[i].id;
})

}





