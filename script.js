/* =====================================
   QUESTIONS DATA
===================================== */

const questionsData = {

/* =====================================
   HTML QUESTIONS
===================================== */

html: [

{
title: "HTML Formatting Tags",

explanation:
"Demonstrate different text formatting tags in HTML.",

code:
`<!DOCTYPE html>
<html>

<body>

<h2>Formatting Tags</h2>

<b>Bold Text</b>
<br><br>

<i>Italic Text</i>
<br><br>

<u>Underline Text</u>
<br><br>

<mark>Highlighted Text</mark>

</body>

</html>`,

outputType: "html"
},

{
title: "Star Pattern",

explanation:
"Display star pattern using HTML line breaks.",

code:
`<!DOCTYPE html>
<html>

<body>

<h2>Star Pattern</h2>

*
<br>

* * *
<br>

* * * * *
<br>

* * * * * * *

</body>

</html>`,

outputType: "html"
},

{
title: "HTML Table",

explanation:
"Create a table using HTML table tags.",

code:
`<!DOCTYPE html>
<html>

<body>

<h2>Student Table</h2>

<table border="1" cellpadding="10">

<tr>
<th>Name</th>
<th>Course</th>
</tr>

<tr>
<td>Yash</td>
<td>B.Tech</td>
</tr>

<tr>
<td>Rahul</td>
<td>BCA</td>
</tr>

</table>

</body>

</html>`,

outputType: "html"
},

{
title: "Image Hyperlink",

explanation:
"Create clickable image using hyperlinks.",

code:
`<!DOCTYPE html>
<html>

<body>

<h2>Clickable Image</h2>

<a href="https://google.com">

<img
src="https://via.placeholder.com/200"
width="200">

</a>

</body>

</html>`,

outputType: "html"
},

{
title: "HTML5 Semantic Tags",

explanation:
"Demonstrate HTML5 semantic tags.",

code:
`<!DOCTYPE html>
<html>

<body>

<header>
<h1>My Website</h1>
</header>

<nav>
Home | About | Contact
</nav>

<article>
<h2>Article Section</h2>

<p>
This is article content.
</p>
</article>

<footer>
Copyright 2026
</footer>

</body>

</html>`,

outputType: "html"
}

],

/* =====================================
   CSS QUESTIONS
===================================== */

css: [

{
title: "Hyperlink Styling",

explanation:
"Style hyperlinks using CSS pseudo classes.",

code:
`<!DOCTYPE html>
<html>

<head>

<style>

a:link{
color:pink;
text-decoration:none;
}

a:visited{
color:green;
}

a:hover{
color:red;
}

</style>

</head>

<body>

<a href="#">
Visit Link
</a>

</body>

</html>`,

outputType: "html"
},

{
title: "Box Shadow",

explanation:
"Create shadow effects using CSS3.",

code:
`<!DOCTYPE html>
<html>

<head>

<style>

.box{

width:300px;
padding:30px;

background:#38bdf8;
color:white;

box-shadow:0 10px 20px rgba(0,0,0,0.3);

}

</style>

</head>

<body>

<div class="box">

<h2>Shadow Box</h2>

</div>

</body>

</html>`,

outputType: "html"
},

{
title: "Rounded Corners",

explanation:
"Create rounded corners using border-radius.",

code:
`<!DOCTYPE html>
<html>

<head>

<style>

.card{

width:300px;
padding:30px;

background:#0ea5e9;
color:white;

border-radius:25px;

}

</style>

</head>

<body>

<div class="card">

<h2>Rounded Card</h2>

</div>

</body>

</html>`,

outputType: "html"
},

{
title: "Newspaper Layout",

explanation:
"Create multiple column newspaper layout.",

code:
`<!DOCTYPE html>
<html>

<head>

<style>

.content{

column-count:3;
column-gap:30px;

}

</style>

</head>

<body>

<div class="content">

Lorem ipsum dolor sit amet consectetur
adipisicing elit. Voluptatibus,
expedita.

</div>

</body>

</html>`,

outputType: "html"
},

{
title: "Transition Effect",

explanation:
"Create smooth transition effect using CSS.",

code:
`<!DOCTYPE html>
<html>

<head>

<style>

.box{

width:200px;
height:200px;

background:red;

transition:0.5s;

}

.box:hover{

background:blue;

transform:scale(1.1);

}

</style>

</head>

<body>

<div class="box"></div>

</body>

</html>`,

outputType: "html"
}

],

/* =====================================
   JAVASCRIPT QUESTIONS
===================================== */

javascript: [

{
title: "Credit Card Validation",

explanation:
"Validate credit card number using JavaScript.",

code:
`<!DOCTYPE html>
<html>

<body>

<h2>Credit Card Validation</h2>

<input type="text" id="card">

<button onclick="validateCard()">
Validate
</button>

<p id="result"></p>

<script>

function validateCard(){

let number =
document.getElementById("card").value;

let pattern =
/^[0-9]{16}$/;

if(pattern.test(number)){

document.getElementById("result")
.innerHTML = "Valid Card";

}

else{

document.getElementById("result")
.innerHTML = "Invalid Card";

}

}

</script>

</body>

</html>`,

outputType: "html"
},

{
title: "Form Validation",

explanation:
"Validate email field using JavaScript.",

code:
`<!DOCTYPE html>
<html>

<body>

<input type="email" id="email">

<button onclick="validate()">
Check
</button>

<p id="msg"></p>

<script>

function validate(){

let email =
document.getElementById("email").value;

if(email.includes("@")){

document.getElementById("msg")
.innerHTML = "Valid Email";

}

else{

document.getElementById("msg")
.innerHTML = "Invalid Email";

}

}

</script>

</body>

</html>`,

outputType: "html"
},

{
title: "Country Capital Match",

explanation:
"Check country and capital matching.",

code:
`<!DOCTYPE html>
<html>

<body>

<button onclick="checkAnswer()">
Check
</button>

<p id="result"></p>

<script>

function checkAnswer(){

let country = "India";
let capital = "Delhi";

if(country === "India" &&
capital === "Delhi"){

document.getElementById("result")
.innerHTML = "Correct Answer";

}

}

</script>

</body>

</html>`,

outputType: "html"
},

{
title: "Simple Calculator",

explanation:
"Perform addition using JavaScript.",

code:
`<!DOCTYPE html>
<html>

<body>

<button onclick="calculate()">
Calculate
</button>

<p id="answer"></p>

<script>

function calculate(){

let a = 10;
let b = 20;

let sum = a + b;

document.getElementById("answer")
.innerHTML = "Sum = " + sum;

}

</script>

</body>

</html>`,

outputType: "html"
},

{
title: "Running Clock",

explanation:
"Create live running clock.",

code:
`<!DOCTYPE html>
<html>

<body>

<h2 id="clock"></h2>

<script>

setInterval(showTime,1000);

function showTime(){

let date = new Date();

document.getElementById("clock")
.innerHTML =
date.toLocaleTimeString();

}

</script>

</body>

</html>`,

outputType: "html"
}

],

/* =====================================
   PHP QUESTIONS
===================================== */

php: [

{
title: "PHP Session",

explanation:
"Create and maintain PHP session.",

code:
`<?php

session_start();

$_SESSION["user"] = "Yash";

echo "Session Created";

?>`,

outputType: "text",

output:
"Session Created"
},

{
title: "Cookies",

explanation:
"Write and retrieve cookies.",

code:
`<?php

setcookie(
"user",
"Yash",
time()+3600
);

echo "Cookie Stored";

?>`,

outputType: "text",

output:
"Cookie Stored"
},

{
title: "Page View Counter",

explanation:
"Count page views using session.",

code:
`<?php

session_start();

if(!isset($_SESSION['count'])){

$_SESSION['count'] = 1;

}

else{

$_SESSION['count']++;

}

echo $_SESSION['count'];

?>`,

outputType: "text",

output:
"1"
},

{
title: "Last Visit Cookie",

explanation:
"Store last visit date and time.",

code:
`<?php

setcookie(
"lastvisit",
date("Y-m-d H:i:s"),
time()+3600
);

echo "Cookie Saved";

?>`,

outputType: "text",

output:
"Cookie Saved"
},

{
title: "Login Form",

explanation:
"Simple PHP login validation.",

code:
`<?php

$user = "admin";
$pass = "1234";

echo "Login Successful";

?>`,

outputType: "text",

output:
"Login Successful"
}

],

/* =====================================
   REACT QUESTIONS
===================================== */

react: [

{
title: "Functional Component",

explanation:
"Create React functional component using props.",

code:
`function Welcome(props){

return(

<h1>
Hello {props.name}
</h1>

);

}

ReactDOM.render(

<Welcome name="Yash" />,

document.getElementById("root")

);`,

outputType: "text",

output:
"Hello Yash"
},

{
title: "Class Counter",

explanation:
"Counter using React class component.",

code:
`class Counter extends React.Component{

state = {
count:0
};

render(){

return(

<div>

<h1>{this.state.count}</h1>

</div>

);

}

}`,

outputType: "text",

output:
"0"
},

{
title: "Counter with Reset",

explanation:
"Counter with increase and reset buttons.",

code:
`const[count,setCount] =
useState(0);`,

outputType: "text",

output:
"Counter Reset"
},

{
title: "Running Clock",

explanation:
"Display live running clock in React.",

code:
`function Clock(){

return(

<h1>
{new Date().toLocaleTimeString()}
</h1>

);

}`,

outputType: "text",

output:
"10:30:22 PM"
},

{
title: "Form State",

explanation:
"Update state using form input.",

code:
`const[name,setName] =
useState("");`,

outputType: "text",

output:
"State Updated"
}

]

};

