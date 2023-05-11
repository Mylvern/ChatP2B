import { move } from "./API.js";
import { Player } from "./Classes/Player.js";
import { ConfirmDialog } from "./dialogs.js";
let keyPress = true;
let isCollisionAllowed = true;
const DISTANCE_MOVED_ON_KEYPRESS = 7;
let direction = {direction:1}
    
    export async function movement(ctx, canvas, player, players, token)
    {
        const controller = {  
            'w': {pressed: false},
            'a': {pressed: false},  
            's': {pressed: false},  
            'd': {pressed: false},
        }

        document.addEventListener("keydown", (e) => { 
        moveMainCharacter(e)
        move(token, player.position.x, player.position.y)

        player.playerMovement(ctx, canvas.width, canvas.height)
        players.forEach(user => {
            otherPlayer(user, ctx)
            if (player.testCollision(user, user.width / 2))
            {
                console.log("collision")
                if (isCollisionAllowed)
                {
                    ConfirmDialog('Do you want to accept the message?', user);
                    isCollisionAllowed = false;
                    setTimeout(() => {
                    isCollisionAllowed = true;
                    }, 5000)
                }
            }
            })
        })

        document.addEventListener("keyup", (e) => {  
            if(controller[e.key]){    
                controller[e.key].pressed = false  
            }
        })

        setInterval(() => {
            checkPlayerMovement()
        }, 1)

        function checkPlayerMovement() {
            player.playerMovement(ctx, canvas.width, canvas.height)
            players.forEach(user => {
                otherPlayer(user, ctx)
                if (user.testCollision(player, user.width / 2))
                {
                    console.log("collision")
                    if (isCollisionAllowed)
                    {
                        ConfirmDialog('Do you want to accept the message?', user);
                        isCollisionAllowed = false;
                        setTimeout(() => {
                            isCollisionAllowed = true;
                        }, 5000)
                    }
                }
            })
        }

        function moveMainCharacter(e)
        {
            if(controller[e.key]){    
                controller[e.key].pressed = true  
            }
            if (keyPress)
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
     * 
     * @param {Player} player 
     * @param {CanvasRenderingContext2D} ctx 
     */
    export function otherPlayer(player, ctx)
        {
            const image = new Image()
            // console.log(img);
            image.src = player.img;
            ctx.drawImage(image, player.position.x, player.position.y, player.width, player.height)
        }
    

    