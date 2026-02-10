let slug;
let cartData = {};

let secondpage_cointainer = document.getElementById("secondpage_cointainer");
function findProduct(slug) {
  for (const element of detail) {
    if (element.slug == slug) {
      return element;
    }
  }
}
function showImages(arr) {
  let gallery = document.getElementById("gallery");
  for (const element of arr) {
    gallery.innerHTML += `
  <div class="threeimg">
  <img src="${element}" alt="" height="100%" width="100%">
  </div>
  `;
  }
  getImage();
}
function showColor(arrays) {
  let Color = document.getElementById("Color");
  for (const element of arrays) {
    Color.innerHTML += `
       <div class = "colorgol select_color" style= "background-color: ${element.colorCode}"></div>    
   `;
  }
  Active();
  document.querySelectorAll(".select_color")[0].classList.add("active_color");
}
function getImage() {
  let threeimg = document.querySelectorAll(".threeimg");
  let main_image = document.getElementById("main_image");
  threeimg.forEach((image) => {
    image.addEventListener("click", () => {
      let imageTag = image.querySelector("img");
      main_image.src = imageTag.src;
    });
  });
}
function showSize(size) {
  let size_btn = document.getElementById("size_btn");
  for (const element of size) {
    size_btn.innerHTML += ` 
        <button class="size_buttons product_size" >${element.size}</button> 
       `;
  }
  showActive();
  document.querySelectorAll(".product_size")[0].classList.add("active_size");
}
function showActive() {
  let product_size = document.querySelectorAll(".product_size");
  product_size.forEach((item) => {
    item.addEventListener("click", () => {
      product_size.forEach((item) => item.classList.remove("active_size"));
      item.classList.add("active_size");
    });
  });
}
function Active() {
  let select_color = document.querySelectorAll(".select_color");
  select_color.forEach((itemcolor) => {
    itemcolor.addEventListener("click", () => {
      select_color.forEach((item) => item.classList.remove("active_color"));
      itemcolor.classList.add("active_color");
    });
  });
}

function findRelatedProduct(product) {
  let category = product.category;
  let subCategory = product.subCategory;

  let relatedProducts = [];

  detail.forEach((sub) => {
    if (sub.category == category && sub.subCategory == subCategory) {
      relatedProducts.push(sub);
    }
  });

  return relatedProducts;
}

function ShowProductIntoHtml(product) {
  secondpage_cointainer.innerHTML = `
  
  
   <div class="gallery" id="gallery">
     
      
    </div>
    <div class="main_image" >
      <img src="${product.image[1]}" id="main_image" alt="" height="100%" width="100%">
      <i class="fa-regular fa-heart heart_icon" id="heart_icon" style="color: #ef0000ff;"></i>
     
    </div>
    <div class="content">


      <h1 class="heading_onelife">${product.productName}</h1>
      <div class="yellow_star">
        <i class="fa-solid fa-star" style="color: #FFD43B;"></i>
        <i class="fa-solid fa-star" style="color: #FFD43B;"></i>
        <i class="fa-solid fa-star" style="color: #FFD43B;"></i>
        <i class="fa-solid fa-star" style="color: #FFD43B;"></i>
        <i class="fa-solid fa-star-half" style="color: #FFD43B;"></i>
        <span>4.5/5</span>
      </div>

      <div class="price">
        <h3 class="heading_third">${product.priceWithDiscount} <del class="opacity">${product.priceWithoutDiscount}</del> <button class="percentage_btn">${product.discount}</button></h3>
      </div>
<p>${product.description}</p>
<p>select color</p>
      <div id="Color">
       


      </div>
      <hr>
      <p>select size</p>
      <div class="size_btn" id="size_btn">
       
      </div>
      <hr>

      <div class="add_cart">
        <div class="white_cartbtn">
          <button class="add_cart1" id="minus">-</button><span id="quantity">1</span> <button class="add_cart1" id="plus">+</button>
        </div>
        <div class="blacky_btn">
          <button class="button_cartadd"
          id="blackbtn">Add to Cart</button>
           <button class="button_cartadd"
          id="gotocard" style="display:none"12WEZRXF5GC6  Bau   x>go  to cart</button>
        </div>
      </div>
    </div>
    <hr>
  
  
  `;

  showImages(product.image);
  showColor(product.color);
  showSize(product.size);
  clickbtn();
  clickblackbtn();
  IconColor();
}

