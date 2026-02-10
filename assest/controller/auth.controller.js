const API_KEY = "sk_all_li71d75056c925de3591c1c67368744f7e52fbd34d2bf90ae4"
const AUTH_API = "https://www.backcrafter.shop/api/v1/user/"

const DATA_LOGIN = "https://www.backcrafter.shop/api/v1/user/"
async function createUser(data) {
    let response = await fetch(`${AUTH_API}create`,{
        method:"POST",
        headers:{
            "Content-type":"application/json",
            "api-key":API_KEY
        },
        body:JSON.stringify({...data})
    })
    return response.json()
}


async function createLogin(loginData) {
    let login = await fetch(`${DATA_LOGIN}login`,{
        method:"POST",
        headers:{
            "Content-type": "application/json",
            "api-key":API_KEY
        },
        body:JSON.stringify({...loginData})
    })
     return login.json()
}

