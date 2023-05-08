import {Player} from "./Classes/Player.js";

const canvas = document.querySelector("canvas")
const ctx = canvas.getContext("2d");
const DISTANCE_MOVED_ON_KEYPRESS = 7;
const IMG_WIDTH = 80;
const IMG_HEIGHT = 80;
let isCollisionAllowed = true;
let keyPress = true;
const url = new URL(location.href)
const player = new Player(url.searchParams.get("image"), "Mylvern", {x:0, y:100},IMG_WIDTH, IMG_HEIGHT)
const player2 = new Player(url.searchParams.get("image"), "Player test",{x:400, y:100},IMG_WIDTH, IMG_HEIGHT)
const img = new Image()
let direction = {direction:1}
img.src = player.img

const controller = {  
  'w': {pressed: false},
  'a': {pressed: false},  
  's': {pressed: false},  
  'd': {pressed: false},
}

document.addEventListener("keydown", (e) => { 
   if(controller[e.key]){    
    controller[e.key].pressed = true  
  }
  if (keyPress)
  {
    if ((controller['w'].pressed && controller['s'].pressed) || (controller['a'].pressed && controller['d'].pressed))
    {

    }
    else if (controller['w'].pressed && controller['d'].pressed)
    {
      player.position.y-=DISTANCE_MOVED_ON_KEYPRESS
      player.position.x+=DISTANCE_MOVED_ON_KEYPRESS
    }
    else if (controller['w'].pressed && controller['a'].pressed)
    {
      player.position.y-=DISTANCE_MOVED_ON_KEYPRESS
      player.position.x-=DISTANCE_MOVED_ON_KEYPRESS
    }
    else if (controller['s'].pressed && controller['d'].pressed)
    {
      player.position.y+=DISTANCE_MOVED_ON_KEYPRESS
      player.position.x+=DISTANCE_MOVED_ON_KEYPRESS
    }
    else if (controller['s'].pressed && controller['a'].pressed)
    {
      player.position.y+=DISTANCE_MOVED_ON_KEYPRESS
      player.position.x-=DISTANCE_MOVED_ON_KEYPRESS
    }
    else if (controller['w'].pressed)
    {
      player.position.y-=DISTANCE_MOVED_ON_KEYPRESS
    }
    else if (controller['a'].pressed)
    {
      player.position.x-=DISTANCE_MOVED_ON_KEYPRESS
    }
    else if (controller['s'].pressed)
    {
      player.position.y+=DISTANCE_MOVED_ON_KEYPRESS
    }
    else if (controller['d'].pressed)
    {
      player.position.x+=DISTANCE_MOVED_ON_KEYPRESS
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

document.addEventListener("keyup", (e) => {  
  if(controller[e.key]){    
    controller[e.key].pressed = false  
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
        title: `Talk with ${player2.name}`,
        zIndex: 0,
        autoOpen: true,
        width: 'auto',
        resizable: true,
        buttons: {
          Yes: function() {
            // $(obj).removeAttr('onclick');                                
            // $(obj).parents('.Parent').remove();
            $('.chat-box').css("display", "block");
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
    $(".chat-box-header").html(`Chat with ${player2.name} \r\n
    <span class="chat-box-toggle"><i class="material-icons">close</i></span>`)
    $("#chat-submit").on("click", function(e) {
      e.preventDefault();
      let msg = $("#chat-input").val(); 
      if(msg.trim() == ''){
        return false;
      }
      generate_message(msg, 'self');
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
       $("#chat-input").val('awd'); 
      }    
      $(".chat-logs").stop().animate({ scrollTop: $(".chat-logs")[0].scrollHeight}, 1000);    
    }  
    
    $(".chat-btn").on("click", function() {
      let value = $(this).attr("chat-value");
      let name = $(this).html();
      $("#chat-input").attr("disabled", false);
      generate_message(name, 'self');
    })
    
    $("#chat-circle").on("click", function() {    
      $("#chat-circle").toggle('scale');
      $(".chat-box").toggle('scale');
    })
    
    $("#chat-input").on("focus", () => {
      keyPress = false;
    })
    $("#chat-input").on("blur", () => {
      keyPress = true;
    })
    $(".chat-box-toggle").on("click", function() {
      messages.forEach(message => {
        message.remove();
      });
      $("#chat-circle").toggle('scale');
      $(".chat-box").toggle('scale');
    })
    
  })