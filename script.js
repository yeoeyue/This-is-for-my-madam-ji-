// ===== PASSWORD =====

const PASSWORD = "2210";

// ===== LOADER =====

window.onload = function () {

setTimeout(() => {

document.getElementById("loader").style.display = "none";

document.getElementById("password-page").style.display = "flex";

},2000);

};

// ===== PASSWORD CHECK =====

function checkPassword(){

let pass = document.getElementById("password").value;

if(pass === PASSWORD){

document.getElementById("password-page").style.display = "none";

document.getElementById("video-page").style.display = "flex";

// removed

startTyping();

}else{

document.getElementById("error").innerHTML="❌ Wrong Password";

}

}

// ===== TYPING EFFECT =====

const message =

"Happy Birthday Riya ❤️ May your smile always shine. You are the most beautiful part of my life. Forever Yours, Fattu ❤️";

let i = 0;

function startTyping(){

const typing = document.getElementById("typing");

let timer = setInterval(()=>{

typing.innerHTML += message.charAt(i);

i++;

if(i>=message.length){

clearInterval(timer);

}

},40);

}

// ===== NEXT BUTTON =====

document.getElementById("nextBtn").onclick=function(){

alert("Photo Gallery Coming In V2 ❤️");

};
// Next Button

document.getElementById("nextBtn").onclick = function(){

document.getElementById("home").style.display="none";

document.getElementById("love-page").style.display="flex";

};

// Cake Button

document.getElementById("cakeBtn").onclick=function(){

document.getElementById("cake-page").style.display = "none";
document.getElementById("final-page").style.display = "flex";

};
// Love → Cake

document.getElementById("cakeBtn").onclick = function(){

document.getElementById("love-page").style.display="none";

document.getElementById("cake-page").style.display="flex";

};

// Cake Cut

function cutCake(){

document.getElementById("cake").innerHTML="🍰";

document.getElementById("cake-msg").innerHTML="🎉 Happy Birthday Riya ❤️";

setTimeout(()=>{
confettiBurst();
document.getElementById("cake-page").style.display="none";
document.getElementById("final-page").style.display="flex";

},1500);

}
// Premium Button Animation

const btn=document.querySelectorAll("button");

btn.forEach(b=>{

b.addEventListener("mouseenter",()=>{

b.style.transform="scale(1.08)";

});

b.addEventListener("mouseleave",()=>{

b.style.transform="scale(1)";

});

});
const canvas = document.getElementById("fireworks");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const particles = [];

function createFirework() {
    const x = Math.random() * canvas.width;
    const y = Math.random() * canvas.height * 0.6;

    for (let i = 0; i < 40; i++) {
        particles.push({
            x,
            y,
            dx: (Math.random() - 0.5) * 8,
            dy: (Math.random() - 0.5) * 8,
            life: 100
        });
    }
}

function animateFireworks() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    particles.forEach((p, index) => {
        p.x += p.dx;
        p.y += p.dy;
        p.life--;

        ctx.beginPath();
        ctx.arc(p.x, p.y, 2, 0, Math.PI * 2);
        ctx.fillStyle = "gold";
        ctx.fill();

        if (p.life <= 0) {
            particles.splice(index, 1);
        }
    });

    requestAnimationFrame(animateFireworks);
}

setInterval(createFirework, 1500);
animateFireworks();

window.addEventListener("resize", () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
});
// ===== Confetti =====

function confettiBurst() {

    for (let i = 0; i < 80; i++) {

        const c = document.createElement("div");

        c.innerHTML = ["🎉","✨","💖","❤️","🎊"][Math.floor(Math.random()*5)];

        c.style.position = "fixed";
        c.style.left = Math.random()*100 + "vw";
        c.style.top = "-20px";
        c.style.fontSize = (20 + Math.random()*20) + "px";
        c.style.zIndex = "9999";
        c.style.pointerEvents = "none";
        c.style.transition = "transform 4s linear, opacity 4s";

        document.body.appendChild(c);

        setTimeout(() => {
            c.style.transform = "translateY(110vh) rotate(720deg)";
            c.style.opacity = "0";
        }, 50);

        setTimeout(() => c.remove(), 4000);
    }
}
function openGift(){

document.getElementById("giftBox").style.display="none";

document.getElementById("giftMessage").style.display="block";

confettiBurst();

}
function createSpark(){

const s=document.createElement("div");

s.className="spark";

s.style.left=Math.random()*100+"vw";
s.style.top="100vh";

document.getElementById("sparkles").appendChild(s);

setTimeout(()=>{

s.remove();

},5000);

}

setInterval(createSpark,300);
function closePopup(){

document.getElementById("welcomePopup").style.display="none";

// removed

    }

const iv=document.getElementById("introVideo");
if(iv){iv.onended=function(){
document.getElementById("video-page").style.display="none";
document.getElementById("home").style.display="flex";
document.getElementById("music").play();
startTyping();
};}
