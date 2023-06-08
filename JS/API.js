/*
    Authors : Theo Neusser | Bastien Schneider
    Project : Chat P2B
    Description : API script, contains all the functions that call the API
    Date of beginning : 27.04.2023
    Date of end : 08.06.2023
    File : API.js
    Version : 1
*/

/**
 * Connects the user
 * @param {string} username 
 * @param {string} password 
 * @returns 
 */
export async function connect(username, password)
{
    const response = await fetch("https://edu.pellaux.net/m294/chat-p2b/signin.php", {
        method:"POST",
        body:JSON.stringify({username:username, password:password})
    })

    try {
        
        if (response.ok)
        {
            const json = await response.json()
            return {data: json.data, error: ""}
        }
        else
        {
            const error = await response.text()
            return {error:error};
        }
    }
    catch (ex)
    {
        throw new Error(ex);
    }
    
    
}

/**
 * Gets a single user by id
 * @param {Number} id 
 * @returns 
 */
export async function getUser(id)
{
    const response = await fetch(`https://edu.pellaux.net/m294/chat-p2b/users.php?id=${id}`)
    try {
        if (response.ok)
        {
            const json = await response.json()
            return {data: json.data, error: ""}
        }
        else
        {
            const error = await response.text()
            return {error:error};
        }
    }
    catch (ex)
    {
        throw new Error(ex);
    }
}

/**
 * Gets all users
 * @returns 
 */
export async function getUsers()
{
    const response = await fetch("https://edu.pellaux.net/m294/chat-p2b/users.php")
    try {
        if (response.ok)
        {
            const json = await response.json()
            return {data: json.data, error: ""}
        }
        else
        {
            const error = await response.text()
            return {error:error};
        }
    }
    catch (ex)
    {
        throw new Error(ex);
    }
}

/**
 * Sends the new player's x and y values to the API
 * @param {string} token token to make the call possible 
 * @param {Number} x 
 * @param {Number} y 
 * @returns 
 */
export async function move(token, x, y)
{
    const response = await fetch("https://edu.pellaux.net/m294/chat-p2b/move.php", {
          method:"POST",
          body: JSON.stringify({
            pos_x:x,
            pos_y:y
          }),
          headers: {
            "Authorization": `Bearer ${token}`
          }
        });

    try
    {
        if (response.ok)
        {
            const json = await response.json()
            return {data: json.data, error: ""}
        }
        else
        {
            const error = await response.text()
            return {error:error};
        }
    }
    catch (ex)
    {
        throw new Error(ex);
    }

} 

/**
 * Gets messages with the given contact
 * @param {string} token token to make the call
 * @param {string} contact id of the contact
 * @returns 
 */
export async function getMessages(token, contact){
    const response = await fetch(`https://edu.pellaux.net/m294/chat-p2b/messages.php?contact=${contact}`, {
        method: "GET",
        headers: {
            "Authorization": `Bearer ${token}`
        }
    })

    try
    {
        if (response.ok)
        {
            const json = await response.json()
            return {data: json.data, error: ""}
        }
        else
        {
            const error = await response.text()
            return {error:error}
        }
    }
    catch (ex)
    {
        throw new Error(ex)
    }
}

/**
 * Sends message to the given contact
 * @param {string} token token to make the call
 * @param {string} contact id of the contact to send the message to
 * @param {string} message message to send
 * @returns 
 */
export async function sendMessage(token, contact, message)
{
    const response = await fetch("https://edu.pellaux.net/m294/chat-p2b/messages.php", {
        method:"POST",
        body: JSON.stringify({
            contact: contact,
            message: message
        }),
        headers: {
            "Authorization" : `Bearer ${token}`
        }
    });

    try
    {
        if (response.ok)
        {
            const json = await response.json();
            return {data: json.data, error: ""};
        }
        else
        {
            const error = await response.text();
            return {error:error};
        }
    }
    catch (ex)
    {
        throw new Error(ex);
    }
}