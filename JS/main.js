const canvas = document.querySelector("canvas");
const DISTANCE_MOVED_ON_KEYPRESS = 7;
const IMG_WIDTH = 80;
const IMG_HEIGHT = 80;
const url = new URL(location.href)
const imgSrc = url.searchParams.get("image");
document.addEventListener('keydown', e =>
{
    switch (e.key.toLowerCase()) {
        case 'w':
            y -= DISTANCE_MOVED_ON_KEYPRESS
            draw()
            break;
        case 'a':
            x-=DISTANCE_MOVED_ON_KEYPRESS
            draw()
            break;
        case 's':
            y+=DISTANCE_MOVED_ON_KEYPRESS
            draw()
            break;
        case 'd':
            x+=DISTANCE_MOVED_ON_KEYPRESS
            draw()
            break;
    }
}) 

const ctx = canvas.getContext("2d");

ctx.fillStyle = "black";
ctx.fillRect(700, 100, 100, 100);
var x = 0, y = 100;
function draw()
{
    if (x < 0)
    {
        x = 0;
        return
    }
    if (x > canvas.width - IMG_WIDTH)
    {
        x = canvas.width - IMG_WIDTH
        return
    }
    if (y < 0)
    {
        y = 0
        return
    }
    if (y > canvas.height - IMG_HEIGHT)
    {
        y = canvas.height - IMG_HEIGHT
    }
    img = new Image()
    img.src = imgSrc
    ctx.drawImage(img, x, y, IMG_WIDTH, IMG_HEIGHT)
    // Sets the writing color to the given color
    ctx.fillStyle = "rgba(255,255,255, 0.3)";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    requestAnimationFrame(draw)
}

draw()