const SECRET_WORD = "love";
const MORSE_LOVE = ".-..---...-.";
const DASH_THRESHOLD_MS = 210;
const MOVE_CANCEL_PX = 12;
const IMAGE_BASE_PATH = "../assets/images/halloffame/";

const HALL_OF_FAME = [
    { name: "lemonvally", image: "lemonvally.png", url: "https://lemonsinthevalleys.straw.page/", hearts: true },
    { name: "avi", image: "avi.png" },
    { name: "andrea", image: "andrea.jpeg" },
    { name: "clarise", image: "clarise.jpg", url: "https://youtu.be/Y8l9u6ot-Oc?si=mXBr8srqCGCXBUuQ" },
    { name: "potassium", image: "potassium.png", url: "https://www.instagram.com/potassium445/" },
    { name: "xiao yi", image: "xiaoyi.jpeg" },
    { name: "SMB", image: "smb.png", url: "https://smb-bio.carrd.co/" },
    { name: "ItsLJcool", variant: "lj", url: "https://www.youtube.com/@ItsLJcool" },
    { name: "phoenix", image: "phoenix.png" },
    { name: "ol1ve", image: "ol1ve.png", url: "https://www.instagram.com/olioliverrrrrrrrrr?gwpx=MWEzZ2t2ODZ3cXE5Yg==" },
    { name: "zoeyy_twy", image: "zoeyy_twy.png", url: "https://www.instagram.com/sgxrberu?hvrq=MXV3MHRhdDM1bGltOA==" },
    { name: "pyrax", image: "pyrax.png" },
    { name: "dumeyhehe", image: "dumeyhehe.png", url: "https://www.instagram.com/dumeyhehe/" },
];

const appendWindow = (buffer, next, maxLength) => (buffer + next).slice(-maxLength);

const createHeartElement = (positionClass) => {
    const heart = document.createElement("span");
    heart.className = `heart ${positionClass}`;
    heart.setAttribute("aria-hidden", "true");
    return heart;
};

const createCardElement = (entry) => {
    const isLink = Boolean(entry.url);
    const card = document.createElement(isLink ? "a" : "div");
    card.className = "name-card";

    if (isLink) {
        card.href = entry.url;
        card.target = "_blank";
        card.rel = "noopener noreferrer";
    }

    if (entry.variant === "lj") {
        card.id = "lj";
    }

    const thumb = document.createElement("div");
    thumb.className = "name-card-thumb";

    if (entry.hearts) {
        thumb.append(createHeartElement("heart-tl"));
    }

    if (entry.variant === "lj") {
        thumb.setAttribute("role", "img");
        thumb.setAttribute("aria-label", entry.name.toLowerCase());
    } else {
        const img = document.createElement("img");
        img.src = `${IMAGE_BASE_PATH}${entry.image}`;
        img.alt = entry.alt || entry.name;
        thumb.append(img);
    }

    if (entry.hearts) {
        thumb.append(createHeartElement("heart-br"));
    }

    const label = document.createElement("span");
    label.className = "name-card-label";
    label.textContent = entry.name;

    card.append(thumb, label);
    return card;
};

const cardList = document.getElementById("card-list");
const cards = HALL_OF_FAME.map(createCardElement);
const heartCards = cards.filter((card) => card.querySelector(".heart"));

if (cardList) {
    cardList.append(...cards);
}

let typedBuffer = "";
let morseBuffer = "";
let loveUnlocked = false;
let activePress = null;

// --- Heart Animation Control ---
const playHeartState = (card, addClass, removeClass) => {
    if (!loveUnlocked) {
        return;
    }

    const hearts = card.querySelectorAll(".heart");
    if (!hearts.length) {
        return;
    }

    card.classList.remove(removeClass, addClass);
    hearts.forEach((heart) => {
        void heart.offsetWidth;
    });
    card.classList.add(addClass);
};

const unlockLove = (isTouchUnlock) => {
    if (loveUnlocked) {
        return;
    }

    loveUnlocked = true;
    document.body.classList.add("love-unlocked");

    if (isTouchUnlock) {
        document.body.classList.add("is-mobile-revealed");
        heartCards.forEach((card) => {
            playHeartState(card, "is-entering", "is-leaving");
        });
        return;
    }

    heartCards.forEach((card) => {
        if (card.matches(":hover")) {
            playHeartState(card, "is-entering", "is-leaving");
        }
    });
};

heartCards.forEach((card) => {
    card.addEventListener("pointerenter", (event) => {
        if (event.pointerType === "touch") {
            return;
        }
        playHeartState(card, "is-entering", "is-leaving");
    });

    card.addEventListener("pointerleave", (event) => {
        if (event.pointerType === "touch" || document.body.classList.contains("is-mobile-revealed")) {
            return;
        }
        playHeartState(card, "is-leaving", "is-entering");
    });
});

const handlePointerDown = (event) => {
    if (loveUnlocked || event.pointerType !== "touch") {
        return;
    }

    if (event.target instanceof Element && event.target.closest(".name-card")) {
        return;
    }

    activePress = {
        pointerId: event.pointerId,
        startX: event.clientX,
        startY: event.clientY,
        startTime: performance.now(),
        cancelled: false,
    };
};

const handlePointerMove = (event) => {
    if (!activePress || event.pointerId !== activePress.pointerId) {
        return;
    }

    const dx = event.clientX - activePress.startX;
    const dy = event.clientY - activePress.startY;
    if (Math.hypot(dx, dy) > MOVE_CANCEL_PX) {
        activePress.cancelled = true;
    }
};

const handlePointerUp = (event) => {
    if (!activePress || event.pointerId !== activePress.pointerId) {
        return;
    }

    const press = activePress;
    activePress = null;

    if (press.cancelled || loveUnlocked) {
        return;
    }

    const duration = performance.now() - press.startTime;
    const symbol = duration >= DASH_THRESHOLD_MS ? "-" : ".";
    morseBuffer = appendWindow(morseBuffer, symbol, MORSE_LOVE.length);

    if (morseBuffer === MORSE_LOVE) {
        unlockLove(true);
    }
};

document.addEventListener("pointerdown", handlePointerDown);
document.addEventListener("pointermove", handlePointerMove);
document.addEventListener("pointerup", handlePointerUp);
document.addEventListener("pointercancel", () => {
    activePress = null;
});

document.addEventListener("keydown", (event) => {
    const target = event.target;
    const isTypingField =
        target instanceof HTMLElement &&
        (target.tagName === "INPUT" ||
            target.tagName === "TEXTAREA" ||
            target.isContentEditable);

    if (isTypingField || event.metaKey || event.ctrlKey || event.altKey) {
        return;
    }

    if (event.key.length !== 1) {
        return;
    }

    typedBuffer = appendWindow(typedBuffer, event.key.toLowerCase(), SECRET_WORD.length);

    if (!loveUnlocked && typedBuffer === SECRET_WORD) {
        unlockLove(false);
    }
});
