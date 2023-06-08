/*
    Authors : Theo Neusser | Bastien Schneider
    Project : Chat P2B
    Description : Move Script, handles the players' movement
    Date of beginning : 27.04.2023
    Date of end : 08.06.2023
    File : move.js
    Version : 1
*/
import { getUsers, move } from "./API.js";
import { Player } from "./Classes/Player.js";
import { ConfirmDialog } from "./dialogs.js";
import {Messages} from "./Classes/Messages.js";
Messages.isCollisionAllowed = true;
const DISTANCE_MOVED_ON_KEYPRESS = 15;

/**
 * Main function to keep track of the players' movements
 * @param {CanvasRenderingContext2D} ctx 
 * @param {HTMLCanvasElement} canvas 
 * @param {Player} player 
 * @param {Player} players 
 * @param {string} token 
 */
export async function movement(ctx, canvas, player, players, token)
{
    // controller to keep track of which key is being pressed
    const controller = {  
        'w': {pressed: false},
        'a': {pressed: false},  
        's': {pressed: false},  
        'd': {pressed: false},
    }

    document.addEventListener("keydown",async (e) => { 
        moveMainCharacter(e)
        // get all users
        const response = await getUsers()
        const error = response.error; 
        const users = response.data;
        if (error != "")
        {
            throw new Error(error)
        }
        // assign their positions
        let y = 0;
        for (let i = 0; i < users.length - 1; i++) {
            if (users[i].username !== player.name)
            {
                players[i].position.x = users[y].pos_x
                players[i].position.y = users[y].pos_y
                y++
            }
            else
            {
                y++
                players[i].position.x = users[y].pos_x
                players[i].position.y = users[y].pos_y
                y++
            }
        }
        // Draw our player's movement
        player.playerMovement(ctx, canvas.width, canvas.height)
        players.forEach(user => {
            otherPlayer(user, ctx)
            if (player.testCollision(user, user.width / 2))
            {
                if (Messages.isCollisionAllowed)
                {
                    ConfirmDialog('Do you want to accept the message?', user, player, token);
                    Messages.isCollisionAllowed = false;
                }
            }
            })
    })

    document.addEventListener("keyup", (e) => {  
        if(controller[e.key]){    
            controller[e.key].pressed = false  
        }

        move(token, player.position.x, player.position.y)
    })
    setInterval(() => {
        checkPlayerMovement(players)
    }, 500)
    async function checkPlayerMovement(players) {
        const response = await getUsers()
        const users = response.data;
        let y = 0;
        for (let i = 0; i < users.length - 1; i++) {
            if (users[i].username !== player.name)
            {
                players[i].position.x = users[y].pos_x
                players[i].position.y = users[y].pos_y
                y++;
            }
            else
            {
                y++;
                players[i].position.x = users[y].pos_x
                players[i].position.y = users[y].pos_y
                y++;
            }
        player.playerMovement(ctx, canvas.width, canvas.height)

        }
        players.forEach(user => {
            otherPlayer(user, ctx)
            if (user.testCollision(player, user.width / 2))
            {
                if (Messages.isCollisionAllowed)
                {
                    ConfirmDialog('Do you want to accept the message?', user, player, token);
                    Messages.isCollisionAllowed = false;
                }
            }
        })
    }

    function moveMainCharacter(e)
    {
        if(controller[e.key]){    
            controller[e.key].pressed = true  
        }
        if (player.keyPress)
        {
            if ((controller['w'].pressed && controller['s'].pressed) || (controller['a'].pressed && controller['d'].pressed))
            {

            }
            else if (controller['w'].pressed && controller['d'].pressed)
            {
                player.position.y-=DISTANCE_MOVED_ON_KEYPRESS
                player.position.x+=DISTANCE_MOVED_ON_KEYPRESS
            }
            else if (controller['w'].pressed && controller['a'].pressed)
            {
                player.position.y-=DISTANCE_MOVED_ON_KEYPRESS
                player.position.x-=DISTANCE_MOVED_ON_KEYPRESS
            }
            else if (controller['s'].pressed && controller['d'].pressed)
            {
                player.position.y+=DISTANCE_MOVED_ON_KEYPRESS
                player.position.x+=DISTANCE_MOVED_ON_KEYPRESS
            }
            else if (controller['s'].pressed && controller['a'].pressed)
            {
                player.position.y+=DISTANCE_MOVED_ON_KEYPRESS
                player.position.x-=DISTANCE_MOVED_ON_KEYPRESS
            }
            else if (controller['w'].pressed)
            {
                player.position.y-=DISTANCE_MOVED_ON_KEYPRESS
            }
            else if (controller['a'].pressed)
            {
                player.position.x-=DISTANCE_MOVED_ON_KEYPRESS
            }
            else if (controller['s'].pressed)
            {
                player.position.y+=DISTANCE_MOVED_ON_KEYPRESS
            }
            else if (controller['d'].pressed)
            {
                player.position.x+=DISTANCE_MOVED_ON_KEYPRESS
            }
        }
    }

}

/**
 * Draws the other players with their names over their heads
 * @param {Player} player 
 * @param {CanvasRenderingContext2D} ctx 
 */
export function otherPlayer(player, ctx)
    {
        const image = new Image()
        // console.log(img);
        image.src = player.img;
        ctx.fillStyle = "black";
        ctx.fillText(player.name, player.position.x + 25, player.position.y - 20)
        ctx.drawImage(image, player.position.x, player.position.y, player.width, player.height)
    }