/* =====================================
   SELECT ELEMENTS
===================================== */

const categoryCards =
document.querySelectorAll(".category-card");

const homePage =
document.getElementById("homePage");

const questionSection =
document.getElementById("questionSection");

const detailSection =
document.getElementById("detailSection");

const questionList =
document.getElementById("questionList");

const sectionTitle =
document.getElementById("sectionTitle");

const backBtn =
document.getElementById("backBtn");

const detailBackBtn =
document.getElementById("detailBackBtn");

const detailTitle =
document.getElementById("detailTitle");

const detailExplanation =
document.getElementById("detailExplanation");

const detailCode =
document.getElementById("detailCode");

const outputContainer =
document.getElementById("outputContainer");

const copyBtn =
document.getElementById("copyBtn");

/* =====================================
   CATEGORY CLICK
===================================== */

categoryCards.forEach(card => {

card.addEventListener("click", () => {

const category =
card.dataset.category;

openCategory(category);

});

});

/* =====================================
   OPEN CATEGORY
===================================== */

function openCategory(category){

homePage.classList.add("hidden");

detailSection.classList.add("hidden");

questionSection.classList.remove("hidden");

sectionTitle.textContent =
category.toUpperCase() + " Questions";

questionList.innerHTML = "";

questionsData[category].forEach((question,index)=>{

const div =
document.createElement("div");

div.classList.add("question-card");

div.innerHTML = `

<h3>
${index + 1}. ${question.title}
</h3>

<p>
${question.explanation}
</p>

`;

div.addEventListener("click",()=>{

openDetail(question);

});

questionList.appendChild(div);

});

}

