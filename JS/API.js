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