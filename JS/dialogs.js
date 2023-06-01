import { getMessages } from "./API.js";
import { Messages } from "./Classes/Messages.js";
let INDEX = 0;

export function ConfirmDialog(message, user, player, token) {
  console.log(player);
    const dialog = $('<div></div>').appendTo('body')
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
            // $(obj).removeAttr('onclick');                                
            // $(obj).parents('.Parent').remove();
            $('.chat-box').css("display", "block");
            $("#title").html(`
            Chat with ${user.name}`)
            player.talkingTo = user.id;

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
            const id = setInterval(async () => {
              const result = await getMessages(token, user.id)
              const msgs = result.data;
              msgs.reverse();
              msgs.forEach(element => {
                if (!Messages.messages.includes(element.id))
                {
                  alert(element.id)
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

  export function generate_message(msg, type, player) {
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