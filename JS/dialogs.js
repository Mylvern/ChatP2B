/*
    Authors : Theo Neusser | Bastien Schneider
    Project : Chat P2B
    Description : handles the different dialogs, like the dialog box asking whether the player wants to talk with another player, and the generate message function
    Date of beginning : 27.04.2023
    Date of end : 08.06.2023
    File : dialogs.js
    Version : 1
*/

import { getMessages } from "./API.js";
import { Messages } from "./Classes/Messages.js";
import { Player } from "./Classes/Player.js";
let INDEX = 0;


/**
 * This function was taken online and adjusted.
 * @param {string} message 
 * @param {Player} user 
 * @param {Player} player 
 * @param {string} token 
 */
export function ConfirmDialog(message, user, player, token) {
  console.log(player);
    $('<div></div>').appendTo('body')
      .html('<div><h6>' + message + '?</h6></div>')
      .dialog({
        position: {
            my: "left top",
            at: "right top",
            of: window
          },
        modal: false,
        title: `Talk with ${user.name}`,
        zIndex: 0,
        autoOpen: true,
        width: 'auto',
        resizable: true,
        buttons: {
          Yes: async function() {
            // show the chatting box and initialize its title
            $('.chat-box').css("display", "block");
            $("#title").html(`
            Chat with ${user.name}`)
            // set who the player is talking to
            player.talkingTo = user.id;

            // get all messages the player had with that user, and add them to the chat box
            const result = await getMessages(token, user.id)
            const msgs = result.data;
            msgs.reverse();
            msgs.forEach(element => {
              if (!Messages.messages.includes(element.id))
              {
                if (element.receiver === player.id)
                {
                  generate_message(element.message, "user", player)
                }
                else
                {
                  generate_message(element.message, "self", player)
                }
                Messages.messages.push(element.id)
              }

            });

            // gets the id for a set interval :
            // used to update the chatbox with eventual messages received, every second
            const id = setInterval(async () => {
              const result = await getMessages(token, user.id)
              const msgs = result.data;
              msgs.reverse();
              msgs.forEach(element => {
                if (!Messages.messages.includes(element.id))
                {
                  if (element.receiver === player.id)
                  {
                    generate_message(element.message, "user", player)
                  }
                  else
                  {
                    generate_message(element.message, "self", player)
                  }
                  Messages.messages.push(element.id)
                }
  
              });
            Messages.isCollisionAllowed = false;
            }, 1000);

            // close this dialog and save the setInterval id
            $(this).dialog("close");
            sessionStorage.setItem("id", id);
          },
          No: function() {
            $(this).dialog("close");
          }
        },
        close: function(event, ui) {
          $(this).remove();
          setTimeout(() => {
            Messages.isCollisionAllowed = true;
        }, 2500)
        }
      });
      setTimeout(() => {
        $(this).dialog("close");
      }, 5000)
  };

  /**
   * Creates a div with the message of the player or the user the player is talking to.
   * @param {string} msg 
   * @param {string} type 
   * @param {Player} player 
   */
  export function generate_message(msg, type, player) {
    // index to keep track of how many messages there are.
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
    $(".chat-logs").append(div);
    $("#cm-msg-"+INDEX).hide().fadeIn(300);
    if(type == 'self'){
    $("#chat-input").val(''); 
    }    
    $(".chat-logs").stop().animate({ scrollTop: $(".chat-logs")[0].scrollHeight}, 1000);    
  }  