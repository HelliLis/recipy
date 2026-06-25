console.log("JS працює");

// =====================
// SCORE SYSTEM
// =====================
let scores = {
    gnocchi: 0,
    spaghetti: 0,
    sandwiches: 0,
    rice: 0,
    brie: 0,
    potato: 0,
    syrnyky: 0,
    chops: 0
};

let found = {
    tomato: false,
    cheese: false,
    fish: false,
    chicken: false
};

let firstFound = null;
let tiedWinners = [];

// =====================
// SCREEN SWITCH
// =====================
function show(id) {

    const screens = document.querySelectorAll(".screen");

    screens.forEach(s => s.classList.remove("active"));

    const target = document.getElementById(id);

    if (!target) {
        console.log("Екран не знайдено:", id);
        return;
    }

    target.classList.add("active");
}

// =====================
// START BUTTONS
// =====================
document.getElementById("start-btn").onclick = function () {
    show("section1");
};

document.getElementById("refuse-btn").onclick = function () {
    show("error-screen");

    setTimeout(() => {
        show("start-screen");
    }, 1500);
};

// =====================
// SECTION 1
// =====================
function answer(choice) {

    if (choice === "bed") {
        scores.sandwiches++;
        scores.chops++;
    }

    if (choice === "shower") {
        scores.rice++;
        scores.syrnyky++;
    }

    if (choice === "phone") {
        scores.brie++;
        scores.spaghetti++;
    }

    if (choice === "pc") {
        scores.gnocchi++;
        scores.potato++;
    }

    show("section2");
}

// =====================
// SECTION 2
// =====================
function pickCharacter(char) {

    // score як і було
    if (char === "pomni") {
        scores.gnocchi++;
        scores.syrnyky++;
    }

    if (char === "jax") {
        scores.rice++;
        scores.sandwiches++;
    }

    if (char === "ragatha") {
        scores.brie++;
        scores.potato++;
    }

    if (char === "kinger") {
        scores.chops++;
        scores.spaghetti++;
    }
    const characterImages = {
    pomni: "pomni.png",
    jax: "jax.png",
    ragatha: "ragatha.png",
    kinger: "kinger.png"
};

    // 👉 ПОКАЗ КАРТИНКИ
    const preview = document.getElementById("character-preview");
    const img = document.getElementById("preview-img");

    img.src = characterImages[char];
    preview.classList.add("show");

    // ховаємо через 1.5 сек
    setTimeout(() => {
        preview.classList.remove("show");
    }, 1500);

    show("section3");
}

// =====================
// SECTION 3
// =====================
// =====================
// SECTION 3
// =====================
function fridge(item) {

    if (item === "cheese") {
        scores.syrnyky++;
        scores.brie++;
    }

    if (item === "potato") {
        scores.potato++;
        scores.chops++;
    }

    if (item === "salmon") {
        scores.spaghetti++;
        scores.gnocchi++;
    }

    if (item === "sausage") {
        scores.sandwiches++;
        scores.rice++;
    }

    show("section4");
}

// =====================
// SECTION 4 - FIND ITEMS
// =====================
function findItem(item) {

    if (found[item]) return;

    found[item] = true;

    const obj = document.querySelector("." + item);

    if (obj) {
        obj.style.opacity = "0.3";
        obj.style.pointerEvents = "none";
    }

    if (firstFound === null) {
        firstFound = item;
    }

    updateFound();
}

function updateFound() {

    let count = Object.values(found).filter(v => v).length;

    document.getElementById("foundText").innerText =
        `Знайдено: ${count} / 4`;

    // бонус за перший знайдений
    if (firstFound === "tomato") {
        scores.spaghetti++;
        scores.brie++;
    }

    if (firstFound === "cheese") {
        scores.syrnyky++;
        scores.brie++;
    }

    if (firstFound === "fish") {
        scores.spaghetti++;
        scores.gnocchi++;
    }

    if (firstFound === "chicken") {
        scores.sandwiches++;
        scores.rice++;
    }

    // 🔥 ПЕРЕХІД ДАЛІ
    if (count === 4) {
        show("section5");
    }
}

// =====================
// SECTION 5 - FINAL CHOICE
// =====================
function finalChoice(type) {
    

    if (type === "cook") {
        scores.sandwiches++;
        scores.chops++;
    }

    if (type === "delivery") {
        scores.rice++;
        scores.spaghetti++;
    }

    if (type === "restaurant") {
        scores.brie++;
        scores.potato++;
    }

    if (type === "weird") {
    scores.syrnyky++;
    scores.potato++;

    showWarningAndContinue();
    return;
}
    if (type === "cook") {
    scores.sandwiches++;
    scores.chops++;

    // якщо в грі був акцент на gnocchi → бонус
    scores.gnocchi += 1;
}

    calculateResult();
}

