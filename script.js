const svgIcons = {
    heart: `<svg viewBox="0 0 24 24"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>`,
    spark: `<svg viewBox="0 0 24 24"><path d="M12 2L9.5 9.5 2 12l7.5 2.5L12 22l2.5-7.5L22 12l-7.5-2.5z"/></svg>`,
    crown: `<svg viewBox="0 0 24 24"><path d="M5 16L3 5l5.5 5L12 4l3.5 6L21 5l-2 11H5zm14 3c0 .6-.4 1-1 1H6c-.6 0-1-.4-1-1v-1h14v1z"/></svg>`,
    infinity: `<svg viewBox="0 0 24 24"><path d="M18.6 6.62c-1.44 0-2.8.56-3.77 1.53L12 10.66 10.48 12h.01L7.8 14.39c-.64.64-1.49.99-2.4.99-1.87 0-3.39-1.51-3.39-3.38S3.53 8.62 5.4 8.62c.91 0 1.76.35 2.44 1.03l1.13 1 1.51-1.34L9.22 8.2C8.2 7.18 6.84 6.62 5.4 6.62 2.42 6.62 0 9.04 0 12s2.42 5.38 5.4 5.38c1.44 0 2.8-.56 3.77-1.53l2.83-2.5.01.01L13.52 12h-.01l2.69-2.39c.64-.64 1.49-.99 2.4-.99 1.87 0 3.39 1.51 3.39 3.38s-1.52 3.38-3.39 3.38c-.9 0-1.76-.35-2.44-1.03l-1.14-1.01-1.51 1.34 1.27 1.12c1.02 1.01 2.37 1.57 3.82 1.57 2.98 0 5.4-2.41 5.4-5.38s-2.42-5.37-5.4-5.37z"/></svg>`
};

const chapters = [
    { tl: "spark", tr: "heart", num: "Глава 01", title: "С чего всё началось", text: "Я до сих пор помню тот момент, когда ты только появилась в моей жизни. Тогда я ещё не понимал, что именно этот человек перевернёт мой мир с ног на голову и станет для меня самым родным на всей планете.", tip: true },
    { tl: "heart", tr: "spark", num: "Глава 02", title: "Ты — мой главный выбор", text: "Вокруг миллионы людей, но мне не нужен никто, кроме тебя. В каждой толпе, в каждом дне и в каждой мысли я выбираю только тебя. Без сомнений и без оглядки назад." },
    { tl: "spark", tr: "heart", num: "Глава 03", title: "Твой голос и смех", text: "Когда я слышу твой голос, у меня внутри всё мгновенно успокаивается. А твой смех — это лучший звук, который я когда-либо слышал. Ради него я готов на любые безумства." },
    { tl: "infinity", tr: "spark", num: "Глава 04", title: "Даже на расстоянии ты рядом", text: "Сейчас между нами километры, но по ощущениям ты ближе всех, кто находится в одном со мной городе. Ты в каждом моём утре, в каждом сообщении и в каждом засыпании." },
    { tl: "heart", tr: "heart", num: "Глава 05", title: "Почему я в тебя влюбился", text: "Я люблю тебя не за что-то конкретное, а целиком. За твой характер, за твою искренность, за то, как ты переживаешь, радуешься, злишься и заботишься. В тебе идеально абсолютно всё." },
    { tl: "crown", tr: "spark", num: "Глава 06", title: "Моя главная мотивация", text: "Благодаря тебе я хочу становиться сильнее, лучше и добиваться большего. Ты вдохновляешь меня просто тем, что ты есть. Всё, что я делаю сейчас — я делаю ради нашего общего будущего." },
    { tl: "heart", tr: "infinity", num: "Глава 07", title: "Когда мне тяжело", text: "В самые сложные дни мне достаточно просто подумать о тебе или перечитать наши переписки, чтобы снова появились силы. Ты — моя главная опора и мой личный антидепрессант." },
    { tl: "spark", tr: "spark", num: "Глава 08", title: "Твои глаза", text: "В твоих глазах можно утонуть. В них столько тепла, глубины и красоты, что каждый раз, когда я на тебя смотрю, у меня перехватывает дыхание, как в первый раз." },
    { tl: "spark", tr: "heart", num: "Глава 09", title: "Наши ночные разговоры", text: "Я обожаю те моменты, когда весь мир вокруг засыпает, а мы можем болтать обо всём на свете. В такие минуты кажется, что во всей вселенной существуем только ты и я." },
    { tl: "crown", tr: "heart", num: "Глава 10", title: "Я горжусь тобой", text: "Я восхищаюсь тем, какая ты сильная, умная и настоящая. Знай, что я всегда на твоей стороне. Что бы ни случилось, я прикрою твою спину и поддержу любое твоё решение." },
    { tl: "infinity", tr: "heart", num: "Глава 11", title: "Никаких преград", text: "Расстояние — это всего лишь временная цифра на карте. Оно не способно остудить мои чувства, наоборот — с каждым днём я люблю тебя только сильнее и глубже." },
    { tl: "heart", tr: "spark", num: "Глава 12", title: "Ты — мой дом", text: "Дом — это не стены и не адрес. Дом — это там, где находишься ты. Рядом с тобой я чувствую себя по-настоящему живым, спокойным и счастливым." },
    { tl: "spark", tr: "crown", num: "Глава 13", title: "В тебе идеально всё до мелочей", text: "Я схожу с ума от того, какая ты настоящая. Мне нравится, как ты смеёшься, как задумчиво молчишь, как загораются твои глаза, когда ты рассказываешь о чём-то важном. Каждая твоя эмоция для меня бесценна." },
    { tl: "heart", tr: "infinity", num: "Глава 14", title: "Мои обещания тебе", text: "Я обещаю всегда беречь тебя, уважать, слушать и никогда не давать повода усомниться в моей верности. Твоё сердце в надёжных руках, и я никогда его не разобью." },
    { tl: "spark", tr: "heart", num: "Глава 15", title: "Момент нашей встречи", text: "Я постоянно прокручиваю в голове секунду, когда наконец-то увижу тебя вживую. Когда я подойду, обниму тебя так крепко, как только смогу, и все эти километры останутся в прошлом." },
    { tl: "spark", tr: "spark", num: "Глава 16", title: "Наши будущие рассветы", text: "Впереди у нас тысячи общих утр, совместных поездок, прогулок за руку и вечеров под одним пледом. Всё самое лучшее у нас только начинается." },
    { tl: "heart", tr: "crown", num: "Глава 17", title: "Наша семья", text: "Когда я смотрю в будущее, я вижу там только тебя. Вижу наш уютный дом, наш смех и наших будущих детей, у которых будет самая лучшая и любящая мама на свете." },
    { tl: "spark", tr: "heart", num: "Глава 18", title: "Спасибо тебе за всё", text: "Спасибо за твоё терпение, за твою нежность, за то, что веришь в нас и ждёшь. Ты даже не представляешь, насколько сильно я это ценю." },
    { tl: "infinity", tr: "infinity", num: "Глава 19", title: "Ты — моя навсегда", text: "Это не просто временная влюблённость. Это осознанное, взрослое и глубокое чувство. Я хочу пройти с тобой всю жизнь от начала и до самого конца." },
    { tl: "crown", tr: "heart", num: "Глава 20 — Главная", title: "Я безумно тебя люблю, Настя", text: "Если бы мне дали шанс прожить жизнь заново, я бы снова нашёл тебя и влюбился бы ещё сильнее. Ты — моё всё. Скоро буду рядом, твой Кирилл", final: true }
];

