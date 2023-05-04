/**
 * Authors : Theo Neusser | Bastien Schneider
 * Project : Chat P2B 
 * Description : javascript file for the connection
 * Date of beginning : 04.05.2023
 * Date of end : N/A
 * File : connection.js
 * Version : 1 
 */

const form = document.querySelector('form');

let imageSelected = false;
let image = "";
const images = document.querySelectorAll('.images');

form.addEventListener('submit', (e) => {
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

        
        location.assign(`game.html?image=${image}`)
        return;
    }
    alert("Please select an image")
})

images.forEach((element) => element.addEventListener("click", () =>{
    imageSelected = true;
    images.forEach((each) => {
        each.style.border = "";
    })
    element.style.border = "green solid 3px";
    element.style.borderRadius = "180px";
    image = element.src;
}))