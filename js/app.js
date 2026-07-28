// Gallery

const big=document.getElementById("bigImage");

const thumbs=document.querySelectorAll(".thumb");

thumbs.forEach(img=>{

img.onclick=()=>{

big.src=img.src;

thumbs.forEach(i=>i.classList.remove("active"));

img.classList.add("active");

}

});


// Header Scroll

const header=document.getElementById("header");

window.addEventListener("scroll",()=>{

if(window.scrollY>50){

header.classList.add("scrolled");

}else{

header.classList.remove("scrolled");

}

});


// Fade Animation

const observer=new IntersectionObserver((entries)=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.classList.add("show");

}

});

},{threshold:0.3});

document.querySelectorAll(".hidden").forEach(el=>{

observer.observe(el);

});