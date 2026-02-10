let cartData = {}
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
        element.quantity = arrelement.qyt
        products.push(element)
        break
      }
    }
  }
  return products
}
document.addEventListener("DOMContentLoaded",() => {
  checkLogin()
  getLocalCartData()
  let userCartData = getUserCart()
  let CartProducts = findProduct(userCartData) 
 checkOut(CartProducts)
subTotal(CartProducts)
})
function checkLogin() {
  for (const key in maindata) {
    if (maindata[key].islogined) {
      username = key
      return
    }
  }
}
function checkOut(productss){
  let tshirt_image=document.getElementById('tshirt_image')
  for (const element of productss) {
    tshirt_image.innerHTML+=`   <div class="image">
          <img src="${element.image[0]}" alt="" height="100%" width="100%">
        </div>
        <h3 class="check_para">${element.productName}</h3>
        <p class="check_para">${element.priceWithDiscount}</p>    `
  }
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

let placeorder = document.getElementById("placeorder")
placeorder.addEventListener("click",()=>{
  placeorder.classList.add("confirm");
  placeorder.textContent = "";
  setTimeout(()=>{
    window.location.href = "/index.html"
  },2000)
})