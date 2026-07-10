// =======================================
// 3D E-Time Table Dashboard
// Part 3 - script.js
// =======================================

const clock = document.getElementById("clock");
const dateBox = document.getElementById("date");
const todayClass = document.getElementById("todayClass");
const countdown = document.getElementById("countdown");
const notification = document.getElementById("notification");
const alarm = document.getElementById("alarm");
const search = document.getElementById("search");

let played = false;

// ======================
// Timetable
// ======================

const timetable = [

{
day:"Friday",
start:"09:00",
end:"10:00",
subject:"Sinhala"
},

{
day:"Tuesday",
start:"15:00",
end:"17:00",
subject:"English"
},

{
day:"Tuesday",
start:"17:00",
end:"19:00",
subject:"ICT"
},

{
day:"Wednesday",
start:"19:00",
end:"21:00",
subject:"English in 7 Box"
},

{
day:"Thursday",
start:"17:00",
end:"19:00",
subject:"English"
},

{
day:"Thursday",
start:"20:00",
end:"22:00",
subject:"Science"
},

{
day:"Saturday",
start:"13:00",
end:"15:00",
subject:"Science"
},

{
day:"Saturday",
start:"20:00",
end:"22:00",
subject:"History"
},

{
day:"Sunday",
start:"17:00",
end:"19:00",
subject:"Maths"
},

{
day:"Sunday",
start:"19:00",
end:"21:00",
subject:"English in 7 Box"
}

];

// ======================
// Clock
// ======================

function updateClock(){

const now = new Date();

clock.innerHTML = now.toLocaleTimeString();

dateBox.innerHTML = now.toDateString();

}

setInterval(updateClock,1000);

updateClock();

// ======================
// Highlight Class
// ======================

function checkClass(){

const now = new Date();

const days = [
"Sunday",
"Monday",
"Tuesday",
"Wednesday",
"Thursday",
"Friday",
"Saturday"
];

const today = days[now.getDay()];

const hour = String(now.getHours()).padStart(2,"0");
const minute = String(now.getMinutes()).padStart(2,"0");

const current = hour + ":" + minute;

todayClass.innerHTML = "No Class";

document.querySelectorAll(".card").forEach(card=>{

card.classList.remove("active");

});

let nextClass = null;

for(let cls of timetable){

if(cls.day==today){

if(current>=cls.start && current<cls.end){

todayClass.innerHTML = cls.subject;

const cards=document.querySelectorAll(".card");

cards.forEach(card=>{

if(card.innerHTML.includes(cls.subject)){

card.classList.add("active");

}

});

if(!played){

notification.innerHTML="🔔 "+cls.subject+" Class Started";

notification.classList.add("show");

alarm.play();

played=true;

setTimeout(()=>{

notification.classList.remove("show");

},5000);

}

}

if(current<cls.start && nextClass==null){

nextClass=cls;

}

}

}

if(nextClass){

countdown.innerHTML=
nextClass.day+
"<br>"+
nextClass.start+
"<br>"+
nextClass.subject;

}else{

countdown.innerHTML="No More Classes Today";

}

if(todayClass.innerHTML=="No Class"){

played=false;

}

}

setInterval(checkClass,1000);

checkClass();

// ======================
// Search
// ======================

search.addEventListener("keyup",function(){

let value=this.value.toLowerCase();

document.querySelectorAll(".card").forEach(card=>{

if(card.innerText.toLowerCase().includes(value)){

card.style.display="block";

}else{

card.style.display="none";

}

});

});

// ======================
// Floating Animation
// ======================

document.querySelectorAll(".card").forEach((card,index)=>{

card.style.animation=
"floatCard 4s ease-in-out infinite";

card.style.animationDelay=
(index*0.2)+"s";

});

const style=document.createElement("style");

style.innerHTML=`

@keyframes floatCard{

0%{

transform:translateY(0px);

}

50%{

transform:translateY(-10px);

}

100%{

transform:translateY(0px);

}

}

`;

document.head.appendChild(style);

// ======================
// Welcome Message
// ======================

setTimeout(()=>{

notification.innerHTML="📚 Welcome to Your Online Class Dashboard";

notification.classList.add("show");

setTimeout(()=>{

notification.classList.remove("show");

},4000);

},1500);

function openZoom(subject){

    const zoomLinks = {

        sinhala: "https://zoom.us/signin#/login",

        english: "https://zoom.us/signin#/login",

        ict: "https://zoom.us/j/3333333333?pwd=CCCC",

        science: "https://zoom.us/j/4444444444?pwd=DDDD",

        history: "https://zoom.us/j/5555555555?pwd=EEEE",

        maths: "https://zoom.us/j/6666666666?pwd=FFFF"

    };

    if(zoomLinks[subject]){
        window.open(zoomLinks[subject], "_blank");
    }

}