/* =====================================
   OPEN DETAIL
===================================== */

function openDetail(question){

questionSection.classList.add("hidden");

detailSection.classList.remove("hidden");

detailTitle.textContent =
question.title;

detailExplanation.textContent =
question.explanation;

detailCode.textContent =
question.code;

/* =====================================
   LIVE OUTPUT
===================================== */

if(question.outputType === "html"){

outputContainer.innerHTML = `

<iframe
style="
width:100%;
height:300px;
border:none;
border-radius:10px;
background:white;
"
srcdoc='${question.code.replace(/'/g,"&apos;")}'>
</iframe>

`;

}

else{

outputContainer.innerHTML = `

<div style="padding:20px;">

${question.output}

</div>

`;

}

}

/* =====================================
   BACK BUTTONS
===================================== */

backBtn.addEventListener("click",()=>{

questionSection.classList.add("hidden");

homePage.classList.remove("hidden");

});

detailBackBtn.addEventListener("click",()=>{

detailSection.classList.add("hidden");

questionSection.classList.remove("hidden");

});

/* =====================================
   COPY CODE
===================================== */

copyBtn.addEventListener("click",()=>{

navigator.clipboard.writeText(
detailCode.textContent
);

copyBtn.innerText = "Copied!";

setTimeout(()=>{

copyBtn.innerText = "Copy Code";

},2000);

});