(function () {
    // 1. Встроенные стили для новых фишек в бордово-неоновом стиле сайта
    const style = document.createElement("style");
    style.textContent = `
        .extra-dock {
            position: fixed;
            bottom: 22px;
            left: 22px;
            z-index: 100;
            display: flex;
            gap: 10px;
            opacity: 0;
            pointer-events: none;
            transition: opacity 0.9s ease;
        }
        body.story-started .extra-dock {
            opacity: 1;
            pointer-events: auto;
        }
        .dock-pill {
            display: flex;
            align-items: center;
            gap: 8px;
            background: rgba(26, 9, 34, 0.85);
            border: 1px solid rgba(255, 117, 143, 0.35);
            color: #ffb3c1;
            padding: 10px 16px;
            border-radius: 50px;
            font-size: 0.85rem;
            font-weight: 600;
            cursor: pointer;
            box-shadow: 0 8px 25px rgba(0, 0, 0, 0.5);
            transition: all 0.25s ease;
        }
        .dock-pill svg {
            width: 17px;
            height: 17px;
            fill: #ff758f;
            transition: fill 0.25s;
        }
        .dock-pill:hover {
            background: #ff2a6d;
            border-color: #ff2a6d;
            color: #fff;
            transform: translateY(-2px);
        }
        .dock-pill:hover svg { fill: #fff; }

        /* Модальное окно тайного письма и оглавления */
        .extra-modal {
            position: fixed;
            inset: 0;
            z-index: 900;
            display: flex;
            justify-content: center;
            align-items: center;
            padding: 20px;
            background: rgba(6, 1, 9, 0.88);
            backdrop-filter: blur(10px);
            opacity: 0;
            visibility: hidden;
            pointer-events: none;
            transition: opacity 0.4s ease, visibility 0.4s;
        }
        .extra-modal.open {
            opacity: 1;
            visibility: visible;
            pointer-events: auto;
        }
        .letter-box {
            max-width: 460px;
            width: 100%;
            background: linear-gradient(155deg, rgba(42, 12, 50, 0.95), rgba(16, 5, 22, 0.98));
            border: 1px solid rgba(255, 117, 143, 0.45);
            border-radius: 30px;
            padding: 36px 28px;
            text-align: center;
            box-shadow: 0 25px 60px rgba(0, 0, 0, 0.85), 0 0 35px rgba(255, 42, 109, 0.2);
            transform: scale(0.9) translateY(20px);
            transition: transform 0.45s cubic-bezier(0.22, 1, 0.36, 1);
        }
        .extra-modal.open .letter-box {
            transform: scale(1) translateY(0);
        }
        .letter-badge {
            display: inline-block;
            font-size: 0.72rem;
            letter-spacing: 2px;
            text-transform: uppercase;
            color: #ff8fa3;
            margin-bottom: 10px;
        }
        .letter-box h3 {
            font-size: 1.5rem;
            margin-bottom: 16px;
            background: linear-gradient(90deg, #fff, #ffb3c1);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
        }
        .letter-text {
            font-size: 1rem;
            line-height: 1.65;
            color: #f3dfe6;
            min-height: 120px;
            margin-bottom: 24px;
            text-align: left;
            background: rgba(255, 255, 255, 0.03);
            padding: 18px;
            border-radius: 18px;
            border: 1px solid rgba(255, 143, 163, 0.15);
        }
        .chapters-grid {
            display: grid;
            grid-template-columns: repeat(4, 1fr);
            gap: 10px;
            margin-bottom: 22px;
        }
        .chap-jump-btn {
            background: rgba(255, 42, 109, 0.14);
            border: 1px solid rgba(255, 117, 143, 0.3);
            color: #ffb3c1;
            padding: 10px 0;
            border-radius: 14px;
            font-weight: 700;
            font-size: 0.9rem;
            cursor: pointer;
            transition: all 0.2s;
        }
        .chap-jump-btn:hover {
            background: #ff2a6d;
            color: #fff;
            transform: scale(1.06);
        }
        .modal-close {
            background: linear-gradient(45deg, #ff2a6d, #ff758f);
            border: none;
            color: #fff;
            padding: 11px 28px;
            border-radius: 50px;
            font-weight: 700;
            cursor: pointer;
            transition: transform 0.2s;
        }
        .modal-close:hover { transform: scale(1.05); }

        @media (max-width: 480px) {
            .extra-dock { bottom: 16px; left: 16px; }
            .dock-pill span { display: none; }
            .dock-pill { padding: 12px; }
        }
    `;
    document.head.appendChild(style);

    // 2. Показываем нижнюю панель после старта истории
    const startBtn = document.getElementById("startBtn");
    if (startBtn) {
        startBtn.addEventListener("click", () => {
            setTimeout(() => document.body.classList.add("story-started"), 3400);
        });
    }

    // 3. Создаём кнопки в левом нижнем углу
    const dock = document.createElement("div");
    dock.className = "extra-dock";
    dock.innerHTML = `
        <button class="dock-pill" id="openLetterBtn" type="button" title="Тайное письмо">
            <svg viewBox="0 0 24 24"><path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/></svg>
            <span>Тайное письмо</span>
        </button>
        <button class="dock-pill" id="openMenuBtn" type="button" title="Все 20 глав">
            <svg viewBox="0 0 24 24"><path d="M3 13h2v-2H3v2zm0 4h2v-2H3v2zm0-8h2V7H3v2zm4 4h14v-2H7v2zm0 4h14v-2H7v2zM7 7v2h14V7H7z"/></svg>
            <span>Главы</span>
        </button>
    `;
    document.body.appendChild(dock);

    // 4. Модалка для Тайного письма
    const letterModal = document.createElement("div");
    letterModal.className = "extra-modal";
    letterModal.innerHTML = `
        <div class="letter-box">
            <span class="letter-badge">СЕКРЕТНОЕ ПОСЛАНИЕ</span>
            <h3>Для моей Малышки ❤️</h3>
            <div class="letter-text" id="secretLetterBody"></div>
            <button class="modal-close" id="closeLetterBtn" type="button">Закрыть конверт</button>
        </div>
    `;
    document.body.appendChild(letterModal);

    // 5. Модалка для быстрого выбора любой из 20 глав
    const menuModal = document.createElement("div");
    menuModal.className = "extra-modal";
    let gridHtml = "";
    for (let i = 1; i <= 20; i++) {
        gridHtml += `<button class="chap-jump-btn" data-idx="${i - 1}" type="button">${i < 10 ? "0" + i : i}</button>`;
    }
    menuModal.innerHTML = `
        <div class="letter-box">
            <span class="letter-badge">НАВИГАЦИЯ</span>
            <h3>Выбери главу</h3>
            <div class="chapters-grid">${gridHtml}</div>
            <button class="modal-close" id="closeMenuBtn" type="button">Закрыть</button>
        </div>
    `;
    document.body.appendChild(menuModal);

    // 6. Логика печатной машинки для письма
    const secretMessage = "Малышка, если ты открыла этот конверт, знай: я очень скучаю по тебе. Каждый день без тебя тянется дольше обычного, но мысль о нашей встрече греет меня сильнее всего на свете. Береги себя, моя девочка. Твой Кирилл ❤️";
    let typingTimer = null;

    document.getElementById("openLetterBtn").addEventListener("click", () => {
        letterModal.classList.add("open");
        const bodyEl = document.getElementById("secretLetterBody");
        bodyEl.textContent = "";
        clearInterval(typingTimer);
        let idx = 0;
        typingTimer = setInterval(() => {
            bodyEl.textContent += secretMessage[idx];
            idx++;
            if (idx >= secretMessage.length) clearInterval(typingTimer);
        }, 32);
    });

    document.getElementById("closeLetterBtn").addEventListener("click", () => {
        letterModal.classList.remove("open");
        clearInterval(typingTimer);
    });

    // 7. Логика быстрого перехода к главе
    document.getElementById("openMenuBtn").addEventListener("click", () => {
        menuModal.classList.add("open");
    });

    document.getElementById("closeMenuBtn").addEventListener("click", () => {
        menuModal.classList.remove("open");
    });

    menuModal.querySelectorAll(".chap-jump-btn").forEach(btn => {
        btn.addEventListener("click", () => {
            const targetIdx = parseInt(btn.getAttribute("data-idx"), 10);
            menuModal.classList.remove("open");
            if (typeof goToSlide === "function") {
                goToSlide(targetIdx);
            }
        });
    });
})();
