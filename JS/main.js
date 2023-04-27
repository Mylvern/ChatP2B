const canvas = document.querySelector("canvas");

const ctx = canvas.getContext("2d");

ctx.fillStyle = "black";
ctx.fillRect(700, 100, 100, 100);
var x = 10, y = 100;
function draw()
{
    img = new Image()
    img.src = "../img/avatar.jpg"
    ctx.drawImage(img, x, y, 75, 75)
    // Sets the writing color to the given color
    x += 2
    ctx.fillStyle = "rgba(255,255,255, 0.5)";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    requestAnimationFrame(draw)
}

draw()