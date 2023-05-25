import { Player } from "./Classes/Player.js";
import { movement, otherPlayer } from "./move.js";
import { getUsers, move, sendMessage } from "./API.js";


export async function gameHandling(connection, image, token)
{
    // Constants
    const canvas = document.querySelector("canvas")
    const imageList = ["../img/avatar.png","../img/dolphinspongebob.png", "../img/meerkat.png", "../img/spongeBobAss.png", "../img/spongebobmonkey.png", "../img/spongebobsmile.png"]
    const ctx = canvas.getContext("2d");
    const IMG_WIDTH = 80;
    const IMG_HEIGHT = 80;
    const players = [];

    // Gets users
    const users = await getUsers();
    users.data.forEach((user) =>{
      if (user.username !== connection.data.username)
      {
        players.push(new Player(imageList[Math.round(Math.random()* 5) ], user.username, {x:user.pos_x, y:user.pos_y}, IMG_WIDTH, IMG_HEIGHT, null, user.id))
      }
    })
    const player = new Player(image, connection.data.username, {x:connection.data.pos_x, y:connection.data.pos_y}, IMG_WIDTH, IMG_HEIGHT, true, connection.data.id, "")
    move(token, player.position.x, player.position.y)
    const img = new Image()
    img.src = player.img

img.onload = () => {
player.playerMovement(ctx, canvas.width, canvas.height)
players.forEach(user => {
  console.log(user)
  otherPlayer(user, ctx)
})
}

alert(token);
movement(ctx, canvas, player, players, token)

// Code from here taken online and adjusted 
// Serves to show the message HTML element
$(function(){
  let INDEX = 0;
  $("#chat-submit").on("click", function(e) {
    e.preventDefault();
    let msg = $("#chat-input").val(); 
    if(msg.trim() == ''){
      return false;
    }
    generate_message(msg, 'self');
    sendMessage(token, player.talkingTo, msg)
    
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
    $("#chat-input").val(''); 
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
    player.keyPress = false;
  })
  $("#chat-input").on("blur", () => {
    player.keyPress = true;
  })
  $(".chat-box-toggle").on("click", function() {
    messages.forEach(message => {
      message.remove();
    });
    player.talkingTo = "";
    $("#chat-circle").toggle('scale');
    $(".chat-box").toggle('scale');
  })
  
})

}


