import { getUsers, move } from "./API.js";
import { Player } from "./Classes/Player.js";
import { ConfirmDialog } from "./dialogs.js";
let isCollisionAllowed = true;
const DISTANCE_MOVED_ON_KEYPRESS = 15;
let direction = {direction:1}
    
    export async function movement(ctx, canvas, player, players, token)
    {
        const controller = {  
            'w': {pressed: false},
            'a': {pressed: false},  
            's': {pressed: false},  
            'd': {pressed: false},
        }

        document.addEventListener("keydown",async (e) => { 
        moveMainCharacter(e)
        move(token, player.position.x, player.position.y)
        const response = await getUsers()
        const error = response.error; 
        const users = response.data;
        if (error != "")
        {
            throw new Error(error)
        }
        let y = 0;
        for (let i = 0; i < users.length - 1; i++) {
            if (users[i].username !== player.name)
            {
                players[i].position.x = users[y].pos_x
                players[i].position.y = users[y].pos_y
                y++
                // console.log(`In: `)
                // console.log(users[i])
            }
            else
            {
                y++
                players[i].position.x = users[y].pos_x
                players[i].position.y = users[y].pos_y
                y++
                // i--;
            }
        }
        player.playerMovement(ctx, canvas.width, canvas.height)
        players.forEach(user => {
            otherPlayer(user, ctx)
            if (player.testCollision(user, user.width / 2))
            {
                // console.log("collision")
                if (isCollisionAllowed)
                {
                    ConfirmDialog('Do you want to accept the message?', user, player, token);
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
            // console.log(players)
            checkPlayerMovement(players)
        }, 50)
        async function checkPlayerMovement(players) {
            const response = await getUsers()
            const users = response.data;
            // console.log(players)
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
                    if (isCollisionAllowed)
                    {
                        ConfirmDialog('Do you want to accept the message?', user, player, token);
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
     * 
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
    

    