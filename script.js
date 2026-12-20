
"use strict";

// ======================================
// MACHINE DATA
// ======================================

const machines = {

    // CHRISTMAS SPIN
    christmas: {
        title: "🎄 CHRISTMAS SPIN",
        items: [
            ["2x Cash Multi (30m)", 30],
            ["2x Gem Boost (30m)", 27],
            ["Stack of Cash", 25],
            ["Gingerbread Base (24h)", 5],
            ["100 Cookies", 5],
            ["Snowman Trait Event (5m)", 4],
            ["Gingerbread Waves ×3 (5m)", 3],
            ["+1 Machine Luck Boost", 1]
        ]
    },

    // ADMIN MACHINE
    admin: {
        title: "⚡ ADMIN MACHINE · GUARANTEED SECRET / ETERNAL",
        items: [
            ["Spaghetti Tualetti", 8, "Secret"],
            ["Wreckspire Roller", 8, "Secret"],
            ["Serpientare Baturo", 8, "Secret"],
            ["Cornzilla", 8, "Secret"],
            ["Alligarto Alligarto", 7, "Secret"],
            ["Scarabella", 7, "Secret"],
            ["Disco Roller", 7, "Secret"],
            ["Cannelloni Dragoni", 7, "Secret"],

            ["Pavonaccio", 7, "Eternal"],
            ["Vulturino Skeletono", 6, "Eternal"],
            ["Din Doni Gongoni", 5, "Eternal"],
            ["Kitsunaura", 4, "Eternal"],
            ["El Crunchador", 3, "Eternal"],
            ["Gigalitraktos Spidorobos", 2, "Eternal"],
            ["Burguro dan Fryuro", 1, "Eternal"],
            ["Galaxio Astro", 1, "Eternal"],
            ["Arcangelo Mantisio", 1, "Eternal"],
            ["Salsicino Furiosino", 1, "Eternal"],
            ["Turbino Supremo", 1, "Eternal"],
            ["Garbagzilla", 0.9, "Eternal"],
            ["Celesto Tortello", 0.9, "Eternal"],
            ["Krabaracade", 0.9, "Eternal"],
            ["DiggoBlock", 0.9, "Eternal"],
            ["Fishini Mechinini", 0.7, "Eternal"],
            ["Buzz Buzzini Guardini", 0.5, "Eternal"],
            ["Sunculus Ferris", 0.5, "Eternal"],
            ["Kango Puncho", 0.5, "Eternal"],
            ["Cannone Maledettone", 0.5, "Eternal"],
            ["Lady Pegasina", 0.5, "Eternal"],
            ["Fumino Gearzino", 0.3, "Eternal"],
            ["Giraffzilla", 0.3, "Eternal"],
            ["Capitano Mortarino", 0.3, "Eternal"],
            ["Wreckzilla", 0.3, "Eternal"]
        ]
    },

    // ETERNAL BOXROT
    eternalBox: {
        title: "📦 ETERNAL BOXROT",
        items: [
            ["Vulturino Skeletono", 13, "Eternal"],
            ["Din Doni Gongoni", 10, "Eternal"],
            ["El Crunchador", 10, "Eternal"],
            ["Gigalitraktos Spidorobos", 10, "Eternal"],
            ["Burguro dan Fryuro", 10, "Eternal"],
            ["Kitsunaura", 8, "Eternal"],
            ["Arcangelo Mantisio", 7, "Eternal"],
            ["Salsicino Furiosino", 5, "Eternal"],
            ["Garbagzilla", 4, "Eternal"],
            ["Celesto Tortello", 4, "Eternal"],
            ["Krabaracade", 4, "Eternal"],
            ["Galaxio Astro", 2, "Eternal"],
            ["Turbino Supremo", 2, "Eternal"],
            ["DiggoBlock", 2, "Eternal"],
            ["Fishini Mechinini", 2, "Eternal"],
            ["Buzz Buzzini Guardini", 2, "Eternal"],
            ["Sunculus Ferris", 2, "Eternal"],
            ["Kango Puncho", 2, "Eternal"],
            ["Cannone Maledettone", 1, "Eternal"]
        ]
    },

    // INSANE ETERNAL BOXROT
    insaneBox: {
        title: "🔥 INSANE ETERNAL BOXROT",
        items: [
            ["Gigalitraktos Spidorobos", 10, "Eternal"],
            ["Burguro dan Fryuro", 9, "Eternal"],
            ["Arcangelo Mantisio", 8, "Eternal"],
            ["Salsicino Furiosino", 8, "Eternal"],
            ["Garbagzilla", 6, "Eternal"],
            ["Celesto Tortello", 6, "Eternal"],
            ["Krabaracade", 6, "Eternal"],
            ["DiggoBlock", 6, "Eternal"],
            ["Fishini Mechinini", 6, "Eternal"],
            ["Buzz Buzzini Guardini", 5, "Eternal"],
            ["Cannone Maledettone", 5, "Eternal"],
            ["Galaxio Astro", 4, "Eternal"],
            ["Sunculus Ferris", 4, "Eternal"],
            ["Kango Puncho", 4, "Eternal"],
            ["Turbino Supremo", 3, "Eternal"],
            ["Lady Pegasina", 3, "Eternal"],
            ["Fumino Gearzino", 2, "Eternal"],
            ["Giraffzilla", 2, "Eternal"],
            ["Wreckzilla", 1, "Eternal"],
            ["Ghostero Cavallero", 1, "Eternal"],
            ["Gladiagatto e Rattino", 0.5, "Eternal"],
            ["Vulkarion", 0.5, "Eternal"]
        ]
    }
};


