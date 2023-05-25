import { connect } from "./API.js";
import { gameHandling } from "./test.js";

const form = document.querySelector('form');
let token = "";
let imageSelected = false;
let image = "";
const imageList = ["../img/avatar.png","../img/dolphinspongebob.png", "../img/meerkat.png", "../img/spongeBobAss.png", "../img/spongebobmonkey.png", "../img/spongebobsmile.png"]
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
      let token = connection.data.token
      if (connection["error"] === "")
      {
        // switch pages
        $("#game-page").css("display", "block");
        $("#connection-page").css("display", "none");

        // calls the method for the game handling
        gameHandling();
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

