window.addEventListener("scroll",()=>{

let nav=document.querySelector(".navbar");

if(window.scrollY>100){

nav.style.background="#000";

}else{

nav.style.background="transparent";

}

});

const text=[
"Welcome To AR ANKIT VLOG",
"Web Developer",
"Java Programmer",
"Python Developer",
"Full Stack Developer",
"Content Creator"
];
function subscribeChannel() {
    window.open("https://www.youtube.com/@ankitraj4911", "_blank");
}
let i=0;

setInterval(()=>{

document.querySelector(".glow").innerHTML=text[i];

i++;

if(i==text.length){

i=0;

}

},2500);
