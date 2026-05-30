let email = document.getElementById("pochta");
let password = document.getElementById("parol");
let btn = document.getElementById("btn");

let user = {
    id: 0,
    email: "alijon@gmail.com",
    password: "qwerty"
}

let dataBaza = [
    {
        id: 0,
        username: "Muyassar",
        email: "muyassar@gmail.com",
        password: "123abs"
    },
    {
        id: 1,
        username: "Javohir",
        email: "javohir@gmail.com",
        password: "abs1234"
    },
    {
        id: 2,
        username: "Umarbek",
        email: "umarbek@gmail.com",
        password: "umar123"
    }
]


// vazifa: user kiritgan ma'lumot bazada bor yoki yo'q
// savol user necha xil ma'lumot kiritadi: 2 xil :email and password
// savol bazada necha xil ma'lumot bor: 4 xil

console.log(email)
console.log(password)
btn.addEventListener("click", function (e) {
    let bool ;
    for (let i = 0; i < dataBaza.length; i++) {
        console.log(dataBaza[i].email);
        if ((email.value == dataBaza[i].email)&&(password.value==dataBaza[i].password)) {
          
            bool = true
        } else {
            bool= false
        }
        
    }

    if(bool){
        console.log("bazada bor");
        window.location.href="./page.html"
    }else{
        console.log("bazada yo'q")
    }


    e.preventDefault()
})


// oson yo'ldan o'tish

// umarbek@gmail.com


