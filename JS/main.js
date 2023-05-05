import {Player} from "./Classes/Player.js";

const canvas = document.querySelector("canvas")
const DISTANCE_MOVED_ON_KEYPRESS = 7;
const IMG_WIDTH = 80;
const IMG_HEIGHT = 80;
const radius = 50;
let isCollisionAllowed = true;
let keyPress = true;
const url = new URL(location.href)
const player = new Player(url.searchParams.get("image"), {x:0, y:100},IMG_WIDTH)
const player2 = new Player(url.searchParams.get("image"), {x:400, y:100},IMG_WIDTH)
const img = new Image()
img.src = player.img

document.addEventListener('keydown', e =>
{
  if (keyPress)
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
  }
}) 

const ctx = canvas.getContext("2d");

function playerMovement()
{
    ctx.fillStyle = "rgb(255,255,255)";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    console.log(player.position.x)
    if (player.position.x < 0)
    {
        player.position.x = 0;
    }
    if (player.position.x > canvas.width - IMG_WIDTH)
    {
        player.position.x = canvas.width - IMG_WIDTH
    }
    if (player.position.y < 0)
    {
        player.position.y = 0
    }
    if (player.position.y > canvas.height - IMG_HEIGHT)
    {
        player.position.y = canvas.height - IMG_HEIGHT
    }

    drawCircle()
    ctx.drawImage(img, player.position.x, player.position.y, IMG_WIDTH, IMG_HEIGHT)
    // Sets the writing color to the given color
    if (collision(player, player2))
    {
        console.log("collision")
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
}
img.onload = () => {
    playerMovement()
}

function drawCircle()
{
    const img = new Image()
    img.src = player.img
    ctx.drawImage(img, player2.position.x, player2.position.y, IMG_WIDTH, IMG_HEIGHT)
}

function collision(box1, box2)
{
    return (box1.position.x - box2.position.x > img.width / 5.75 * -2 && box1.position.x - box2.position.x < img.width / 5.75 * 2) && (box1.position.y - box2.position.y > img.width / 5.75 * -2 && box1.position.y - box2.position.y < img.width / 5.75 * 2); 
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
    var INDEX = 0; 
    $("#chat-submit").click(function(e) {
      e.preventDefault();
      var msg = $("#chat-input").val(); 
      if(msg.trim() == ''){
        return false;
      }
      generate_message(msg, 'self');
      var buttons = [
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
    
    function generate_message(msg, type) {
      INDEX++;
      var str="";
      str += "<div id='cm-msg-"+INDEX+"' class=\"chat-msg "+type+"\">";
      str += "          <span class=\"msg-avatar\">";
      str += `            <img src=\"${player.img}\">`;
      str += "          <\/span>";
      str += "          <div class=\"cm-msg-text\">";
      str += msg;
      str += "          <\/div>";
      str += "        <\/div>";
      $(".chat-logs").append(str);
      $("#cm-msg-"+INDEX).hide().fadeIn(300);
      if(type == 'self'){
       $("#chat-input").val(''); 
      }    
      $(".chat-logs").stop().animate({ scrollTop: $(".chat-logs")[0].scrollHeight}, 1000);    
    }  
    
    function generate_button_message(msg, buttons){    
      /* Buttons should be object array 
        [
          {
            name: 'Existing User',
            value: 'existing'
          },
          {
            name: 'New User',
            value: 'new'
          }
        ]
      */
      INDEX++;
      var btn_obj = buttons.map(function(button) {
         return  "              <li class=\"button\"><a href=\"javascript:;\" class=\"btn btn-primary chat-btn\" chat-value=\""+button.value+"\">"+button.name+"<\/a><\/li>";
      }).join('');
      var str="";
      str += "<div id='cm-msg-"+INDEX+"' class=\"chat-msg user\">";
      str += "          <span class=\"msg-avatar\">";
      str += "            <img src=\"https:\/\/image.crisp.im\/avatar\/operator\/196af8cc-f6ad-4ef7-afd1-c45d5231387c\/240\/?1483361727745\">";
      str += "          <\/span>";
      str += "          <div class=\"cm-msg-text\">";
      str += msg;
      str += "          <\/div>";
      str += "          <div class=\"cm-msg-button\">";
      str += "            <ul>";   
      str += btn_obj;
      str += "            <\/ul>";
      str += "          <\/div>";
      str += "        <\/div>";
      $(".chat-logs").append(str);
      $("#cm-msg-"+INDEX).hide().fadeIn(300);   
      $(".chat-logs").stop().animate({ scrollTop: $(".chat-logs")[0].scrollHeight}, 1000);
      $("#chat-input").attr("disabled", true);
    }
    
    $(document).delegate(".chat-btn", "click", function() {
      var value = $(this).attr("chat-value");
      var name = $(this).html();
      $("#chat-input").attr("disabled", false);
      generate_message(name, 'self');
    })
    
    $("#chat-circle").click(function() {    
      $("#chat-circle").toggle('scale');
      $(".chat-box").toggle('scale');
    })
    
    $(".chat-box-toggle").click(function() {
      keyPress = true;
      $("#chat-circle").toggle('scale');
      $(".chat-box").toggle('scale');
    })
    
  })