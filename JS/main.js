import {Player} from "./Classes/Player.js";

const canvas = document.querySelector("canvas");
const DISTANCE_MOVED_ON_KEYPRESS = 7;
const IMG_WIDTH = 80;
const IMG_HEIGHT = 80;
let isCollisionAllowed = true;
const url = new URL(location.href)
const player = new Player(url.searchParams.get("image"), {x:0, y:100},IMG_WIDTH)
const player2 = new Player(url.searchParams.get("image"), {x:400, y:100},IMG_WIDTH)
document.addEventListener('keydown', e =>
{
    switch (e.key.toLowerCase()) {
        case 'w':
            player.position.y -= DISTANCE_MOVED_ON_KEYPRESS
            playerMovement()
            break;
        case 'a':
            player.position.x-=DISTANCE_MOVED_ON_KEYPRESS
            playerMovement()
            break;
        case 's':
            player.position.y+=DISTANCE_MOVED_ON_KEYPRESS
            playerMovement()
            break;
        case 'd':
            player.position.x+=DISTANCE_MOVED_ON_KEYPRESS
            playerMovement()
            break;
    }
}) 

const ctx = canvas.getContext("2d");
ctx.fillStyle = "black";
ctx.fillRect(700, 100, 100, 100);
function playerMovement()
{
    console.log(player.position.x)
    drawCircle()
    if (player.position.x < 0)
    {
        player.position.x = 0;
        return
    }
    if (player.position.x > canvas.width - IMG_WIDTH)
    {
        player.position.x = canvas.width - IMG_WIDTH
        return
    }
    if (player.position.y < 0)
    {
        player.position.y = 0
        return
    }
    if (player.position.y > canvas.height - IMG_HEIGHT)
    {
        player.position.y = canvas.height - IMG_HEIGHT
    }
    const img = new Image()
    img.src = player.img
    ctx.drawImage(img, player.position.x, player.position.y, IMG_WIDTH, IMG_HEIGHT)
    // Sets the writing color to the given color
    ctx.fillStyle = "rgba(255,255,255, 0.3)";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    if (collision(player, player2))
    {
        if (isCollisionAllowed)
        {
            // showNotificationBar("Do you want to accept the message ?", 5000, "yellow", "black");
            ConfirmDialog('Do you want to accept the message?');
            isCollisionAllowed = false;
            setTimeout(() => {
                isCollisionAllowed = true;
            }, 5000)
        }
    }
    requestAnimationFrame(playerMovement)
}

function drawCircle()
{
    const img = new Image()
    img.src = player.img
    ctx.drawImage(img, player2.position.x, player2.position.y, IMG_WIDTH, IMG_HEIGHT)
    // Sets the fill color to the color given
    ctx.fillStyle = `rgb(0,0,0)`
    ctx.fill();
    // Sets the writing color to the given color
    ctx.strokeStyle = `rgb(0,0,0)`
    ctx.stroke();

}

function collision(box1, box2)
{
    return box1.position.x + box1.width >= box2.position.x
}
drawCircle()
playerMovement()

// function showNotificationBar(message, duration, bgColor, txtColor, height) {
 
//     /*set default values*/
//     duration = typeof duration !== 'undefined' ? duration : 1500;
//     bgColor = typeof bgColor !== 'undefined' ? bgColor : "#F4E0E1";
//     txtColor = typeof txtColor !== 'undefined' ? txtColor : "#A42732";
//     height = typeof height !== 'undefined' ? height : 40;
//     /*create the notification bar div if it doesn't exist*/
//     if ($('#notification-bar').size() == 0) {
//         var HTMLmessage = "<div class='notification-message' style='text-align:center; line-height: " + height + "px;'> " + message + " </div>";
//         $('body').prepend("<div id='notification-bar' style='display:none; width:100%; height:" + height + "px; background-color: " + bgColor + "; position: fixed; z-index: 100; color: " + txtColor + ";border-bottom: 1px solid " + txtColor + ";'>" + HTMLmessage + "</div>");
//     }
//     /*animate the bar*/
//     $('#notification-bar').slideDown(function() {
//         setTimeout(function() {
//             $('#notification-bar').slideUp(function() {});
//         }, duration);
//     });
// }

function ConfirmDialog(message) {
    $('<div></div>').appendTo('body')
      .html('<div><h6>' + message + '?</h6></div>')
      .dialog({
        position: {
            my: "left top",
            at: "right top",
            of: window
          },
        modal: false,
        title: 'Message received',
        zIndex: 0,
        autoOpen: true,
        width: 'auto',
        resizable: true,
        buttons: {
          Yes: function() {
            // $(obj).removeAttr('onclick');                                
            // $(obj).parents('.Parent').remove();
  
            $(this).dialog("close");
          },
          No: function() {

            $(this).dialog("close");
          }
        },
        close: function(event, ui) {
          $(this).remove();
        }
      });
  };