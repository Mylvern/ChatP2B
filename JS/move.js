import { ConfirmDialog } from "./dialogs.js";
let keyPress = true;
let isCollisionAllowed = true;
const DISTANCE_MOVED_ON_KEYPRESS = 7;
let direction = {direction:1}
    
    async function movement(player, players)
    {
        const controller = {  
            'w': {pressed: false},
            'a': {pressed: false},  
            's': {pressed: false},  
            'd': {pressed: false},
        }

        document.addEventListener("keydown", (e) => { 
        moveMainCharacter(controller, player, keyPress)

        player.playerMovement(ctx, canvas.width, canvas.height)
        players.forEach(user => {
            otherPlayer(false, user.position, direction, user.width, user.height)
            if (player.testCollision(user, IMG_WIDTH / 2))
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
            checkPlayerMovement(player, players)
        }, 1)
    }

    function checkPlayerMovement(player, players) {
        player.playerMovement(ctx, canvas.width, canvas.height)
        players.forEach(user => {
            otherPlayer(true, user.position, direction, user.width, user.height)
            if (user.testCollision(player, IMG_WIDTH / 2))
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

    function moveMainCharacter(controller, player)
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