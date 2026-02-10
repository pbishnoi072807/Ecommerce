const DATA_API = "https://www.backcrafter.shop/api/v1/store"
async function findOne(schema,data={}) {
    let response = await fetch(`${DATA_API}/findone`,{
        method:"POST",
        headers:{
            "Content-type" : "application/json",
            "api-key": API_KEY
        },
        body:JSON.stringify({schema,data:{...data}})
    })
    return response.json()
}

async function all(schema) {
    let response = await fetch(`${DATA_API}/all`,{
        method:"POST",
        headers:{
            "Content-type" : "application/json",
            "api-key": API_KEY
        },
        body:JSON.stringify({schema})
    })
    return response.json()
}