// =====================
// RESULT LOGIC
// =====================
function calculateResult() {

    let max = Math.max(...Object.values(scores));

    let winners = Object.keys(scores).filter(k => scores[k] === max);

    if (winners.length === 1) {
        showResult(winners[0]);
        return;
    }

    showTieBreaker(winners);
}

function showTieBreaker(winners) {

    tiedWinners = winners;

    show("final-screen");
    document.getElementById("recipe-link").style.display = "none";

    document.getElementById("result-title").innerText = "НІЧИЯ!";
    document.getElementById("result-text").innerText =
        "Що з'їж на десерт? (#^.^#)";

    document.getElementById("tie-breaker").style.display = "block";
}

function tiePick(choice) {

    let winner = tiedWinners[Math.floor(Math.random() * tiedWinners.length)];

    document.getElementById("tie-breaker").style.display = "none";

    showResult(winner);
}

function showResult(food) {

    show("final-screen");

    const result = recipes[food];

    document.getElementById("tie-breaker").style.display = "none";
    document.getElementById("recipe-link").style.display = "none";

    document.getElementById("result-title").innerText =
        "Твоя страва: " + result.title;

    document.getElementById("result-text").innerText =
        "Експертна думка: " + result.text;

    if (food === "gnocchi") {
        document.getElementById("gnocchi-modal").style.display = "block";
        return;
    }

    const linkBtn = document.getElementById("recipe-link");

    linkBtn.href = result.link;
    linkBtn.style.display = "inline-block";
}
function gnocchiFinal(type) {

    document.getElementById("gnocchi-modal").style.display = "none";

    document.getElementById("result-title").innerText =
        "Твоя страва: Ньокі з вершками і томатами";

    document.getElementById("result-text").innerText =
        recipes.gnocchi.text;

    const linkBtn = document.getElementById("recipe-link");

    linkBtn.href = recipes.gnocchi.link;
    linkBtn.style.display = "inline-block";
}
const recipes = {
     gnocchi: {
        title: "Ньокі з вершками і томатами （＾＿−）",
        text: "О,це мій улюблений рецепт! В нас багато спільного.........",
        link: "https://docs.google.com/document/d/1GbDzuQwEMpRRPaz9MtACffF5KEcCbmWFBhmJEb9e1Bg/edit?usp=sharing"
    },

    spaghetti: {
        title: "Спагеті з червоною рибою (^_−)☆",
        text: "Для аристократів, вищої ланки, тих, хто любить життя",
        link: "https://docs.google.com/document/d/1h9X2Lj6OV7TOqlaM-SlBKWkaY89LMr8exf2N3jdq4eI/edit?usp=sharing"
    },

    sandwiches: {
        title: "Гарячі бутерброди (‘-’*)",
        text: "А ти знаєш толк в смачних стравах!",
        link: "https://docs.google.com/document/d/1OPqm_HtAI5R4jmq9n4AbxpVAcGFPIUUs_O8X4Jbqh4s/edit?usp=sharing"
    },

    rice: {
        title: "Рис з куркою по-азійськи(*´∀`*)",
        text: "Чесно? Ніколи не готувала. Але ти зможеш!",
        link: "https://docs.google.com/document/d/1UcjMO9DpYR4GbDzJXrrQqvlMpuIjmDU2LgBCszlh12o/edit?usp=sharing"
    },

    brie: {
        title: "Сир брі з сухариками ～(^з^)-☆",
        text: "Це прекрасн - тут і додати нічого!",
        link: "https://docs.google.com/document/d/19ipVoDQUrH96DmcDu9UYfNffLwR14Z-56Y8nt_VK1dg/edit?usp=sharing"
    },

    potato: {
        title: "Картопля з м’ясом і овочами (ღ˘⌣˘ღ)",
        text: "Те що би я їла 24/7",
        link: "https://docs.google.com/document/d/1xrE7ZIu-Tgr2T3zxOKMmYq56wn9AoI4W-vZIKTCHKTc/edit?usp=sharing"
    },

    syrnyky: {
        title: "Сирники	o (◡‿◡✿)",
        text: "Ніжний смаколик (як ти)",
        link: "https://docs.google.com/document/d/1faejG57IECGU4-ShZYF3kchMPlrVdWCaj3WpSY5jXG4/edit?usp=sharing"
    },

    chops: {
        title: "Відбивні з пюре (=^‥^=)",
        text: "База, яку треба вміти готувати",
        link: "https://docs.google.com/document/d/1D7XwSAjswuxciFMc7_kKrvfJpr3rRdE_d90cZWG4Wik/edit?usp=sharing"
    },
};
function createStar() {
    const star = document.createElement("div");
    star.classList.add("star");

    star.style.left = Math.random() * window.innerWidth + "px";
    star.style.animationDuration = (3 + Math.random() * 5) + "s";

    document.getElementById("stars-container").appendChild(star);

    setTimeout(() => star.remove(), 8000);
}

