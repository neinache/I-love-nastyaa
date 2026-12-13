(function () {
    const WEB3FORMS_KEY = "67ac640d-1451-4bc6-acd3-b9907433b2ba";
    const API_ENDPOINT = ["https://", "api.", "web3forms.com", "/submit"].join("");

    const wishes = [
        { id: "w1", title: "Бесконечные объятия", desc: "С первой секунды встречи — обниму так крепко, что не захочется отпускать." },
        { id: "w2", title: "Прогулка за руку до ночи", desc: "Долгая вечерняя прогулка только вдвоём, без телефонов и лишней суеты." },
        { id: "w3", title: "Кино-вечер под одним пледом", desc: "Выбираешь любой фильм, а я отвечаю за уют, тепло и твой комфорт." },
        { id: "w4", title: "Разговор до самого рассвета", desc: "Болтаем обо всём на свете всю ночь напролёт, сколько бы ни было времени." },
        { id: "w5", title: "Расслабляющий массаж", desc: "Сниму всю усталость после тяжёлого дня и окружу максимальной заботой." },
        { id: "w6", title: "Любая твоя задумка", desc: "Загадай любое простое желание или просьбу — я сделаю всё, что в моих силах." }
    ];

    const style = document.createElement("style");
    style.textContent = `
        .wish-top-pill {
            display: flex;
            align-items: center;
            gap: 6px;
            background: linear-gradient(135deg, rgba(255, 42, 109, 0.28), rgba(131, 56, 236, 0.25));
            border: 1px solid rgba(255, 117, 143, 0.55);
            color: #fff;
            padding: 6px 14px;
            border-radius: 50px;
            font-size: 0.78rem;
            font-weight: 700;
            letter-spacing: 0.5px;
            cursor: pointer;
            box-shadow: 0 0 15px rgba(255, 42, 109, 0.3);
            transition: all 0.25s ease;
        }
        .wish-top-pill svg {
            width: 14px;
            height: 14px;
            fill: #ff8fa3;
            transition: transform 0.3s ease;
        }
        .wish-top-pill:hover {
            background: linear-gradient(135deg, #ff2a6d, #ff758f);
            transform: scale(1.05);
            box-shadow: 0 0 22px rgba(255, 42, 109, 0.75);
        }
        .wish-top-pill:hover svg {
            fill: #fff;
            transform: rotate(20deg) scale(1.15);
        }

        .wishes-modal-box {
            max-width: 540px;
            width: 100%;
            max-height: 88vh;
            overflow-y: auto;
            scrollbar-width: none;
        }
        .wishes-modal-box::-webkit-scrollbar { display: none; }

        .wish-limit-bar {
            display: inline-flex;
            align-items: center;
            gap: 8px;
            background: rgba(255, 42, 109, 0.14);
            border: 1px solid rgba(255, 117, 143, 0.35);
            padding: 6px 16px;
            border-radius: 30px;
            font-size: 0.82rem;
            font-weight: 700;
            color: #ffb3c1;
            margin-bottom: 18px;
        }
        .wish-limit-bar.done {
            background: rgba(0, 245, 212, 0.12);
            border-color: rgba(0, 245, 212, 0.45);
            color: #00f5d4;
        }

        .wishes-grid {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 12px;
            margin-bottom: 22px;
            text-align: left;
        }

        .wish-card {
            position: relative;
            background: linear-gradient(150deg, rgba(36, 11, 44, 0.9), rgba(14, 4, 20, 0.96));
            border: 1px solid rgba(255, 117, 143, 0.32);
            border-radius: 20px;
            padding: 16px;
            cursor: pointer;
            transition: all 0.3s cubic-bezier(0.22, 1, 0.36, 1);
            display: flex;
            flex-direction: column;
            justify-content: space-between;
        }

        .wish-card:not(.locked):not(.chosen):hover {
            transform: translateY(-3px);
            border-color: #ff4d6d;
            box-shadow: 0 10px 25px rgba(255, 42, 109, 0.25);
        }

        .wish-card h4 {
            font-size: 0.96rem;
            color: #fff;
            margin-bottom: 6px;
        }

        .wish-card p {
            font-size: 0.8rem;
            line-height: 1.45;
            color: #d8c2e0;
            margin-bottom: 12px;
        }

        .wish-tag {
            align-self: flex-start;
            font-size: 0.7rem;
            font-weight: 800;
            letter-spacing: 1px;
            text-transform: uppercase;
            color: #ff8fa3;
            background: rgba(255, 42, 109, 0.15);
            padding: 4px 11px;
            border-radius: 20px;
        }

        .wish-card.chosen {
            border-color: #00f5d4;
            background: linear-gradient(150deg, rgba(0, 245, 212, 0.15), rgba(18, 6, 26, 0.96));
            box-shadow: 0 0 25px rgba(0, 245, 212, 0.22);
        }
        .wish-card.chosen .wish-tag {
            background: #00f5d4;
            color: #05020a;
        }

        .wish-card.locked {
            opacity: 0.38;
            filter: grayscale(0.6);
            cursor: not-allowed;
            border-color: rgba(255, 255, 255, 0.1);
        }
        .wish-card.locked .wish-tag {
            background: rgba(255, 255, 255, 0.08);
            color: #9988a8;
        }

        .wish-footer-btns {
            display: flex;
            justify-content: center;
            gap: 10px;
            flex-wrap: wrap;
        }

        @media (max-width: 500px) {
            .wishes-grid { grid-template-columns: 1fr; }
            .wish-top-pill span { display: none; }
            .wish-top-pill { padding: 7px 10px; }
        }
    `;
    document.head.appendChild(style);
    function getChosenText(ids) {
        return ids.map((id, idx) => {
            const found = wishes.find(w => w.id === id);
            return `${idx + 1}. ${found ? found.title : id}`;
        }).join("\n");
    }

    async function sendWishesToKirill(ids, limitBarEl) {
        if (localStorage.getItem("nastya_wishes_sent") === "true") return;

        const chosenTitles = getChosenText(ids);
        limitBarEl.textContent = "Отправляю твой выбор Кириллу...";

        const formData = new FormData();
        formData.append("access_key", WEB3FORMS_KEY);
        formData.append("subject", "💌 Настя выбрала 2 желания на сайте!");
        formData.append("name", "Настя ❤️");
        formData.append(
            "message",
            "Выбранные желания Насти:\n\n" +
            chosenTitles +
            "\n\nДата отправки: " +
            new Date().toLocaleString("ru-RU")
        );

        try {
            const res = await fetch(API_ENDPOINT, {
                method: "POST",
                body: formData
            });
            const data = await res.json();
            if (data.success) {
                localStorage.setItem("nastya_wishes_sent", "true");
                limitBarEl.textContent = "Статус: Желания доставлены тебе на почту ❤️";
            } else {
                limitBarEl.textContent = "Ошибка: " + (data.message || "проверь ключ");
            }
        } catch (e) {
            limitBarEl.textContent = "Ошибка сети (открой сайт по ссылке GitHub/Netlify)";
        }
    }

    function mountTopWishButton() {
        const rightControls = document.querySelector(".right-controls");
        if (!rightControls) {
            setTimeout(mountTopWishButton, 300);
            return;
        }

        const pillBtn = document.createElement("button");
        pillBtn.className = "wish-top-pill";
        pillBtn.id = "openWishesBtn";
        pillBtn.type = "button";
        pillBtn.title = "Выбрать 2 желания";
        pillBtn.innerHTML = `
            <svg viewBox="0 0 24 24"><path d="M12 2L9.5 9.5 2 12l7.5 2.5L12 22l2.5-7.5L22 12l-7.5-2.5z"/></svg>
            <span id="topWishLabel">2 желания</span>
        `;

        rightControls.insertBefore(pillBtn, rightControls.firstChild);

        const modal = document.createElement("div");
        modal.className = "extra-modal";
        modal.innerHTML = `
            <div class="letter-box wishes-modal-box">
                <span class="letter-badge">ОСОБЫЙ ВЫБОР ДЛЯ НАСТИ</span>
                <h3>Загадай 2 желания</h3>
                <div class="wish-limit-bar" id="wishLimitBar">Осталось выбрать: 2 из 2</div>
                <div class="wishes-grid" id="wishesGrid"></div>
                <div class="wish-footer-btns">
                    <button class="modal-sec-btn" id="copyWishesBtn" type="button" style="display:none;">Скопировать выбор 📋</button>
                    <button class="modal-close" id="closeWishesBtn" type="button">Готово</button>
                </div>
            </div>
        `;
        document.body.appendChild(modal);

        const grid = document.getElementById("wishesGrid");
        const limitBar = document.getElementById("wishLimitBar");
        const topLabel = document.getElementById("topWishLabel");
        const copyBtn = document.getElementById("copyWishesBtn");

        let selectedIds = JSON.parse(localStorage.getItem("nastya_two_wishes") || "[]");
        if (!Array.isArray(selectedIds)) selectedIds = [];
        selectedIds = selectedIds.slice(0, 2);

        function updateUI() {
            const count = selectedIds.length;
            const left = 2 - count;

            if (left > 0) {
                limitBar.textContent = `Осталось выбрать: ${left} из 2`;
                limitBar.classList.remove("done");
                topLabel.textContent = `${left} желания`;
                copyBtn.style.display = "none";
            } else {
                const alreadySent = localStorage.getItem("nastya_wishes_sent") === "true";
                limitBar.textContent = alreadySent
                    ? "Выбрано 2 из 2 — доставлено Кириллу ❤️"
                    : "Выбрано 2 из 2 — обязательно исполню ❤️";
                limitBar.classList.add("done");
                topLabel.textContent = "Желания выбраны ✓";
                copyBtn.style.display = "inline-block";
            }

            grid.innerHTML = wishes.map(w => {
                const isChosen = selectedIds.includes(w.id);
                const isLocked = !isChosen && count >= 2;
                let tagText = "Выбрать";
                if (isChosen) tagText = "Выбрано ✓";
                else if (isLocked) tagText = "Недоступно";

                return `
                    <div class="wish-card ${isChosen ? 'chosen' : ''} ${isLocked ? 'locked' : ''}" data-id="${w.id}">
                        <div>
                            <h4>${w.title}</h4>
                            <p>${w.desc}</p>
                        </div>
                        <span class="wish-tag">${tagText}</span>
                    </div>
                `;
            }).join("");

            grid.querySelectorAll(".wish-card").forEach(card => {
                card.addEventListener("click", () => {
                    const id = card.getAttribute("data-id");
                    if (selectedIds.includes(id) || selectedIds.length >= 2) return;

                    selectedIds.push(id);
                    localStorage.setItem("nastya_two_wishes", JSON.stringify(selectedIds));
                    updateUI();

                    if (typeof burstHearts === "function") {
                        burstHearts(selectedIds.length === 2 ? 32 : 16);
                    }

                    if (selectedIds.length === 2) {
                        sendWishesToKirill(selectedIds, limitBar);
                    }
                });
            });
        }

        copyBtn.addEventListener("click", () => {
            const textToCopy = `Кирилл, я выбрала свои 2 желания ❤️:\n${getChosenText(selectedIds)}`;
            navigator.clipboard.writeText(textToCopy).then(() => {
                copyBtn.textContent = "Скопировано! Отправь Кириллу ✓";
                setTimeout(() => { copyBtn.textContent = "Скопировать выбор 📋"; }, 2500);
            });
        });

        updateUI();

        pillBtn.addEventListener("click", () => modal.classList.add("open"));
        document.getElementById("closeWishesBtn").addEventListener("click", () => modal.classList.remove("open"));
    }

    mountTopWishButton();
})();
