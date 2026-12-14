(function () {
    let startY = 0;
    let isDragging = false;

    function canSwipe(target) {
        // Не перелистываем главы, если открыто любое модальное окно или Настя печатает текст
        if (target.closest("input, textarea, button, .extra-modal.open, .blitz-overlay.open, .radar-modal.open, .scan-overlay.open, .kiss-overlay.open")) {
            return false;
        }
        const startScreen = document.getElementById("startScreen");
        return startScreen && startScreen.classList.contains("fade-out");
    }

    function goNext() {
        const nextBtn = document.getElementById("nextBtn");
        if (nextBtn) nextBtn.click();
    }

    function goPrev() {
        const prevBtn = document.getElementById("prevBtn");
        if (prevBtn) prevBtn.click();
    }

    // Взмах пальцем (сенсорный экран)
    window.addEventListener("touchstart", (e) => {
        if (!canSwipe(e.target)) return;
        startY = e.touches[0].clientY;
    }, { passive: true });

    window.addEventListener("touchend", (e) => {
        if (!startY || !canSwipe(e.target)) return;
        const diffY = startY - e.changedTouches[0].clientY;
        if (Math.abs(diffY) > 45) {
            if (diffY > 0) goNext(); // Взмах вверх -> следующая глава
            else goPrev();           // Взмах вниз -> предыдущая глава
        }
        startY = 0;
    }, { passive: true });

    // Взмах мышкой на ПК (зажал ЛКМ и потянул вверх/вниз)
    window.addEventListener("mousedown", (e) => {
        if (e.button !== 0 || !canSwipe(e.target)) return;
        startY = e.clientY;
        isDragging = true;
    });

    window.addEventListener("mouseup", (e) => {
        if (!isDragging) return;
        isDragging = false;
        const diffY = startY - e.clientY;
        if (Math.abs(diffY) > 50) {
            if (diffY > 0) goNext(); // Потянул мышкой вверх -> следующая глава
            else goPrev();           // Потянул мышкой вниз -> предыдущая глава
        }
        startY = 0;
    });
})();
