/*
    Authors : Theo Neusser | Bastien Schneider
    Project : Chat P2B
    Description : Main script, handles the connection and switching to the game, as well as handling eventual cookies
    Date of beginning : 27.04.2023
    Date of end : 08.06.2023
    File : main.js
    Version : 1
*/

import { connect, getUser } from "./API.js";
import { Player } from "./Classes/Player.js";
import { gameHandling } from "./game.js";

const token = document.cookie.split(';')[0].split('=')[1]
// if the token defined, we don't need to ask for the user's info
if (token !== undefined)
{
  // switch from the connection page to the game page
  $("#game-page").css("display", "block");
  $("#connection-page").css("display", "none");

  // gets the image from the cookies
  const image = document.cookie.split(';')[2].split('=')[1]

  // gets the player's info
  const result = await getUser(document.cookie.split(';')[1].split('=')[1])
  const player = new Player(image, result.data.username, {x:result.data.pos_x, y:result.data.pos_y}, 0, 0, true, result.data.id, "")
  gameHandling(player, token)
  throw new Error("Connected; Connection Script ended")
}
const form = document.querySelector('form');
let imageSelected = false;
let image;
const images = document.querySelectorAll('.images');

// handles the image selection
images.forEach((element) => element.addEventListener("click", () =>{
  imageSelected = true;
  images.forEach((each) => {
      each.style.border = "";
  })
  element.style.border = "green solid 3px";
  element.style.borderRadius = "180px";
  image = element.src;
}))

// handles the form submission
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
      const token = connection.data.token
      if (connection["error"] === "")
      {
        
        if ($("#cookie")[0].checked)
        {
          document.cookie = `token=${token}`;
          document.cookie = `id=${connection.data.id}`
          document.cookie = `image=${image}`
        }
        // switch pages
        $("#game-page").css("display", "block");
        $("#connection-page").css("display", "none");

        // calls the method for the game handling
        const player = new Player(image, connection.data.username, {x:connection.data.pos_x, y:connection.data.pos_y}, 0, 0, true, connection.data.id, "")
        gameHandling(player, token);
      }
      else
      {
        alert("Identifiants invalid")
        return;
      }

    }
    else
      {
        alert("Please select an image")
      }
  })

