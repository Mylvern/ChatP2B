export class Messages
{
    static #messages
    static isCollisionAllowed

    static set messages (messages)
    {
        this.#messages = messages
    }

    static get messages ()
    {
        if (this.#messages == undefined)
        {
            this.#messages = [];
        }
        return this.#messages
    }
}