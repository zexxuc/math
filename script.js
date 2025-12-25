const canvas = document.getElementById("graph");
const ctx = canvas.getContext("2d");

const funcType = document.getElementById("funcType");
const kRange = document.getElementById("kRange");
const kValue = document.getElementById("kValue");

function drawAxes() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    ctx.strokeStyle = "black";
    ctx.beginPath();
    ctx.moveTo(250, 0);
    ctx.lineTo(250, 500);
    ctx.moveTo(0, 250);
    ctx.lineTo(500, 250);
    ctx.stroke();
}

function getY(x, k, type) {
    switch (type) {
        case "linear":
            return k * x;
        case "quadratic":
            return k * x * x;
        case "power":
            return Math.pow(Math.abs(x), k);
        case "exp":
            return Math.pow(k, x);
        case "log":
            return x > 0 ? Math.log(x) / Math.log(k) : null;
    }
}

function drawGraph() {
    drawAxes();

    const k = parseFloat(kRange.value);
    kValue.textContent = k;

    ctx.strokeStyle = "blue";
    ctx.beginPath();

    let first = true;
    for (let px = -250; px <= 250; px++) {
        let x = px / 25;
        let y = getY(x, k, funcType.value);

        if (y === null || y > 10 || y < -10) continue;

        let py = -y * 25;

        if (first) {
            ctx.moveTo(px + 250, py + 250);
            first = false;
        } else {
            ctx.lineTo(px + 250, py + 250);
        }
    }
    ctx.stroke();
}

funcType.addEventListener("change", drawGraph);
kRange.addEventListener("input", drawGraph);

drawGraph();
