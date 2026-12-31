
// NO Button Movement

const noButton = document.querySelector(".no-btn");

if (noButton) {

    const radius = 25;
    const triggerDistance = 90;

    let currentX = 0;
    let currentY = 0;
    let initialized = false;

    document.addEventListener("mousemove", (e) => {

        if (!initialized) {
            noButton.style.position = "relative";
            initialized = true;
        }

        const rect = noButton.getBoundingClientRect();

        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;

        const dx = centerX - e.clientX;
        const dy = centerY - e.clientY;

        const distance = Math.hypot(dx, dy);

        if (distance < triggerDistance) {

            const directionX = dx / (distance || 1);
            const directionY = dy / (distance || 1);

            let targetX = currentX + directionX * radius;
            let targetY = currentY + directionY * radius;

            const length = Math.hypot(targetX, targetY);

            if (length > radius) {
                targetX = (targetX / length) * radius;
                targetY = (targetY / length) * radius;
            }

            currentX = targetX;
            currentY = targetY;

        } else {
            currentX = 0;
            currentY = 0;
        }

        noButton.style.left = currentX + "px";
        noButton.style.top = currentY + "px";

    });

}


// YES Button

const yesButton = document.querySelector(".yes-btn");

if (yesButton) {

    yesButton.addEventListener("click", function () {

        yesButton.classList.add("glow");

        setTimeout(function () {
            window.location.href = "terms.html";
        }, 900);

    });

}


// Secret Love Letter

const envelope = document.getElementById("loveEnvelope");

if (envelope) {

    const letter = envelope.querySelector(".letter");

    envelope.addEventListener("click", function(event) {

        // First Click: Open Envelope
        if (!envelope.classList.contains("open")) {

            envelope.classList.add("open");
            return;

        }

        // Second Click: Expand Paper
        if (
            event.target.closest(".letter") &&
            !envelope.classList.contains("fully-open")
        ) {

            envelope.classList.add("fully-open");

        }

    });


    // Close Letter When Clicking Outside

    document.addEventListener("click", function(event) {

        if (!envelope.classList.contains("fully-open")) return;

        if (event.target.closest(".letter")) return;

        envelope.classList.remove("fully-open");

        setTimeout(function() {
            envelope.classList.remove("open");
        }, 600);

    });

}


// Our Little Universe - Memories

const memoryCards = document.querySelectorAll(".memory-card");

if (memoryCards.length > 0) {

    const observer = new IntersectionObserver((entries) => {

        entries.forEach((entry) => {

            if (entry.isIntersecting) {

                entry.target.classList.add("show");

                observer.unobserve(entry.target);

            }

        });

    }, {
        threshold: 0.15
    });

    memoryCards.forEach((card) => {
        observer.observe(card);
    });

}
// Live Days Together Counter

function updateLoveCounter() {
    const startDate = new Date(2025, 7, 11, 0, 0, 0);
    const now = new Date();

    let difference = now - startDate;

    const days = Math.floor(difference / (1000 * 60 * 60 * 24));
    const hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((difference / (1000 * 60)) % 60);
    const seconds = Math.floor((difference / 1000) % 60);

    document.getElementById("days").textContent = days;
    document.getElementById("hours").textContent = String(hours).padStart(2, "0");
    document.getElementById("minutes").textContent = String(minutes).padStart(2, "0");
    document.getElementById("seconds").textContent = String(seconds).padStart(2, "0");
}

updateLoveCounter();
setInterval(updateLoveCounter, 1000);

// One More Question - Secret Reveal

const secretButton = document.getElementById("secretButton");
const secretReveal = document.getElementById("secretReveal");

if (secretButton && secretReveal) {

    secretButton.addEventListener("click", function () {

        secretReveal.classList.add("show");

        secretButton.textContent = "Told you";

        secretButton.disabled = true;

        secretButton.style.opacity = "0.7";

        secretReveal.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });

    });

}
// Background Music

const backgroundMusic = document.getElementById("backgroundMusic");
const musicButton = document.getElementById("musicButton");

if (backgroundMusic && musicButton) {
    backgroundMusic.volume = 0.35;

    function playMusic() {
        backgroundMusic.play().then(() => {
            musicButton.textContent = "♫ Pause Music";
        }).catch(() => {
            musicButton.textContent = "♫ Play Music";
        });
    }

    // Try autoplay when the page opens
    playMusic();

    // Start music after the first user interaction
    document.addEventListener("click", function startAfterClick() {
        if (backgroundMusic.paused) {
            playMusic();
        }
    }, { once: true });

    // Music control button
    musicButton.addEventListener("click", function(event) {
        event.stopPropagation();

        if (backgroundMusic.paused) {
            playMusic();
        } else {
            backgroundMusic.pause();
            musicButton.textContent = "♫ Play Music";
        }
    });
}