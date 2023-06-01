import { Player } from "./Classes/Player.js";
import { movement, otherPlayer } from "./move.js";
import { getUsers, move, sendMessage, getMessages } from "./API.js";
import { generate_message } from "./dialogs.js";
import { Messages } from "./Classes/Messages.js";


export async function gameHandling(player, token)
{
    // Constants
    const canvas = document.querySelector("canvas")
    const imageList = ["../img/avatar.png","../img/dolphinspongebob.png", "../img/meerkat.png", "../img/spongeBobAss.png", "../img/spongebobmonkey.png", "../img/spongebobsmile.png"]
    const ctx = canvas.getContext("2d");
    const IMG_WIDTH = 80;
    const IMG_HEIGHT = 80;
    const players = [];
    player.width = IMG_WIDTH;
    player.height = IMG_HEIGHT

    $("#disconnect").on("click", () => {
      const cookies = document.cookie.split(';')
      cookies.forEach((cookie) => {
        document.cookie = `${cookie.split('=')[0]}=; expires=Thu, 01 Jan 1970 00:00:00 UTC`
        location.reload();
      })
    })
    
    // Gets users
    const users = await getUsers();
    users.data.forEach((user) =>{
      if (user.username !== player.name)
      {
        console.log(`${user.username} !== ${player.name}`)
        players.push(new Player(imageList[Math.round(Math.random()* 5) ], user.username, {x:user.pos_x, y:user.pos_y}, IMG_WIDTH, IMG_HEIGHT, null, user.id))
      }
    })
    // const player = new Player(image, connection.data.username, {x:connection.data.pos_x, y:connection.data.pos_y}, IMG_WIDTH, IMG_HEIGHT, true, connection.data.id, "")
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

movement(ctx, canvas, player, players, token)

// Code from here taken online and adjusted 
// Serves to show the message HTML element
$(async function(){
  // const msgs = await getMessages(token, player.talkingTo);
  // alert(msgs.error)
  // msgs.data.forEach(element => {
  //   alert(element)
  // });

  $("#chat-submit").on("click", async function(e) {
    e.preventDefault();
    let msg = $("#chat-input").val(); 
    if(msg.trim() == ''){
      return false;
    }
    generate_message(msg, 'self', player);
  
    await sendMessage(token, player.talkingTo, msg)

    const result = await getMessages(token, player.talkingTo)
    const msgs = result.data;
    if (msgs[0] !== null && msgs[0] !== undefined)
    {
        Messages.messages.push(msgs[0].id)
    }
    
  })
  
  
  $(".chat-btn").on("click", function() {
    let value = $(this).attr("chat-value");
    let name = $(this).html();
    $("#chat-input").attr("disabled", false);
    generate_message(name, 'self', player);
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
    $(".chat-logs").html('');
    Messages.messages = [];
    player.talkingTo = "";
    $("#chat-circle").toggle('scale');
    $(".chat-box").toggle('scale');
    const id = sessionStorage.getItem("id");
    clearInterval(id);
    Messages.isCollisionAllowed = true;
  })
  
})

}


