function showSection(id){
    document.getElementById("signup").style.display = "none";
    document.getElementById("login").style.display = "none";
    document.getElementById("dashboard").style.display = "none";
    document.getElementById("quiz").style.display = "none";

    document.getElementById(id).style.display = "block";
}

function signup(){
    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;

    if(!name || !email || !password){
        Swal.fire("Error","Fill all fields","error");
        return;
    }

    localStorage.setItem("user", JSON.stringify({name,email,password}));

    Swal.fire("Success","Account Created","success");
    showSection("login");
}

// -------- LOGIN --------
function login(){
    let email = document.getElementById("loginEmail").value;
    let password = document.getElementById("loginPassword").value;

    let user = JSON.parse(localStorage.getItem("user"));

    if(user && user.email === email && user.password === password){
        document.getElementById("username").innerText = user.name;
        Swal.fire("Success","Login Successful","success");
        showSection("dashboard");
    } else {
        Swal.fire("Error","Invalid Credentials","error");
    }
}

function logout(){
    showSection("login");
}

let questions = [
    {q:"HTML stands for?", a:"Hyper Text Markup Language", b:"Home Tool", c:"Hyperlinks", correct:"Hyper Text Markup Language"},
    {q:"<h1> is?", a:"Small heading", b:"Largest heading", c:"Paragraph", correct:"Largest heading"},
    {q:"<br> is used for?", a:"Line break", b:"Bold", c:"Link", correct:"Line break"},
    {q:"CSS stands for?", a:"Cascading Style Sheets", b:"Color Style", c:"Computer Style", correct:"Cascading Style Sheets"},
    {q:"JS stands for?", a:"JavaScript", b:"JavaStyle", c:"JustScript", correct:"JavaScript"}
];

let index = 0;
let score = 0;

function startQuiz(){
    index = 0;
    score = 0;
    showSection("quiz");
    loadQuestion();
}

function loadQuestion(){
    let q = questions[index];

    document.getElementById("question").innerText = q.q;
    document.getElementById("opt1").innerText = q.a;
    document.getElementById("opt2").innerText = q.b;
    document.getElementById("opt3").innerText = q.c;

    document.getElementById("nextBtn").disabled = true;
}

function enableBtn(){
    document.getElementById("nextBtn").disabled = false;
}

function nextQuestion(){
    let options = document.getElementsByName("ans");
    let selectedAnswer = null;

    for(let i = 0; i < options.length; i++){
        if(options[i].checked){
            selectedAnswer = ["a","b","c"][options[i].value - 1];
            options[i].checked = false;
        }
    }

    if(selectedAnswer){
        if(questions[index][selectedAnswer] === questions[index].correct){
            score++;
        }
    }

    index++;

    if(index >= questions.length){
        Swal.fire("Result 🎉",`Score: ${score}/${questions.length}`,"success");
        showSection("dashboard");
        return;
    }

    loadQuestion();
}