function clickbtn() {
  let plus = document.getElementById("plus");
  let minus = document.getElementById("minus");
  let quantity = document.getElementById("quantity");

  let count = 1;
  plus.addEventListener("click", () => {
    count++;
    quantity.textContent = count;
  });
  minus.addEventListener("click", () => {
    if (count > 1) {
      count--;
      quantity.textContent = count;
    }
  });
}

function clickblackbtn() {
  let blackbtn = document.getElementById("blackbtn");
  let gotocard = document.getElementById("gotocard");
  blackbtn.addEventListener("click", (e) => {
    e.stopPropagation();
    let user = null;
    for (const key in maindata) {
      if (maindata[key].islogined) {
        user = key;
        break;
      }
    }

gotocard.addEventListener("click",()=>{
  window.location.href = "/pages/cart.html"
})





    if (user == null) {
      mainformm.style.visibility = "visible";
      mainformm.style.opacity = "1";
      mainformm.style.pointerEvents = "auto";
    } else {
      let quantity = document.getElementById("quantity");
      if (!cartData[user]) {
        cartData[user] = [];
      }
      cartData[user].push({
        slug: slug,
        qyt: quantity.textContent,
      });
      savecartdata();
      showToastMassage("success", "add to card sucessfully");
      blackbtn.style.display = "none";
      gotocard.style.display = "block";
    }
  });
}

function IconColor() {
  let heart_icon = document.getElementById("heart_icon");

  heart_icon.addEventListener("click", () => {
    heart_icon.classList.toggle("fa-solid");
  });
}

document.querySelectorAll(".card_divs").forEach((x) => {
  x.addEventListener("click", () => {
    console.log("clicked");
  });
});

function showRealtedProduct(arr) {
  let card_cointainer = document.getElementById("card_cointainer");
  for (const element of arr) {
    card_cointainer.innerHTML += ` <div class="card_divs" >
          <div class="card_image">
            <img src="${element.image[0]}" alt="" height="90%" width="100%">
          </div>
          <div class="content_div">
            <h2>${element.productName}</h2>
            <div class="star_icons">
              <div class="yellow_staricon">
                <i class="fa-solid fa-star" style="color: #FFD43B;"></i>
                <i class="fa-solid fa-star" style="color: #FFD43B;"></i>
                <i class="fa-solid fa-star" style="color: #FFD43B;"></i>
                <i class="fa-solid fa-star" style="color: #FFD43B;"></i>

              </div>
              <div class="rating">
                <p>4.0/5</p>
              </div>
            </div>
            <div class="price_heading">
              <h2>${element.priceWithDiscount} <del>${element.priceWithoutDiscount}</del></h2>
              <button class="off_btn">${element.discount}</button>
            </div>

          </div>

        </div>`;
  }
}

function getuserData() {
  let user = null;
  for (const key in maindata) {
    if (maindata[key].islogined) {
      user = key;
    }
    let signInform = document.getElementById("signInform");
    if (user == null) {
      // signInform.style.display = "block";
    } else {
      console.log(user);
      signInform.style.display = "none";
    }
  }
}

document.addEventListener("DOMContentLoaded", () => {
  let quary = new URLSearchParams(window.location.search);
  slug = quary.get("slug");
  getcartdata()
  let product = findProduct(slug);
  ShowProductIntoHtml(product);
  findRelatedProduct(product);
  let allRealtedProduct = findRelatedProduct(product);
  showRealtedProduct(allRealtedProduct);
});

let cart_icon = document.getElementById("cart_icon");
cart_icon.addEventListener("click", () => {
  let user = null;
  for (const key in maindata) {
    if (maindata[key].islogined) {
      user = key;
    }
    break;
  }
  if (user == null) {
    mainformm.style.visibility = "visible";
    mainformm.style.opacity = "1";
    mainformm.style.pointerEvents = "auto";
  } else {
    window.location.href = "/pages/cart.html?q=";
  }
});

function storedata() {
  maindata = JSON.parse;
}

function getcartdata() {
  cartData = JSON.parse(localStorage.getItem("cart")) || {};
}

function savecartdata() {
  localStorage.setItem("cart", JSON.stringify(cartData));
}
