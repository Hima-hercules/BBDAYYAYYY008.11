/* =========================================
   RANA'S BIRTHDAY WEBSITE
========================================= */

const correctPassword = "0811";
let enteredPassword = "";
let currentPage = 1;

/* =========================================
   SCREEN SYSTEM
========================================= */

function showScreen(id) {
    document.querySelectorAll(".screen").forEach(screen => {
        screen.classList.remove("active");
    });

    const target = document.getElementById(id);
    if (target) {
        target.classList.add("active");
        if (id === "message-screen") {
            initMessageScreen();
        }
    }
}

/* =========================================
   PASSWORD
========================================= */

function pressKey(number) {
    if (enteredPassword.length >= 4) return;
    enteredPassword += number;
    updatePasswordDisplay();
}

function updatePasswordDisplay() {
    const slots = document.querySelectorAll(".password-display span");
    slots.forEach((slot, index) => {
        slot.textContent = enteredPassword[index] ? "♥" : "";
    });
}

function clearPassword() {
    enteredPassword = "";
    updatePasswordDisplay();
    document.getElementById("password-error").textContent = "";
}

function submitPassword() {
    if (enteredPassword === correctPassword) {
        document.getElementById("password-error").textContent = "";
        showScreen("lobby-screen");
        startMusic();
    } else {
        document.getElementById("password-error").textContent = "hmmm... try again ♡";
        enteredPassword = "";
        updatePasswordDisplay();
    }
}

/* =========================================
   MUSIC
========================================= */

const music = document.getElementById("background-music");
if (music) {
    music.volume = 0.18;
}

function startMusic() {
    if (!music) return;
    music.currentTime = 0;
    music.play().catch(() => {
        console.log("Browser waiting for user interaction.");
    });
}

/* =========================================
   LOBBY
========================================= */

function showReady() {
    showScreen("ready-screen");
}

/* =========================================
   EVIL NO BUTTON
========================================= */

function moveNoButton() {
    const button = document.getElementById("no-button");
    if (!button) return;
    const maxX = window.innerWidth * 0.25;
    const maxY = window.innerHeight * 0.25;

    const x = (Math.random() * maxX * 2) - maxX;
    const y = (Math.random() * maxY * 2) - maxY;

    button.style.transform = `translate(${x}px, ${y}px)`;
}

function noButtonClicked() {
    const msg = document.getElementById("no-message");
    if (msg) msg.textContent = "nuh uh 💔";
    moveNoButton();
}

/* =========================================
   MEMORY DATA (9 PHOTOS TOTAL)
========================================= */

const memories = [
    { src: "assets/photos/photo1.png", caption: "A7la Family Photo" },
    { src: "assets/photos/photo2.png", caption: "Graduation Quest Completed" },
    { src: "assets/photos/photo3.png", caption: "3SOLA AWY🫣" },
    { src: "assets/photos/photo4.jpeg" },
    { src: "assets/photos/photo5.jpeg" },
    { src: "assets/photos/photo6.jpeg" },
    { src: "assets/photos/photo7.jpeg" },
    { src: "assets/photos/photo8.jpeg" },
    { src: "assets/photos/photo9.jpeg" }
];

const itemsPerPage = 3;
const totalPages = Math.ceil(memories.length / itemsPerPage);

/* =========================================
   MEMORY PAGES & RENDERING
========================================= */

function startMemories() {
    currentPage = 1;
    showScreen("memory-screen");
    renderPhotos();
}

function renderPhotos() {
    const grid = document.getElementById("photo-grid");
    if (!grid) return;
    grid.innerHTML = "";

    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = Math.min(startIndex + itemsPerPage, memories.length);

    for (let i = startIndex; i < endIndex; i++) {
        const item = memories[i];

        const windowDiv = document.createElement("div");
        windowDiv.className = "memory-window";

        const frameDiv = document.createElement("div");
        frameDiv.className = "pixel-frame";
        frameDiv.onclick = () => openModal(item.src);

        const image = document.createElement("img");
        image.src = item.src;
        image.alt = "Rana memory";
        image.className = "memory-photo";

        // Apply rounded corners style to the last 6 photos (index 3 through 8)
        if (i >= 3) {
            image.classList.add("rounded-photo");
        }

        frameDiv.appendChild(image);
        windowDiv.appendChild(frameDiv);

        // Only add caption if it exists AND it's one of the first 3 photos
        if (item.caption && i < 3) {
            const captionDiv = document.createElement("div");
            captionDiv.className = "memory-caption";
            captionDiv.textContent = item.caption;
            windowDiv.appendChild(captionDiv);
        }

        grid.appendChild(windowDiv);
    }

    updateNavigationButtons();
}

function updateNavigationButtons() {
    const prevBtn = document.getElementById("prev-page");
    if (prevBtn) {
        prevBtn.style.visibility = currentPage === 1 ? "hidden" : "visible";
    }
}

function nextPage() {
    if (currentPage < totalPages) {
        currentPage++;
        renderPhotos();
    }
}

function previousPage() {
    if (currentPage > 1) {
        currentPage--;
        renderPhotos();
    }
}

/* =========================================
   PHOTO PREVIEW MODAL
========================================= */

function openModal(imageSrc) {
    const modal = document.getElementById("photo-modal");
    const modalImg = document.getElementById("img01");
    if (modal && modalImg) {
        modal.style.display = "block";
        modalImg.src = imageSrc;
    }
}

document.addEventListener("DOMContentLoaded", () => {
    const modal = document.getElementById("photo-modal");
    const closeBtn = document.querySelector(".close-modal");

    if (closeBtn && modal) {
        closeBtn.onclick = () => {
            modal.style.display = "none";
        };

        modal.onclick = (e) => {
            if (e.target === modal) {
                modal.style.display = "none";
            }
        };
    }
});

function initMessageScreen() {
    const envelope = document.getElementById("envelope-container");
    const letter = document.getElementById("letter-card-wrapper");
    const pixelEnv = document.querySelector(".pixel-envelope");
    
    if (envelope && letter && pixelEnv) {
        envelope.style.display = "flex";
        letter.style.display = "none";
        pixelEnv.classList.remove("open");
    }
}

function openEnvelope() {
    const pixelEnv = document.querySelector(".pixel-envelope");
    const envelope = document.getElementById("envelope-container");
    const letter = document.getElementById("letter-card-wrapper");

    if (pixelEnv) {
        pixelEnv.classList.add("data-open" in pixelEnv.classList ? "" : "open"); // Standard class toggle
        pixelEnv.classList.add("open");
    }

    setTimeout(() => {
        if (envelope && letter) {
            envelope.style.display = "none";
            letter.style.display = "flex";
        }
    }, 500);
}