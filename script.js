// --- CONFIGURATION ---
const textToType = "Beth... will you be my Valentine? 🌹";
const typingSpeed = 80;

// EmailJS Config (REPLACE WITH YOUR KEYS)
const SERVICE_ID = "YOUR_SERVICE_ID";
const TEMPLATE_ID = "YOUR_TEMPLATE_ID";

// --- GIF PATHS ---
const gifs = {
    start: "gifs/0.gif",
    no1: "gifs/1.gif",
    no2: "gifs/2.gif",
    no3: "gifs/3.gif",
    sad: "gifs/sad.gif"
};

// --- PRELOADER ---
Object.values(gifs).forEach(src => {
    const link = document.createElement("link");
    link.rel = "preload";
    link.as = "image";
    link.href = src;
    document.head.appendChild(link);
});

// --- VARIABLES ---
const audioMain = document.getElementById('audio-main');
const audioYes = document.getElementById('audio-yes');
const audioNo = document.getElementById('audio-no');
const gifImg = document.getElementById('gif-state');
const noBtn = document.getElementById('no-btn');
const yesBtn = document.getElementById('yes-btn');

let i = 0;
let noCount = 0;

// --- MUSIC ---
function switchMusic(track) {
    audioMain.pause(); audioYes.pause(); audioNo.pause();
    track.currentTime = 0; track.volume = 0.6;
    track.play().catch(e => console.log("Audio play error:", e));
}

// --- INTRO ---
document.getElementById('start-btn').addEventListener('click', () => {
    document.getElementById('intro-screen').classList.replace('active', 'hidden');
    document.getElementById('proposal-screen').classList.replace('hidden', 'active');
    switchMusic(audioMain);
    setTimeout(typeWriter, 500);
});

function typeWriter() {
    if (i < textToType.length) {
        document.getElementById("typewriter-text").innerHTML += textToType.charAt(i);
        i++;
        setTimeout(typeWriter, typingSpeed);
    }
}

// --- NO BUTTON LOGIC (FIXED) ---
noBtn.addEventListener('click', () => {
    noCount++;
    
    // 1. Grow YES Button
    let currentSize = parseFloat(window.getComputedStyle(yesBtn).fontSize);
    yesBtn.style.fontSize = (currentSize + 10) + "px";
    yesBtn.style.padding = "15px " + (20 + (noCount * 10)) + "px";
    yesBtn.innerText = `YES! (${"❤️".repeat(noCount)})`;

    // 2. Change GIF
    if (noCount === 1) gifImg.src = gifs.no1;
    if (noCount === 2) gifImg.src = gifs.no2;
    if (noCount >= 3) gifImg.src = gifs.no3;

    // 3. Move NO Button
    if (noCount < 5) {
        // Break out of card flow
        noBtn.style.position = 'fixed'; 
        noBtn.style.zIndex = "9999"; // Force it to top layer

        // Get Screen Dimensions
        const screenW = window.innerWidth;
        const screenH = window.innerHeight;
        const btnW = noBtn.offsetWidth;
        const btnH = noBtn.offsetHeight;

        // Calculate Random Position with 20px Safe Margin
        // We ensure it never goes off screen by subtracting button size + margin
        const maxLeft = screenW - btnW - 20;
        const maxTop = screenH - btnH - 20;
        
        // Math.max(20, ...) ensures it doesn't go off the top/left edge
        const randomX = Math.max(20, Math.random() * maxLeft);
        const randomY = Math.max(20, Math.random() * maxTop);

        noBtn.style.left = randomX + "px";
        noBtn.style.top = randomY + "px";
        
        // Text changes
        const mocks = ["No 🙈", "Why? 🥺", "Please?", "Don't do this!", "Pretty please😥!"];
        noBtn.innerText = mocks[Math.min(noCount, mocks.length - 1)];
    } 
    else {
        // FINAL REJECTION
        sendEmail("She said NO... (after 5 clicks) 💔");
        document.getElementById('proposal-screen').classList.replace('active', 'hidden');
        document.getElementById('sad-screen').classList.replace('hidden', 'active');
        switchMusic(audioNo);
    }
});

// --- YES BUTTON LOGIC ---
yesBtn.addEventListener('click', () => {
    sendEmail("She said YES! 💖");
    document.getElementById('proposal-screen').classList.replace('active', 'hidden');
    document.getElementById('success-screen').classList.replace('hidden', 'active');
    switchMusic(audioYes);
    triggerEmojiRain(); 
});

// --- HELPERS ---
function triggerEmojiRain() {
    const emojis = ["❤️", "💖", "🧸", "🌹", "✨", "😍", "💌"];
    const container = document.getElementById('confetti-zone');
    
    for (let j = 0; j < 50; j++) {
        const el = document.createElement('div');
        el.innerText = emojis[Math.floor(Math.random() * emojis.length)];
        el.classList.add('emoji-drop');
        el.style.left = Math.random() * 100 + "vw";
        el.style.animationDuration = (Math.random() * 2 + 2) + "s"; 
        el.style.fontSize = (Math.random() * 20 + 20) + "px";
        container.appendChild(el);
    }
}

function sendEmail(answer) {
    emailjs.send(SERVICE_ID, TEMPLATE_ID, {
        to_name: "Samuel",
        message: answer,
        reply_email: "samuranakimura@gmail.com"
    });
}