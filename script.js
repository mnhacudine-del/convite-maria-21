
// ========================================
// CONTAGEM DECRESCENTE
// ========================================

const birthdayDate = new Date("2027-01-23T15:00:00").getTime();

function updateCountdown() {
    const now = new Date().getTime();
    const distance = birthdayDate - now;

    if (distance <= 0) {
        const countdown = document.querySelector(".countdown");

        if (countdown) {
            countdown.innerHTML = "<h3>Chegou o grande dia! 🎉</h3>";
        }

        clearInterval(countdownInterval);
        return;
    }

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    document.getElementById("days").textContent = days;
    document.getElementById("hours").textContent = hours;
    document.getElementById("minutes").textContent = minutes;
    document.getElementById("seconds").textContent = seconds;
}

updateCountdown();

const countdownInterval = setInterval(updateCountdown, 1000);


// ========================================
// CONFIRMAÇÃO DE PRESENÇA PELO WHATSAPP
// ========================================

function confirmPresence() {
    const name = document.getElementById("guestName").value.trim();
    const guests = document.getElementById("guestCount").value;

    if (name === "") {
        alert("Por favor, introduz o teu nome!");
        return;
    }

    if (!guests || Number(guests) < 1 || !Number.isInteger(Number(guests))) {
        alert("Introduz um número válido de convidados!");
        return;
    }

    const phone = "258868744821";

    const message = `Olá! Sou ${name}.

Gostaria de confirmar a minha presença no aniversário de 21 anos da Maria Silva.

Número de convidados: ${guests}.

Até lá!`;

    const url = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;

    window.open(url, "_blank");
}


// ========================================
// MÚSICA E ANIMAÇÃO DE FLORES
// ========================================

let music;
let musicButton;

document.addEventListener("DOMContentLoaded", function () {

    music = document.getElementById("birthdayMusic");
    musicButton = document.getElementById("musicButton");

    // Ligar e desligar música
    window.toggleMusic = function () {

        if (!music || !musicButton) {
            alert("Não foi possível encontrar o elemento de música.");
            return;
        }

        if (music.paused) {
            music.play()
                .then(() => {
                    musicButton.textContent = "♫ Desligar música";
                })
                .catch(() => {
                    alert("Não foi possível reproduzir a música. Verifica o ficheiro MP3.");
                });

        } else {
            music.pause();
            musicButton.textContent = "♫ Ligar música";
        }
    };

    // Criar flores a cair
    function createFlower() {
        const flowerContainer = document.getElementById("flowerContainer");

        if (!flowerContainer) return;

        const flower = document.createElement("div");

        flower.classList.add("flower");

        flower.textContent = ["🌸", "🌷", "🌺", "🌼"][
            Math.floor(Math.random() * 4)
        ];

        flower.style.left = Math.random() * 100 + "vw";
        flower.style.fontSize = (15 + Math.random() * 15) + "px";
        flower.style.animationDuration = (5 + Math.random() * 5) + "s";

        flowerContainer.appendChild(flower);

        setTimeout(() => {
            flower.remove();
        }, 10000);
    }

    setInterval(createFlower, 1200);

});


/* ============================= */
/* ABRIR O ENVELOPE */
/* ============================= */

function openEnvelope() {
    const envelopeScreen = document.getElementById("envelopeScreen");
    const invitation = document.getElementById("mainInvitation");

    envelopeScreen.classList.add("opening");

    setTimeout(function () {
        invitation.classList.add("show-invitation");
    }, 1000);

    setTimeout(function () {
        envelopeScreen.style.display = "none";
    }, 2200);
}