// ======================================
// GLOBAL STATE
// ======================================

let current = "christmas";
let rotation = 0;
let busy = false;
let history = [];

const canvas = document.getElementById("wheel");
const ctx = canvas.getContext("2d");

const palette = [
    "#8058e8",
    "#287ebd",
    "#1b9c8a",
    "#d18a36",
    "#bb4f78",
    "#4966c9",
    "#8a55a9",
    "#368dba",
    "#c27b38",
    "#4a9a72"
];

function arr() {
    return machines[current].items;
}


// ======================================
// DRAW WHEEL
// ======================================

function draw() {

    const items = arr();
    const total = items.reduce((sum, item) => sum + item[1], 0);

    const cx = 450;
    const cy = 450;
    const radius = 425;

    ctx.clearRect(0, 0, 900, 900);

    // Outer circle
    ctx.beginPath();
    ctx.arc(cx, cy, radius + 10, 0, Math.PI * 2);
    ctx.fillStyle = "#d8c7ff";
    ctx.fill();

    let angle = -Math.PI / 2;

    items.forEach((item, index) => {

        const sweep = item[1] / total * Math.PI * 2;

        // Sector
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.arc(cx, cy, radius, angle, angle + sweep);
        ctx.closePath();

        ctx.fillStyle = palette[index % palette.length];
        ctx.fill();

        ctx.strokeStyle = "#10182a";
        ctx.lineWidth = 5;
        ctx.stroke();

        // Label
        ctx.save();

        ctx.translate(cx, cy);
        ctx.rotate(angle + sweep / 2);

        ctx.textAlign = "right";
        ctx.fillStyle = "#fff";
        ctx.shadowColor = "#0009";
        ctx.shadowBlur = 4;

        let label = item[0];

        if (label.length > 23) {
            label = label.slice(0, 21) + "…";
        }

        ctx.font = `800 ${
            items.length > 15 ? 16 :
            items.length > 8 ? 20 : 24
        }px system-ui`;

        ctx.fillText(label, radius - 20, 6);

        ctx.restore();

        angle += sweep;
    });

    // Outer border
    ctx.beginPath();
    ctx.arc(cx, cy, radius + 2, 0, Math.PI * 2);
    ctx.strokeStyle = "#f3eaff";
    ctx.lineWidth = 9;
    ctx.stroke();
}


// ======================================
// DROP RATES
// ======================================

function renderOdds() {

    const items = arr();
    const total = items.reduce((sum, item) => sum + item[1], 0);

    document.getElementById("odds").innerHTML =
        items.map(item => {

            const rarity = item[2] || "";

            return `
                <div class="odd">
                    <b>
                        ${item[0]}
                        ${rarity
                            ? `<span class="rarity ${rarity.toLowerCase()}">${rarity}</span>`
                            : ""
                        }
                    </b>
                    <span>${item[1]}%</span>
                </div>
            `;

        }).join("");

    document.getElementById("rateCount").textContent =
        `${items.length} rewards · total ${total}%`;
}


// ======================================
// WEIGHTED RANDOM PICK
// ======================================

function pick() {

    const items = arr();
    const total = items.reduce((sum, item) => sum + item[1], 0);

    let random = Math.random() * total;

    for (const item of items) {

        random -= item[1];

        if (random < 0) {
            return item;
        }
    }

    return items[items.length - 1];
}


// ======================================
// SHOW RESULT
// ======================================

function showResult(item) {

    const rarity = item[2] || "REWARD";

    document.getElementById("result").innerHTML = `
        <span class="small">YOU GOT</span>
        <strong>${item[0]}</strong>
        <span class="rarity ${rarity.toLowerCase()}">${rarity}</span>
    `;

    history.unshift(item[0]);
    history = history.slice(0, 8);

    document.getElementById("history").innerHTML =
        history.map(name =>
            `<span class="history-item">${name}</span>`
        ).join("");
}


// ======================================
// SPIN ANIMATION
// ======================================

