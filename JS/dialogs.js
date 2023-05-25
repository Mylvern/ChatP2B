export function ConfirmDialog(message, user, player) {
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
          Yes: function() {
            // $(obj).removeAttr('onclick');                                
            // $(obj).parents('.Parent').remove();
            $('.chat-box').css("display", "block");
            $("#title").html(`
            Chat with ${user.name}`)
            player.talkingTo = user.id;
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