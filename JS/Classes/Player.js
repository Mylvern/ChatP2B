export class Player {
    #img
    #name
    #position
    #width
    #height
    #keyPress
    #id
    #talkingTo

    constructor (img, name, position, width, height, keyPress, id, talkingTo)
    {
        this.#img = img
        this.#name = name;
        this.#position = position
        this.#width = width
        this.#height = height
        this.#keyPress = keyPress
        this.#id = id;
        this.#talkingTo = talkingTo
    }

    get talkingTo ()
    {
        return this.#talkingTo;
    }

    set talkingTo (talkingTo)
    {
        this.#talkingTo = talkingTo;
    }

    get id ()
    {
        return this.#id
    }

    set id (id)
    {
        this.#id = id;
    }

    get keyPress ()
    {
        return this.#keyPress
    }

    set keyPress (keyPress)
    {
        this.#keyPress = keyPress
    }

    get name ()
    {
        return this.#name;
    }

    set name (name)
    {
        this.#name = name;
    }

    get height ()
    {
        return this.#height;
    }
    set height (height)
    {
        this.#height = height
    }

    get position ()
    {
        return this.#position
    }

    set position (position)
    {
        this.#position = position
    }

    get img ()
    {
        return this.#img;
    }

    get width ()
    {
        return this.#width
    }

    set width (width)
    {
        this.#width = width
    }

    /**
     * 
     * @param {Player} other 
     */
    testCollision(other, radius)
    {
        const dx = this.position.x - other.position.x;
        const dy = this.position.y - other.position.y;
        const distance = Math.sqrt(dx * dx + dy * dy)
        if (Player.constructor.prototype.isPrototypeOf(other))
        {
            throw new Error("other must be of type Player")
        }
        return distance < radius * 2;
    }

    playerMovement(ctx, canvasWidth, canvasHeight)
    {
        ctx.fillStyle = "rgb(255,255,255)";
        ctx.fillRect(0, 0, canvasWidth, canvasHeight);
        if (this.position.x < 0)
        {
            this.position.x = 0;
        }
        if (this.position.x > canvasWidth - this.#width)
        {
            this.position.x = canvasWidth - this.#width
        }
        if (this.position.y < 0)
        {
            this.position.y = 0
        }
        if (this.position.y > canvasHeight - this.#height)
        {
            this.position.y = canvasHeight - this.#height
        }

        this.drawCircle(ctx)
    }

    drawCircle(ctx)
    {
        const img = new Image()
        img.src = this.#img
        ctx.drawImage(img, this.#position.x, this.#position.y, this.#width, this.#height)
    }
}