function spin() {

    if (busy) return;

    const items = arr();

    if (!items.length) return;

    busy = true;

    const btn = document.getElementById("spinBtn");
    btn.disabled = true;

    // 1. Choose the winner by index.
    // The same index controls the wheel and result display.

    const total = items.reduce((sum, item) => sum + item[1], 0);

    let random = Math.random() * total;
    let winnerIndex = -1;

    for (let i = 0; i < items.length; i++) {

        random -= items[i][1];

        if (random < 0) {
            winnerIndex = i;
            break;
        }
    }

    if (winnerIndex === -1) {
        winnerIndex = items.length - 1;
    }

    const winner = items[winnerIndex];

    // 2. Calculate the winning sector's start angle.

    let sectorStart = -Math.PI / 2;

    for (let i = 0; i < winnerIndex; i++) {
        sectorStart += (items[i][1] / total) * Math.PI * 2;
    }

    const sectorSweep = (winner[1] / total) * Math.PI * 2;

    // 3. Pick a point safely inside the winning sector.

    const margin = Math.min(sectorSweep * 0.15, 0.025);
    const usableSweep = Math.max(0, sectorSweep - margin * 2);

    const winningAngle =
        sectorStart + margin + Math.random() * usableSweep;

    // 4. Align the winning point with the fixed pointer.

    const pointerAngle = -Math.PI / 2;
    const fullTurn = Math.PI * 2;

    const normalize = angle =>
        ((angle % fullTurn) + fullTurn) % fullTurn;

    const targetRotation = normalize(pointerAngle - winningAngle);
    const currentRotation = normalize(rotation);

    const alignment = normalize(targetRotation - currentRotation);

    // 7 to 9 full turns
    const extraTurns =
        fullTurn * (7 + Math.floor(Math.random() * 3));

    const from = rotation;
    const to = rotation + extraTurns + alignment;

    const duration = 5600;
    const startTime = performance.now();

    // 5. Animate
    function frame(now) {

        const progress = Math.min(1, (now - startTime) / duration);

        const eased = 1 - Math.pow(1 - progress, 5);

        const angle = from + (to - from) * eased;

        canvas.style.transform = `rotate(${angle}rad)`;

        if (progress < 1) {

            requestAnimationFrame(frame);

        } else {

            // Exact final angle
            rotation = targetRotation;

            canvas.style.transform = `rotate(${rotation}rad)`;

            // Same winner as the selected index
            showResult(winner);

            busy = false;
            btn.disabled = false;
        }
    }

    requestAnimationFrame(frame);
}


// ======================================
// MACHINE SELECTION
// ======================================

function setMachine(id) {

    current = id;

    rotation = 0;

    canvas.style.transform = "rotate(0rad)";

    document.getElementById("machineTitle").textContent =
        machines[id].title;

    document.getElementById("result").innerHTML = `
        <span class="small">WAITING FOR SPIN</span>
        <strong>Ready?</strong>
        <span class="rarity">GOOD LUCK</span>
    `;

    draw();
    renderOdds();

    document.querySelectorAll(".subtab").forEach(button => {
        button.classList.toggle(
            "active",
            button.dataset.machine === id
        );
    });
}


// ======================================
// NAVIGATION
// ======================================

function setGroup(group) {

    document.querySelectorAll(".tab").forEach(button => {

        button.classList.toggle(
            "active",
            button.dataset.group === group
        );

    });

    const subnav = document.getElementById("subnav");

    if (group === "boxrot") {

        subnav.classList.add("show");

        subnav.innerHTML = `
            <button class="subtab active" data-machine="eternalBox">
                Eternal BoxRot
            </button>

            <button class="subtab" data-machine="insaneBox">
                INSANE Eternal BoxRot
            </button>
        `;

        subnav.querySelectorAll("button").forEach(button => {

            button.onclick = () => {
                if (!busy) {
                    setMachine(button.dataset.machine);
                }
            };

        });

        setMachine(
            current === "insaneBox" ? "insaneBox" : "eternalBox"
        );

    } else {

        subnav.classList.remove("show");

        setMachine(group);
    }
}


// ======================================
// BUTTON EVENTS
// ======================================

document.querySelectorAll(".tab").forEach(button => {

    button.onclick = () => {

        if (!busy) {
            setGroup(button.dataset.group);
        }

    };

});

document.getElementById("spinBtn").onclick = spin;

document.getElementById("resetBtn").onclick = () => {

    if (busy) return;

    rotation = 0;

    canvas.style.transform = "rotate(0rad)";

    document.getElementById("result").innerHTML = `
        <span class="small">WAITING FOR SPIN</span>
        <strong>Ready?</strong>
        <span class="rarity">GOOD LUCK</span>
    `;
};


// ======================================
// INITIALIZE
// ======================================

draw();
renderOdds();
