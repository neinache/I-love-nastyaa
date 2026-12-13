(function () {
    if (window.matchMedia("(pointer: coarse)").matches) return;

    // 1. Жёстко прячем системный курсор и задаём стили кастомного
    const style = document.createElement("style");
    style.textContent = `
        html, body, *, *::before, *::after {
            cursor: none !important;
        }

        #loveCursor {
            position: fixed;
            top: 0;
            left: 0;
            width: 30px;
            height: 30px;
            pointer-events: none;
            z-index: 999999;
            transform: translate(-50%, -50%);
            transition: transform 0.12s ease-out, filter 0.2s ease;
            filter: drop-shadow(0 0 8px rgba(255, 42, 109, 0.95));
            will-change: transform, left, top;
        }

        body.cursor-active #loveCursor {
            transform: translate(-50%, -50%) scale(1.32);
            filter: drop-shadow(0 0 14px rgba(255, 117, 143, 1));
        }

        body.cursor-pressed #loveCursor {
            transform: translate(-50%, -50%) scale(0.8);
        }

        #loveCursorCanvas {
            position: fixed;
            inset: 0;
            pointer-events: none;
            z-index: 999998;
        }
    `;
    document.head.appendChild(style);

    // 2. Canvas для всех эффектов (60 FPS без тормозов)
    const canvas = document.createElement("canvas");
    canvas.id = "loveCursorCanvas";
    document.body.appendChild(canvas);
    const ctx = canvas.getContext("2d");

    let w = canvas.width = window.innerWidth;
    let h = canvas.height = window.innerHeight;
    window.addEventListener("resize", () => {
        w = canvas.width = window.innerWidth;
        h = canvas.height = window.innerHeight;
    });

    // 3. Сам указатель — объёмное светящееся неоновое сердце
    const cursorEl = document.createElement("div");
    cursorEl.id = "loveCursor";
    cursorEl.innerHTML = `
        <svg viewBox="0 0 24 24" width="28" height="28">
            <defs>
                <linearGradient id="heartGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stop-color="#ff8fa3"/>
                    <stop offset="50%" stop-color="#ff2a6d"/>
                    <stop offset="100%" stop-color="#c9184a"/>
                </linearGradient>
            </defs>
            <path fill="url(#heartGrad)" stroke="#fff" stroke-width="1.2" d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
        </svg>
    `;
    document.body.appendChild(cursorEl);

    let mx = -100, my = -100;
    let prevX = -100, prevY = -100;
    let tiltAngle = 0;

    const particles = [];
    const ripples = [];
    const ribbon = [];

    // Функция отрисовки мини-сердца на Canvas
    function drawMiniHeart(x, y, size, alpha, rotation) {
        ctx.save();
        ctx.translate(x, y);
        ctx.rotate(rotation);
        ctx.scale(size / 10, size / 10);
        ctx.beginPath();
        ctx.moveTo(0, 3);
        ctx.bezierCurveTo(-5, -2, -10, 1, 0, 9);
        ctx.bezierCurveTo(10, 1, 5, -2, 0, 3);
        ctx.fillStyle = `rgba(255, 117, 143, ${alpha})`;
        ctx.fill();
        ctx.restore();
    }

    // Функция отрисовки четырёхлучевой звёздочки на Canvas
    function drawSparkle(x, y, size, alpha, rotation) {
        ctx.save();
        ctx.translate(x, y);
        ctx.rotate(rotation);
        ctx.beginPath();
        for (let i = 0; i < 4; i++) {
            ctx.rotate(Math.PI / 2);
            ctx.lineTo(0, -size);
            ctx.quadraticCurveTo(0, 0, size, 0);
        }
        ctx.fillStyle = `rgba(255, 229, 236, ${alpha})`;
        ctx.fill();
        ctx.restore();
    }

    // 4. Движение мыши: наклон сердца + генерация шлейфа
    document.addEventListener("mousemove", (e) => {
        mx = e.clientX;
        my = e.clientY;

        const dx = mx - prevX;
        const dy = my - prevY;
        const speed = Math.hypot(dx, dy);

        // Лёгкий динамический наклон сердца в сторону движения
        tiltAngle = Math.max(-25, Math.min(25, dx * 1.4));
        cursorEl.style.left = mx + "px";
        cursorEl.style.top = my + "px";
        cursorEl.style.transform = `translate(-50%, -50%) rotate(${tiltAngle}deg) scale(${document.body.classList.contains("cursor-active") ? 1.3 : 1})`;

        ribbon.push({ x: mx, y: my });
        if (ribbon.length > 16) ribbon.shift();

        // Спавним сердечки и звёздочки при движении
        if (speed > 2) {
            const count = speed > 18 ? 2 : 1;
            for (let i = 0; i < count; i++) {
                particles.push({
                    x: mx + (Math.random() * 14 - 7),
                    y: my + (Math.random() * 14 - 7),
                    vx: (Math.random() - 0.5) * 1.2 - dx * 0.05,
                    vy: -Math.random() * 1.5 - 0.5,
                    size: Math.random() * 5 + 4,
                    alpha: 1,
                    rot: Math.random() * Math.PI * 2,
                    vRot: (Math.random() - 0.5) * 0.1,
                    type: Math.random() > 0.45 ? "heart" : "spark"
                });
            }
        }

        prevX = mx;
        prevY = my;
    });

    // Реакция на кнопки и карточки
    document.addEventListener("mouseover", (e) => {
        if (e.target.closest("button, input, .square-card")) {
            document.body.classList.add("cursor-active");
        }
    });

    document.addEventListener("mouseout", (e) => {
        if (e.target.closest("button, input, .square-card")) {
            document.body.classList.remove("cursor-active");
        }
    });

    // 5. Мощный эффект при клике: световое кольцо + салют из звёзд и сердечек
    document.addEventListener("mousedown", (e) => {
        document.body.classList.add("cursor-pressed");
        ripples.push({ x: e.clientX, y: e.clientY, r: 6, alpha: 0.9 });

        for (let i = 0; i < 14; i++) {
            const angle = (Math.PI * 2 / 14) * i + Math.random() * 0.3;
            const velocity = Math.random() * 3.5 + 1.8;
            particles.push({
                x: e.clientX,
                y: e.clientY,
                vx: Math.cos(angle) * velocity,
                vy: Math.sin(angle) * velocity,
                size: Math.random() * 5 + 5,
                alpha: 1,
                rot: Math.random() * Math.PI * 2,
                vRot: (Math.random() - 0.5) * 0.15,
                type: i % 2 === 0 ? "heart" : "spark"
            });
        }
    });

    document.addEventListener("mouseup", () => {
        document.body.classList.remove("cursor-pressed");
    });

    // 6. Главный цикл отрисовки эффектов (60 FPS)
    function loop() {
        ctx.clearRect(0, 0, w, h);

        // Светящаяся плазменная лента за сердцем
        if (ribbon.length > 2) {
            for (let i = 1; i < ribbon.length; i++) {
                const ratio = i / ribbon.length;
                ctx.beginPath();
                ctx.moveTo(ribbon[i - 1].x, ribbon[i - 1].y);
                ctx.lineTo(ribbon[i].x, ribbon[i].y);
                ctx.strokeStyle = `rgba(255, 77, 109, ${ratio * 0.45})`;
                ctx.lineWidth = ratio * 5;
                ctx.lineCap = "round";
                ctx.stroke();
            }
            if (ribbon.length > 0) ribbon.shift();
        }

        // Ударные кольца клика
        for (let i = ripples.length - 1; i >= 0; i--) {
            const rp = ripples[i];
            rp.r += 2.6;
            rp.alpha -= 0.035;
            if (rp.alpha <= 0) {
                ripples.splice(i, 1);
                continue;
            }
            ctx.beginPath();
            ctx.arc(rp.x, rp.y, rp.r, 0, Math.PI * 2);
            ctx.strokeStyle = `rgba(255, 143, 163, ${rp.alpha})`;
            ctx.lineWidth = 2;
            ctx.stroke();
        }

        // Частицы (мини-сердечки и звёздочки)
        for (let i = particles.length - 1; i >= 0; i--) {
            const p = particles[i];
            p.x += p.vx;
            p.y += p.vy;
            p.rot += p.vRot;
            p.alpha -= 0.025;

            if (p.alpha <= 0) {
                particles.splice(i, 1);
                continue;
            }

            if (p.type === "heart") {
                drawMiniHeart(p.x, p.y, p.size, p.alpha, p.rot);
            } else {
                drawSparkle(p.x, p.y, p.size, p.alpha, p.rot);
            }
        }

        requestAnimationFrame(loop);
    }
    loop();
})();
