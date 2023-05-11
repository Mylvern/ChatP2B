import { Player } from "./Classes/Player.js";
import { connect, getUsers, move } from "./API.js";
import { movement, otherPlayer } from "./move.js";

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
      let token = connection.data.token
      if (connection["error"] === "")
      {
        $("#game-page").css("display", "block");
        $("#connection-page").css("display", "none");
        const canvas = document.querySelector("canvas")
        const ctx = canvas.getContext("2d");
        const IMG_WIDTH = 80;
        const IMG_HEIGHT = 80;
        const players = [];
        const users = await getUsers();
        users.data.data.forEach((user) =>{
          if (user.username !== connection.data.username)
          {
            players.push(new Player(imageList[Math.round(Math.random()* 5) ], user.username, {x:user.pos_x, y:user.pos_y}, IMG_WIDTH, IMG_HEIGHT))
          }
        })
        const player = new Player(image, connection.data.username, {x:connection.data.pos_x, y:connection.data.pos_y}, IMG_WIDTH, IMG_HEIGHT)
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

