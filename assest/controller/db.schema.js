const SCHEMA_API = "https://www.backcrafter.shop/api/v1/schema"
const BULK_CREATE = "https://www.backcrafter.shop/api/v1/store"
const API_KEY = "sk_all_li4e044249150849665d4325b19787847488e04b57cd505bc9"

let productschema = {
    name : "productss",
    fields : [
        {name : "productName", type : "string"},
        {name : "priceWithoutDiscount",type: "number"},
        {name : "priceWithDiscount", type:"number"},
        {name: "discount",type: "number"},
        {name: "discription",type:"String"},
        {name : "color", type :"array",fields:[
            {name:"colorName",type:"string"},
            {name:"colorCode",type:"string"},
            {name:"stock",type:"boolean"},
        ]},
        {name :"size",type:"array",fields:[
            {name:"size",type:"string"},
             {name:"priceIncrease",type:"string"},
              {name:"stock",type:"boolean"},

        ]},
        {name:"image",type:"array",required:true},
         {name:"category",type:"string",required:true},
         {name:"subCategory",type:"string",required:true},
         {name:"fabric",type:"string"},
         {name:"slug",type:"string",required:true},
    
    ]
}
let bannerSchema = {
    name:"banner",
    fields:[
        {name:"heading",type:"string"},
        {name:"desc",type:"string",required:true},
        {name:"offer",type:"number",required:true},
        {name:"brand",type:"string",required:true},
        {name:"quality",type:"number",required:true},
        {name:"product",type:"string",required:true},
        {name:"customer",type:"number",required:true},
        {name:"happy",type:"string",required:true},
        {name:"image",type:"string",required:true}
    ]
}

let OrderSchema= {
    name : "User_Order",
    fields:[
        {name:"user_id",type:"string",required:true},
        {name:"orders",type:"array",fields:[
{name:"product-slug", type:"string"},
{name:"quantity", type:"number"},
{name:"price", type:"number"},
{name:"date", type:"string"},
        ]},
    ]
}


let CartSchema= {
    name:"User_cart",
    fields:[
        {name:"user_id",type:"string",required:true},
        {
            name:"products",type:"array",fields:[
                {name:"product-slug",type:"string"},
                {name:"quantity",type:"number"},
                {name:"price",type:"number"}
            ]
        },
        {name:"cart_total",type:"number"}
    ]
}

async function createSchema(schema) {
    let response = await fetch(`${SCHEMA_API}/create`,{
        method:"POST",
        headers:{
            "Content-type":"application/json",
            "api-key":API_KEY
        },
        body:JSON.stringify({...schema})
    })
    let responseData = await response.json()
    console.log(responseData)
}

async function bulkcreateData(schema,data) {
    let response = await fetch(`${BULK_CREATE}/bulkcreate`,{
        method:"POST",
        headers:{
            "Content-type":"application/json",
            "api-key":API_KEY
        },
        body:JSON.stringify({schema:schema,data:data})
    })
    let responseData = await response.json()
    console.log(responseData)
}

createSchema(productschema)


