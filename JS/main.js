import {Player} from "./Classes/Player.js";

const canvas = document.querySelector("canvas")
const ctx = canvas.getContext("2d");
const DISTANCE_MOVED_ON_KEYPRESS = 7;
const IMG_WIDTH = 80;
const IMG_HEIGHT = 80;
let isCollisionAllowed = true;
let keyPress = true;
const url = new URL(location.href)
const player = new Player(url.searchParams.get("image"), {x:0, y:100},IMG_WIDTH, IMG_HEIGHT)
const player2 = new Player(url.searchParams.get("image"), {x:400, y:100},IMG_WIDTH, IMG_HEIGHT)
const img = new Image()
let direction = {direction:1}
img.src = player.img

document.addEventListener('keydown', e =>
{
  if (keyPress)
  {
    switch (e.key.toLowerCase()) {
      case 'w':
          player.position.y -= DISTANCE_MOVED_ON_KEYPRESS
          break;
      case 'a':
          player.position.x-=DISTANCE_MOVED_ON_KEYPRESS
          break;
      case 's':
          player.position.y+=DISTANCE_MOVED_ON_KEYPRESS
          break;
      case 'd':
          player.position.x+=DISTANCE_MOVED_ON_KEYPRESS
          break;
  }
    player.playerMovement(ctx, canvas.width, canvas.height)
    otherPlayer(false,player2.position, direction, player2.width, player2.height)
    if (player.testCollision(player2, img.width))
        {
            console.log("collision")
            if (isCollisionAllowed)
            {
                ConfirmDialog('Do you want to accept the message?');
                isCollisionAllowed = false;
                setTimeout(() => {
                isCollisionAllowed = true;
            }, 5000)
        }
    }
  }
})

setInterval(() => {
  player.playerMovement(ctx, canvas.width, canvas.height)
  otherPlayer(true, player2.position, direction, player2.width, player2.height)
  if (player2.testCollision(player, img.width))
        {
            console.log("collision")
            if (isCollisionAllowed)
            {
                ConfirmDialog('Do you want to accept the message?');
                isCollisionAllowed = false;
                setTimeout(() => {
                isCollisionAllowed = true;
            }, 5000)
        }
    }
}, 1)

function otherPlayer(move, position, obj, width, height)
{
  if (move)
  {
    if (obj.direction === -1)
    {
       position.y -= 1;
    }
    else if (obj.direction === 1)
    {
      position.y += 1;
    }
 }


  if (position.y < 0)
  {
      position.y = 0
      obj.direction = 1;
  }
  if (position.y > canvas.height - IMG_HEIGHT)
  {
      position.y = canvas.height - IMG_HEIGHT
      obj.direction = -1;
  }
  const img = new Image()
  img.src = player2.img;
  ctx.drawImage(img, position.x, position.y, width, height)
}



img.onload = () => {
   player.playerMovement(ctx, canvas.width, canvas.height)
   otherPlayer(player2.position, {direction:1}, player2.width, player2.height)
}



function ConfirmDialog(message) {
    const dialog = $('<div></div>').appendTo('body')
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
            $('.chat-box').css("display", "block");
            keyPress = false;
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
      setTimeout(() => {dialog.remove()}, 5000)
  };

 $(function() {
    let INDEX = 0; 
    $("#chat-submit").click(function(e) {
      e.preventDefault();
      let msg = $("#chat-input").val(); 
      if(msg.trim() == ''){
        return false;
      }
      generate_message(msg, 'self');
      let buttons = [
          {
            name: 'Existing User',
            value: 'existing'
          },
          {
            name: 'New User',
            value: 'new'
          }
        ];
      // setTimeout(function() {      
      //   generate_message(msg, 'user');  
      // }, 1000)
      
    })
    let messages = [];
    function generate_message(msg, type) {
      INDEX++;
      const div = document.createElement('div');
      div.id = `cm-msg-${INDEX}`;
      div.setAttribute('class', `chat-msg ${type}`)
      const span = document.createElement('span');
      span.setAttribute('class', 'msg-avatar')
      const img = document.createElement('img')
      img.src = player.img;
      span.appendChild(img);
      div.appendChild(span);
      const content = document.createElement('div');
      content.setAttribute('class', 'cm-msg-text');
      content.textContent = msg;
      div.appendChild(content);
      messages.push(div);
      $(".chat-logs").append(div);
      $("#cm-msg-"+INDEX).hide().fadeIn(300);
      if(type == 'self'){
       $("#chat-input").val('test'); 
      }    
      $(".chat-logs").stop().animate({ scrollTop: $(".chat-logs")[0].scrollHeight}, 1000);    
    }  
    
    $(document).delegate(".chat-btn", "click", function() {
      let value = $(this).attr("chat-value");
      let name = $(this).html();
      $("#chat-input").attr("disabled", false);
      generate_message(name, 'self');
    })
    
    $("#chat-circle").click(function() {    
      $("#chat-circle").toggle('scale');
      $(".chat-box").toggle('scale');
    })
    
    $(".chat-box-toggle").click(function() {
      messages.forEach(message => {
        message.remove();
      });
      keyPress = true;
      $("#chat-circle").toggle('scale');
      $(".chat-box").toggle('scale');
    })
    
  })