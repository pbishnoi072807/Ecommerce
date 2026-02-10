let shoppingProduct = []
let productArRay = []
let tabIndex = 1

document.addEventListener('DOMContentLoaded', () => {
  let quary = new URLSearchParams(window.location.search)
  let q = (quary.get("q"))
  findProduct(q)

  let shop_cointainer = document.getElementById('shop_cointainer')
  console.log(productArRay)
  shopProduct(shop_cointainer, productArRay.slice((tabIndex - 1) * 12, (tabIndex * 12)))
  showPageNumber(productArRay.length)
})
function findProduct(q = null) {
  if (q == null) {
    productArRay = detail
  } else {
    for (const element of detail

    ) {
      if (element.productName.includes(q) || element.category.includes(q) || element.subCategory.includes(q)) {
        productArRay.push(element)
        searchInput.value = q
      } 
    }
  }
}


function shopProduct(mainDivx, productArray) {
  mainDivx.innerHTML = ""
  for (const element of productArray) {
    mainDivx.innerHTML += ` <div class="card_Cointainer" id="card_Cointainer"><div class="card" data-slug="${element.slug}">
          <div class="shirt_img">
            <img src="${element.image[0]}" alt="" class="my_shirt" height="100%" width="100%">
          </div>
          <div class="shirt_heading">
            <h3>${element.productName}</h3>
            <div class="star_icon">
              <i class="fa-solid fa-star" style="color: #FFD43B;"></i>
              <i class="fa-solid fa-star" style="color: #FFD43B;"></i>
              <i class="fa-solid fa-star" style="color: #FFD43B;"></i>
              <i class="fa-solid fa-star" style="color: #FFD43B;"></i>
              <i class="fa-solid fa-star-half" style="color: #FFD43B;"></i>
              4.5/5
 </div>
            <h1>${element.priceWithDiscount}</h1>
          </div>

        </div></div>
        `

  }
  handleProductClick()
}


function handleNextPreButton(){
  let next=document.getElementById("next")
  let previous=document.getElementById('previous')

  next.addEventListener('click',()=>{
    if(tabIndex>=6){
       showToastMassage("error", "no more product")
      tabIndex--
    }
     overlayLoder.classList.add('active')
      setTimeout(() => {
        overlayLoder.classList.remove('active')
      }, 1000)
       
    tabIndex++
     shopProduct(shop_cointainer, productArRay.slice((tabIndex - 1) * 12, (tabIndex * 12)))
  })
  previous.addEventListener('click',()=>{
     if(tabIndex<=1){
       showToastMassage("error", "no more product ")
      tabIndex++
      
    }
     overlayLoder.classList.add('active')
      setTimeout(() => {
        overlayLoder.classList.remove('active')
      }, 1000)
    tabIndex--
     shopProduct(shop_cointainer, productArRay.slice((tabIndex - 1) * 12, (tabIndex * 12)))
  })
}



function handleProductClick() {
  document.querySelectorAll(".card").forEach((card) => {
    card.addEventListener('click', () => {
      let slug = card.getAttribute('data-slug')
      window.location.href = '/pages/detail.html?slug=' + slug
    })
  })
}


function showPageNumber(numberOfProduct) {
  let buttons = document.getElementById('buttons')

  for (let index = 1; index <= Math.ceil(numberOfProduct / 12); index++) {
    buttons.innerHTML += ` <button class="number_btn " data-tab=${index}>${index}</button>`

  }
  handlePageNumberClick()
  handleNextPreButton()
}

function handlePageNumberClick() {
  let number_btn = document.querySelectorAll('.number_btn')
  number_btn.forEach(number => {
    number.addEventListener("click", () => {
       number_btn.forEach(number=>number.classList.remove('btn_active'))
       number.classList.add('btn_active')
      overlayLoder.classList.add('active')
      setTimeout(() => {
        overlayLoder.classList.remove('active')
      }, 1000)

    
      
      let tab = number.getAttribute("data-tab")
      tabIndex = tab
      shopProduct(shop_cointainer, productArRay.slice((tabIndex - 1) * 12, (tabIndex * 12)))

    })
  })
}