export class Player {
    #img
    #position
    #width

    constructor (img, position, width)
    {
        this.#img = img
        this.#position = position
        this.#width = width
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


}