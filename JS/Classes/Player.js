export class Player {
    #img
    #name
    #position
    #width
    #height

    constructor (img, name, position, width, height)
    {
        this.#img = img
        this.#name = name;
        this.#position = position
        this.#width = width
        this.#height = height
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

    /**
     * 
     * @param {Player} other 
     */
    testCollision(other, width)
    {
        if (Player.constructor.prototype.isPrototypeOf(other))
        {
            throw new Error("other must be of type Player")
        }
        return (this.position.x - other.position.x >= width / 5.75 * -2 && this.position.x - other.position.x < width / 5.75 * 2) && (this.position.y - other.position.y > width / 5.75 * -2 && this.position.y - other.position.y <= width / 5.75 * 2)
    }

    playerMovement(ctx, canvasWidth, canvasHeight)
    {
        ctx.fillStyle = "rgb(255,255,255)";
        ctx.fillRect(0, 0, canvasWidth, canvasHeight);
        console.log(this.position.x)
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