/*
    Authors : Theo Neusser | Bastien Schneider
    Project : Chat P2B
    Description : Game script, handles everything in the game after the connection
    Date of beginning : 27.04.2023
    Date of end : 08.06.2023
    File : game.js
    Version : 1
*/

import { Player } from "./Classes/Player.js";
import { movement, otherPlayer } from "./move.js";
import { getUsers, sendMessage, getMessages } from "./API.js";
import { generate_message } from "./dialogs.js";
import { Messages } from "./Classes/Messages.js";


/**
 * Main function handling the game
 * @param {Player} player Player created before
 * @param {string} token Token given on connection
 */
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

    // On disconnect, reset all tokens
    $("#disconnect").on("click", () => {
      const cookies = document.cookie.split(';')
      cookies.forEach((cookie) => {
        document.cookie = `${cookie.split('=')[0]}=; expires=Thu, 01 Jan 1970 00:00:00 UTC`
        location.reload();
      })
    })
    
    // Gets users and create all the players
    const users = await getUsers();
    users.data.forEach((user) =>{
      if (user.username !== player.name)
      {
        console.log(`${user.username} !== ${player.name}`)
        players.push(new Player(imageList[Math.round(Math.random()* 5) ], user.username, {x:user.pos_x, y:user.pos_y}, IMG_WIDTH, IMG_HEIGHT, null, user.id))
      }
    })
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

  // On submit do these things
  $("#chat-submit").on("click", async function(e) {
    e.preventDefault();
    // gets the message from the input
    let msg = $("#chat-input").val(); 
    // if the message is empty, it does not send it
    if(msg.trim() == ''){
      return false;
    }
    // generates div containing the message
    generate_message(msg, 'self', player);
  
    // sends the message
    await sendMessage(token, player.talkingTo, msg)

    // gets all messages and adds the first one to the list of messages
    const result = await getMessages(token, player.talkingTo)
    const msgs = result.data;
    if (msgs[0] !== null && msgs[0] !== undefined)
    {
        Messages.messages.push(msgs[0].id)
    }
    
  })
  
  $("#chat-input").on("focus", () => {
    player.keyPress = false;
  })
  $("#chat-input").on("blur", () => {
    player.keyPress = true;
  })

  // on close
  $(".chat-box-toggle").on("click", function() {
    // resets the messages display with the messages id array
    $(".chat-logs").html('');
    Messages.messages = [];
    // resets who the player is talking to
    player.talkingTo = "";

    $(".chat-box").toggle('scale');

    // resets the id of an interval
    const id = sessionStorage.getItem("id");
    clearInterval(id);
    Messages.isCollisionAllowed = true;
  })
  
})

}