setInterval(createStar, 300);

// постійний дощ зірок
setInterval(createStar, 300);
document.addEventListener("DOMContentLoaded", () => {

    const music = document.getElementById("bg-music");
    const btn = document.getElementById("music-btn");

    let isPlaying = false;

    if (!music || !btn) {
        console.log("❌ Музика або кнопка не знайдені в HTML");
        return;
    }

    btn.onclick = function () {
        if (!isPlaying) {
            music.play();
            btn.innerText = "🔊 Music";
        } else {
            music.pause();
            btn.innerText = "🔇 Music";
        }

        isPlaying = !isPlaying;
    };

});
function showWarningAndContinue() {

    const toast = document.getElementById("warning-toast");

    toast.innerText = "ти серйозно?...........(-’๏_๏’-)";

    toast.style.opacity = "1";
    toast.style.transform = "translateY(0)";

    setTimeout(() => {
        toast.style.opacity = "0";
        toast.style.transform = "translateY(20px)";

        setTimeout(() => {
            calculateResult();
        }, 300);

    }, 2000);
}
function easterEgg() {

    const star = document.getElementById("easter-star");

    if (!star) return;

    star.style.display = "none";

    showAchievement("🎖️ Ти знайшов ачівку. Розумничка!");
}

 
function secretTongue() {

    const stac = document.getElementById("secret-tongue");

    if (!stac) return;

    stac.style.display = "none";

    showAchievement("Ну Максим... не балуйся(ーー;)");
}

console.log("secretTongue exists:", typeof window.secretTongue);
function showAchievement(text) {

    const acc = document.getElementById("achievement");

    acc.innerText = text;
    acc.style.display = "block";
    acc.style.opacity = "1";
    acc.style.transform = "translateY(0)";

    clearTimeout(window._achTimeout);

    window._achTimeout = setTimeout(() => {
        acc.style.opacity = "0";
        acc.style.transform = "translateY(20px)";
    }, 2500);
}
function showAchievement(text) {

    const acc = document.getElementById("achievement");

    if (!acc) return;

    acc.innerText = text;
    acc.style.display = "block";
    acc.style.opacity = "1";
    acc.style.transform = "translateY(0)";

    clearTimeout(window._achTimeout);

    window._achTimeout = setTimeout(() => {
        acc.style.opacity = "0";
        acc.style.transform = "translateY(20px)";
    }, 2500);
}
// =====================
// СЕКРЕТНИЙ ТОМАТ (ВЕЛИКДЕНКА)
// =====================
function tomatoEgg() {
    const tomatoEmoji = document.getElementById("secret-tomato");
    
    if (!tomatoEmoji) return;
    
    // Ховаємо томат після кліку
    tomatoEmoji.style.display = "none";
    
    // Викликаємо твою стандартну ачівку
    showAchievement("Хіх, це не той томат!!!!");
}
const characterImages = {
    pomni: "img/pomni.png",
    jax: "img/jax.png",
    ragatha: "img/ragatha.png",
    kinger: "img/kinger.png"
};
document.getElementById("restart-btn").onclick = function () {

    // скидаємо бали
    scores = {
        gnocchi: 0,
        spaghetti: 0,
        sandwiches: 0,
        rice: 0,
        brie: 0,
        potato: 0,
        syrnyky: 0,
        chops: 0
    };

    found = {
        tomato: false,
        cheese: false,
        fish: false,
        chicken: false
    };

    firstFound = null;
    tiedWinners = [];

    // ховаємо всі модалки
    document.getElementById("gnocchi-modal").style.display = "none";
    document.getElementById("tie-breaker").style.display = "none";
    document.getElementById("recipe-link").style.display = "none";
    document.getElementById("restart-btn").onclick = function () {
    location.reload();
};

    // повертаємось на старт
    show("start-screen");
};
window.addEventListener("DOMContentLoaded", () => {
    const foundText = document.getElementById("foundText");
    if (foundText) {
        foundText.innerText = "Знайдено: 0 / 4";
    }
});
