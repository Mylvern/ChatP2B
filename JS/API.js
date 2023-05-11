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
            return {data: json.data.token, error: ""}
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
            return {data: json, error: ""}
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