const sliderWrapper = document.getElementById("sliderWrapper");
sliderWrapper.innerHTML = chapters.map((c, idx) => `
    <section class="slide ${idx === 0 ? 'active' : 'next'}">
        <div class="square-card ${c.final ? 'final-card' : ''}">
            <div class="card-glare"></div>
            <div class="card-corner tl">${svgIcons[c.tl]}</div>
            <div class="card-corner tr">${svgIcons[c.tr]}</div>
            <span class="chapter-num">${c.num}</span>
            <h2>${c.title}</h2>
            <p>${c.text}</p>
            ${c.tip ? '<div class="swipe-tip">Смахни вверх или листай вниз ↓</div>' : ''}
            ${c.final ? '<button class="love-btn" id="sendKissBtn" type="button">Отправить поцелуй</button>' : ''}
        </div>
    </section>
`).join("");

document.querySelectorAll(".square-card").forEach(card => {
    const glare = card.querySelector(".card-glare");
    card.addEventListener("mousemove", (e) => {
        if (!card.parentElement.classList.contains("active")) return;
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const rotateX = (((y - rect.height / 2) / (rect.height / 2)) * -6).toFixed(2);
        const rotateY = (((x - rect.width / 2) / (rect.width / 2)) * 6).toFixed(2);

        card.style.transition = "transform 0.12s ease-out, border-color 0.35s";
        card.style.transform = `scale(1.02) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
        glare.style.background = `radial-gradient(circle 105px at ${x}px ${y}px, rgba(255, 117, 143, 0.08), transparent 80%)`;
    });

    card.addEventListener("mouseleave", () => {
        card.style.transition = "transform 0.55s cubic-bezier(0.16, 1, 0.3, 1), border-color 0.35s";
        card.style.transform = "";
    });
});
const startScreen = document.getElementById("startScreen");
const startBox = document.getElementById("startBox");
const startBtn = document.getElementById("startBtn");
const holoLaunch = document.getElementById("holoLaunch");
const topBar = document.getElementById("topBar");
const bottomNav = document.getElementById("bottomNav");

const bgMusic = document.getElementById("bgMusic");
const playPauseBtn = document.getElementById("playPauseBtn");
const iconPlay = document.getElementById("iconPlay");
const iconPause = document.getElementById("iconPause");
const muteBtn = document.getElementById("muteBtn");
const iconVolOn = document.getElementById("iconVolOn");
const iconVolOff = document.getElementById("iconVolOff");
const volumeSlider = document.getElementById("volumeSlider");
const fsBtn = document.getElementById("fsBtn");

const kissOverlay = document.getElementById("kissOverlay");
const sendKissBtn = document.getElementById("sendKissBtn");
const closeKissBtn = document.getElementById("closeKissBtn");
const portalHeart = document.getElementById("portalHeart");

const slides = document.querySelectorAll(".slide");
const progressBar = document.getElementById("progressBar");
const slideCounter = document.getElementById("slideCounter");
const totalChapters = slides.length;

function updatePlayIcons(isPlaying) {
    iconPlay.style.display = isPlaying ? "none" : "block";
    iconPause.style.display = isPlaying ? "block" : "none";
}

function updateVolIcons(isMuted) {
    iconVolOn.style.display = isMuted ? "none" : "block";
    iconVolOff.style.display = isMuted ? "block" : "none";
}

// 1. ГОЛОГРАФИЧЕСКИЙ ЗАПУСК ПРИ НАЖАТИИ СТАРТА (СРАЗУ НА ВЕСЬ ЭКРАН)
let isStarted = false;
startBtn.addEventListener("click", () => {
    const docEl = document.documentElement;
    if (docEl.requestFullscreen) docEl.requestFullscreen().catch(() => {});
    else if (docEl.webkitRequestFullscreen) docEl.webkitRequestFullscreen().catch(() => {});

    startBox.classList.add("zoom-away");
    burstHearts(20);

    bgMusic.volume = volumeSlider.value;
    bgMusic.play().then(() => updatePlayIcons(true)).catch(() => updatePlayIcons(false));

    setTimeout(() => {
        startScreen.classList.add("fade-out");
        holoLaunch.classList.add("active");
    }, 350);

    setTimeout(() => {
        holoLaunch.classList.remove("active");
        topBar.classList.add("visible-ui");
        sliderWrapper.classList.add("visible-ui");
        bottomNav.classList.add("visible-ui");
        isStarted = true;
    }, 3400);
});

// 2. УПРАВЛЕНИЕ КАСТОМНЫМ ПЛЕЕРОМ
playPauseBtn.addEventListener("click", () => {
    if (bgMusic.paused) {
        bgMusic.play().then(() => updatePlayIcons(true)).catch(() => {});
    } else {
        bgMusic.pause();
        updatePlayIcons(false);
    }
});

let lastVolume = 0.08;
muteBtn.addEventListener("click", () => {
    if (bgMusic.volume > 0) {
        lastVolume = bgMusic.volume;
        bgMusic.volume = 0;
        volumeSlider.value = 0;
        updateVolIcons(true);
    } else {
        bgMusic.volume = lastVolume || 0.08;
        volumeSlider.value = bgMusic.volume;
        updateVolIcons(false);
    }
});

volumeSlider.addEventListener("input", (e) => {
    const val = parseFloat(e.target.value);
    bgMusic.volume = val;
    updateVolIcons(val === 0);
});

fsBtn.addEventListener("click", () => {
    if (!document.fullscreenElement) document.documentElement.requestFullscreen().catch(() => {});
    else document.exitFullscreen().catch(() => {});
});

// 3. ПЛАВНЫЙ 3D-ДВИЖОК ПЕРЕЛИСТЫВАНИЯ ГЛАВ
let currentIndex = 0;
let isAnimating = false;

function goToSlide(index) {
    if (index < 0 || index >= totalChapters || index === currentIndex || isAnimating) return;
    isAnimating = true;
    currentIndex = index;

    slides.forEach((slide, idx) => {
        slide.classList.remove("active", "prev", "next");
        if (idx === currentIndex) slide.classList.add("active");
        else if (idx < currentIndex) slide.classList.add("prev");
        else slide.classList.add("next");
    });

    const num = currentIndex + 1;
    slideCounter.innerText = `${num < 10 ? "0" + num : num} / ${totalChapters}`;
    progressBar.style.width = `${(num / totalChapters) * 100}%`;

    setTimeout(() => { isAnimating = false; }, 750);
}

window.addEventListener("wheel", (e) => {
    if (!isStarted || kissOverlay.classList.contains("active") || Math.abs(e.deltaY) < 15) return;
    if (e.deltaY > 0) goToSlide(currentIndex + 1);
    else goToSlide(currentIndex - 1);
}, { passive: true });

let touchStartY = 0;
window.addEventListener("touchstart", (e) => { touchStartY = e.touches[0].clientY; }, { passive: true });

window.addEventListener("touchend", (e) => {
    if (!isStarted || kissOverlay.classList.contains("active")) return;
    const diff = touchStartY - e.changedTouches[0].clientY;
    if (Math.abs(diff) > 40) {
        if (diff > 0) goToSlide(currentIndex + 1);
        else goToSlide(currentIndex - 1);
    }
}, { passive: true });

document.getElementById("prevBtn").addEventListener("click", () => goToSlide(currentIndex - 1));
document.getElementById("nextBtn").addEventListener("click", () => goToSlide(currentIndex + 1));

window.addEventListener("keydown", (e) => {
    if (!isStarted || kissOverlay.classList.contains("active")) return;
    if (e.key === "ArrowDown" || e.key === "PageDown" || e.key === " ") {
        e.preventDefault();
        goToSlide(currentIndex + 1);
    } else if (e.key === "ArrowUp" || e.key === "PageUp") {
        e.preventDefault();
        goToSlide(currentIndex - 1);
    }
});

// 4. ФИНАЛЬНЫЙ 3D-ПОРТАЛ ЛЮБВИ (КИРИЛЛ И НАСТЯ)
if (sendKissBtn) {
    sendKissBtn.addEventListener("click", () => {
        kissOverlay.classList.add("active");
        burstHearts(30);
    });
}

if (portalHeart) {
    portalHeart.addEventListener("click", () => {
        burstHearts(20);
    });
}

if (closeKissBtn) {
    closeKissBtn.addEventListener("click", () => {
        kissOverlay.classList.remove("active");
    });
}

// 5. САЛЮТ И ВЫЛЕТАЮЩИЕ СЕРДЕЧКИ
function burstHearts(count = 24) {
    for (let i = 0; i < count; i++) {
        setTimeout(() => {
            spawnHeart(
                window.innerWidth / 2 + (Math.random() * 420 - 210),
                window.innerHeight / 2 + (Math.random() * 260 - 130)
            );
        }, i * 45);
    }
}

document.addEventListener("click", (e) => {
    if (!e.target.closest("button") && e.target.tagName !== "INPUT") {
        spawnHeart(e.clientX, e.clientY);
    }
});

function spawnHeart(x, y) {
    const heart = document.createElement("div");
    heart.className = "floating-heart";
    heart.innerHTML = svgIcons.heart;
    heart.style.left = (x - 11) + "px";
    heart.style.top = (y - 11) + "px";
    document.body.appendChild(heart);
    setTimeout(() => heart.remove(), 1300);
}

// 6. ФОНОВЫЕ ЧАСТИЦЫ И НЕОНОВЫЕ НИТИ
const canvas = document.getElementById("particles");
const ctx = canvas.getContext("2d");
let w = canvas.width = window.innerWidth;
let h = canvas.height = window.innerHeight;
window.addEventListener("resize", () => { w = canvas.width = window.innerWidth; h = canvas.height = window.innerHeight; });

const lights = Array.from({ length: 45 }, () => ({
    x: Math.random() * w, y: Math.random() * h, r: Math.random() * 2.1 + 0.7,
    vx: (Math.random() - 0.5) * 0.35, vy: (Math.random() - 0.5) * 0.35, alpha: Math.random() * 0.55 + 0.2
}));

function animateLights() {
    ctx.clearRect(0, 0, w, h);
    for (let i = 0; i < lights.length; i++) {
        const p = lights[i];
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 143, 163, ${p.alpha})`;
        ctx.fill();

        for (let j = i + 1; j < lights.length; j++) {
            const p2 = lights[j];
            const dist = Math.hypot(p.x - p2.x, p.y - p2.y);
            if (dist < 100) {
                ctx.beginPath();
                ctx.moveTo(p.x, p.y);
                ctx.lineTo(p2.x, p2.y);
                ctx.strokeStyle = `rgba(255, 42, 109, ${0.1 * (1 - dist / 100)})`;
                ctx.lineWidth = 0.7;
                ctx.stroke();
            }
        }

        p.x += p.vx; p.y += p.vy;
        if (p.x < 0 || p.x > w) p.vx *= -1;
        if (p.y < 0 || p.y > h) p.vy *= -1;
    }
    requestAnimationFrame(animateLights);
}
animateLights();
