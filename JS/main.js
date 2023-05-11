import { Player } from "./Classes/Player.js";
import { connect, getUsers } from "./API.js";

const form = document.querySelector('form');
let token = "";
let imageSelected = false;
let image = "";
const imageList = ["../img/avatar.png","../img/dolphinspongebob.png", "../img/meerkat.png", "../img/spongeBobAss.png", "../img/spongebobmonkey.png", "../img/spongebobsmile.png"]
const images = document.querySelectorAll('.images');

images.forEach((element) => element.addEventListener("click", () =>{
  imageSelected = true;
  images.forEach((each) => {
      each.style.border = "";
  })
  element.style.border = "green solid 3px";
  element.style.borderRadius = "180px";
  image = element.src;
}))


form.addEventListener('submit', async (e) => {
    e.preventDefault()
    const data = new FormData(form);
    if (imageSelected)
    {
      const username = data.get("username");
      const password = data.get("password");
      if (username.trim() === "")
      {
          alert("Please enter an username");
          return;
      }

      if (password.trim() === "")
      {
          alert("Please enter a password")
          return;
      }
      const connection = await connect(username, password)
      let token = connection.data
      if (connection["error"] === "")
      {
        $("#game-page").css("display", "block");
        $("#connection-page").css("display", "none");
        const canvas = document.querySelector("canvas")
        const ctx = canvas.getContext("2d");
        const IMG_WIDTH = 80;
        const IMG_HEIGHT = 80;
        const player = new Player(image, "Mylvern", {x:0, y:100},IMG_WIDTH, IMG_HEIGHT)
        const players = [];
        const users = await getUsers();
        users.data.data.forEach((user) =>{
          players.push(new Player(image, user.username, {x:user.pos_x, y:user.pos_y}, IMG_WIDTH, IMG_HEIGHT))
        })
        const moving = await fetch("https://edu.pellaux.net/m294/chat-p2b/move.php", {
          method:"POST",
          body: JSON.stringify({
            pos_x:player.position.x,
            pos_y:player.position.y
          }),
          headers: {
            "Authorization": `Bearer ${token}`
          }
        });
        const dataMoving = await moving.text()
        alert(dataMoving)
        const img = new Image()
        img.src = player.img

        

        function otherPlayer(move, position, obj, width, height)
        {
          if (move)
          {
            if (obj.direction === -1)
            {
              position.y -= 0;
            }
            else if (obj.direction === 1)
            {
              position.y += 0 ;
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
        img.src = player.img;
        ctx.drawImage(img, position.x, position.y, width, height)
  }



  img.onload = () => {
    player.playerMovement(ctx, canvas.width, canvas.height)
    players.forEach(user => {
      otherPlayer(false, user.position, {direction:1}, user.width, user.height)
    })
  }

  $(function(){
      let INDEX = 0;
      $(".chat-box-header").html(`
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
      } 

    }
    else
      {
        alert("Please select an image")
      }
  })

