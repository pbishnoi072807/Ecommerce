let username = null
let cartData = {}

// function clickbtn() {
//   let plus = document.getElementById("plus");
//   let minus = document.getElementById("minus");
//   let quantity = document.getElementById("quantity");

//   let count = 1;
//   plus.addEventListener("click", () => {
//     count++;
//     quantity.textContent = count;
//   });
//   minus.addEventListener("click", () => {
//     if (count > 1) {
//       count--;
//       quantity.textContent = count;
//     }
//   });
// }
// clickbtn()

function getLocalCartData() {
  cartData = JSON.parse(localStorage.getItem("cart")) || {}
}
function saveLocalCartData() {
  localStorage.setItem("cart", JSON.stringify(cartData))
}
function getUserCart() {
  return cartData[username]
}
function findProduct(arr) {
  let products = []
  for (const element of detail) {
    for (const arrelement of arr) {
      if (element.slug == arrelement.slug) {
       element.quantity=arrelement.qyt
       products.push(element)
       break
      }
    }
  }
  return products
}
document.addEventListener("DOMContentLoaded", () => {
  checkLogin()
  getLocalCartData()
  let userCartData = getUserCart()
  let cartproducts=findProduct(userCartData)
  console.log(cartproducts)
   cartShowProduct(cartproducts)
    subTotal(cartproducts)
})
function checkLogin() {
  for (const key in maindata) {
    if (maindata[key].islogined) {
      username = key
      return
    }
  }
  window.location.href = "/index.html"
}
function removeDoller(text){
  return text.slice(1,text.length)
}
function cartShowProduct(produtss){
let cart_items = document.getElementById('cart_items')
for(const element of produtss){
  cart_items.innerHTML +=` <div class="cart_item" id = "item_details">
        <img src="${element.image[0]}" alt="..." height="100%" width="100%">
        <div class="item_details">
          <div class="head">
            <h2>${element.productName}</h2>
          </div>
          <P>size:large</P>
          <p>color:white</p>
          <p class="price" id="price-${element.slug}">${element.priceWithDiscount}</p>
        </div>
        <div class="item_Action">
        <span class = "delete_icon" data-slug = "${element.slug}" >
        <i class="fa-solid fa-trash" style="color: #f90b0b;" id= "delete_icon"></i>
        </span>
           <div class="quantity">
             <button class ="minus" data-slug = "${element.slug}">-</button>
             <span id="${element.slug}" >${element.quantity}</span>
             <button class ="plus" data-slug = "${element.slug}">+</button>
          </div>
        </div>
      </div>`
}
 handelContolerClick()
 deleteProduct()
}
function changePrice(price,sign){
  let numprice = Number(price)
  let subtotall = document.getElementById("subtotall")
  let subTotalPrice = Number(removeDoller(subtotall.textContent))
  if(sign == "+"){
    subTotalPrice+=numprice
  }
  else{
    subTotalPrice-=numprice
  }
  subtotall.textContent="$"+subTotalPrice
document.getElementById("Discount").textContent = `$${Math.ceil((subTotalPrice*20)/100)}`
document.getElementById("total").textContent = `$${subTotalPrice - Math.ceil((subTotalPrice*20)/100)}`

}
function handelContolerClick(){
  let Allminus=document.querySelectorAll(".minus")
  let Allplus=document.querySelectorAll(".plus")

  Allminus.forEach(btn=>{
    btn.addEventListener("click",()=>{
      let slug=btn.getAttribute("data-slug")
      let qyt=document.getElementById(slug)
     let price = document.getElementById("price-"+slug)
     let currentqyt =Number(qyt.textContent)
     if(currentqyt>1){
       qyt.textContent = currentqyt-1
       let userCartData = getUserCart()
      for(const element of userCartData){
        if(element.slug ==slug){
        element.qyt = currentqyt-1
          break
        }
      }
      saveLocalCartData()
       changePrice(removeDoller(price.textContent),"-")
     }
     
    })
  })
  Allplus.forEach(btn=>{
    btn.addEventListener("click",()=>{
      let slug=btn.getAttribute("data-slug")
      let qyt=document.getElementById(slug)
      let price = document.getElementById("price-"+slug)
      qyt.textContent=Number(qyt.textContent)+1
      let userCartData = getUserCart()
      for(const element of userCartData){
        if(element.slug ==slug){
          element.qyt = Number(qyt.textContent)
          break
        }
      }
      saveLocalCartData()
      changePrice(removeDoller(price.textContent),"+")
    })
  })
}
function subTotal(arr){
let subTotalPrice = 0
for(const element of arr){
  subTotalPrice +=(element.priceWithDiscount*Number(element.quantity))
}
document.getElementById("subtotall").textContent = `$${subTotalPrice}`
document.getElementById("Discount").textContent = `$${Math.ceil((subTotalPrice*20)/100)}`
document.getElementById("total").textContent = `$${subTotalPrice - Math.ceil((subTotalPrice*20)/100)}`
}


function deleteProduct() {
  let delete_icon = document.querySelectorAll('.delete_icon')
  let cart_item = document.querySelectorAll('.cart_item')

  delete_icon.forEach(item => {
    item.addEventListener("click", () => {
      let slug = item.getAttribute("data-slug")
      for (const element of getUserCart()) {
        if (element.slug == slug) {
          let index = cartData[username].indexOf(element)
          cartData[username].splice(index, 1)
          saveLocalCartData()
          window.location.reload()
        }

      }
      item.parentElement.parentElement.remove()

    })
  })
}
