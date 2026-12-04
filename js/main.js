"use strict";

const format = new Intl.NumberFormat("pt-BR", { maximumFractionDigits: 3 });
const get = (id) => document.getElementById(id);

function drawCurve(canvas, tau, voltage) {
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const left = 62;
    const top = 22;
    const width = canvas.width - left - 28;
    const height = canvas.height - top - 65;
    const bottom = top + height;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.font = "21px system-ui";
    ctx.fillStyle = "#b1c4c5";
    ctx.strokeStyle = "#34474e";
    ctx.lineWidth = 1;

    for (let step = 0; step <= 5; step += 1) {
        const x = left + width * step / 5;
        const y = bottom - height * step / 5;
        ctx.beginPath();
        ctx.moveTo(x, top);
        ctx.lineTo(x, bottom);
        ctx.moveTo(left, y);
        ctx.lineTo(left + width, y);
        ctx.stroke();
        ctx.textAlign = "center";
        ctx.fillText(format.format(step * tau), x, bottom + 27);
        ctx.textAlign = "right";
        ctx.fillText(format.format(voltage * step / 5), left - 9, y + 6);
    }
    ctx.textAlign = "left";
    ctx.fillText("V", 8, top + 6);
    ctx.textAlign = "center";
    ctx.fillText("Tempo (s)", left + width / 2, canvas.height - 6);

    ctx.beginPath();
    ctx.lineWidth = 4;
    ctx.strokeStyle = "#baf573";
    ctx.moveTo(left, bottom);
    for (let sample = 1; sample <= 150; sample += 1) {
        const fraction = sample / 150;
        const charge = -Math.expm1(-5 * fraction);
        ctx.lineTo(left + width * fraction, bottom - height * charge);
    }
    ctx.stroke();
}

const controls = get("controls");
const plot = get("rc-plot");

function update() {
    const resistance = get("resistance").valueAsNumber;
    const capacitance = get("capacitance").valueAsNumber;
    const voltage = get("source").valueAsNumber;
    const tau = resistance * capacitance / 1000;
    const atTau = voltage * -Math.expm1(-1);
    const time90 = tau * Math.log(10);

    get("r-value").value = format.format(resistance) + " kΩ";
    get("c-value").value = format.format(capacitance) + " µF";
    get("v-value").value = format.format(voltage) + " V";
    get("tau").textContent = format.format(tau) + " s";
    get("at-tau").textContent = format.format(atTau) + " V";
    get("t90").textContent = format.format(time90) + " s";
    plot.setAttribute("aria-label", "Tensão no capacitor cresce de zero em direção a " +
        format.format(voltage) + " volts. O gráfico mostra até " + format.format(5 * tau) + " segundos.");
    drawCurve(plot, tau, voltage);
}

controls.addEventListener("input", update);
controls.addEventListener("reset", () => requestAnimationFrame(update));
drawCurve(get("hero-plot"), 1, 5);
update();
