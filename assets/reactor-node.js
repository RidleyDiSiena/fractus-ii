const canvas = document.querySelector("#node-plot");
const context = canvas.getContext("2d");
const slider = document.querySelector("#offset");
const projection = document.querySelector("#projection");
const midpoint = canvas.height / 2;
const halfWidth = Math.PI / 6;
const theme = getComputedStyle(canvas);
const modeColor = theme.getPropertyValue("--mode").trim();
const contactColor = theme.getPropertyValue("--contact").trim();
const contactFill = theme.getPropertyValue("--contact-fill").trim();
const axisColor = theme.getPropertyValue("--axis").trim();

function drawCurve(valueAt, start, end, stroke, fill) {
  const toX = angle => (angle / Math.PI + 0.5) * canvas.width;
  context.beginPath();
  context.moveTo(toX(start), midpoint - valueAt(start) * 115);
  for (let step = 1; step <= 240; step += 1) {
    const angle = start + (end - start) * step / 240;
    context.lineTo(toX(angle), midpoint - valueAt(angle) * 115);
  }
  if (fill) {
    context.closePath();
    context.fillStyle = fill;
    context.fill();
  }
  context.strokeStyle = stroke;
  context.lineWidth = 4;
  context.stroke();
}

function render() {
  const degrees = Number(slider.value);
  const offset = degrees * Math.PI / 180;
  const overlap = 9 * Math.SQRT2 / (8 * Math.PI) * Math.sin(offset);
  const signed = (value, decimals) =>
    (value < 0 ? "−" : value > 0 ? "+" : "") + Math.abs(value).toFixed(decimals);
  projection.value = `${signed(degrees, 0)}° · overlap ${signed(overlap, 3)}`;
  slider.setAttribute("aria-valuetext", `${degrees} loop degrees`);

  context.clearRect(0, 0, canvas.width, canvas.height);
  context.beginPath();
  context.moveTo(canvas.width / 2, 5);
  context.lineTo(canvas.width / 2, canvas.height - 5);
  context.moveTo(0, midpoint);
  context.lineTo(canvas.width, midpoint);
  context.strokeStyle = axisColor;
  context.lineWidth = 2;
  context.stroke();
  drawCurve(Math.sin, -Math.PI / 2, Math.PI / 2, modeColor);
  drawCurve(angle => 0.73 * Math.cos(3 * (angle - offset)),
    offset - halfWidth, offset + halfWidth, contactColor, contactFill);
}

slider.addEventListener("input", render);
render();
