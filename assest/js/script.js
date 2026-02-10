let banner = [
  {
    heading: "FIND CLOTHES THAT MATCH YOUR STYLE",
    desc: "Browse through our diverse range of meticulously crafted garments designed to bring out your individuality and cater to your sense of style.",
    offer: "200+",
    brand: "International brands",
    quality: "2000+",
    product: "High-quality products",
    customer: "30,000+",
    happy: "Happy customers",
    image: "/assest/images/ooo.png"
  },
  {
    heading: "ELEVATE YOUR STREETWEAR GAME",
    desc: "Discover trendy urban outfits that combine comfort with cutting-edge fashion for a bold, effortless look.",
    offer: "150+",
    brand: "Top street brands",
    quality: "1800+",
    product: "Exclusive streetwear items",
    customer: "25,000+",
    happy: "Satisfied shoppers",
    image: "/assest/images/family.png"
  },
  {
    heading: "STEP INTO TIMELESS ELEGANCE",
    desc: "Explore our collection of classic and sophisticated outfits perfect for every formal occasion.",
    offer: "100+",
    brand: "Luxury designers",
    quality: "1500+",
    product: "Elegant formal wear",
    customer: "20,000+",
    happy: "Delighted clients",
    image: "/assest/images/yellow.png"
  },
  {
    heading: "UNLEASH YOUR FITNESS FASHION",
    desc: "Get the perfect balance of performance and style with our activewear made for every workout routine.",
    offer: "120+",
    brand: "Global sports brands",
    quality: "2500+",
    product: "Durable gym apparel",
    customer: "35,000+",
    happy: "Active customers",
    image: "/assest/images/mm.png"
  },
  {
    heading: "LUXURY WINTER COLLECTION",
    desc: "Stay warm and stylish with our premium coats, sweaters, and accessories made for the cold season.",
    offer: "80+",
    brand: "Premium winter brands",
    quality: "1000+",
    product: "Cozy winter essentials",
    customer: "15,000+",
    happy: "Warm customers",
    image: "/assest/images/jj.png"
  },
  {
    heading: "SUMMER STYLE ESSENTIALS",
    desc: "Bright colors, breezy fabrics, and light designs—everything you need for the perfect summer vibe.",
    offer: "170+",
    brand: "Trending summer brands",
    quality: "2100+",
    product: "Cool summer outfits",
    customer: "28,000+",
    happy: "Beach lovers",
    image: "/assest/images/skin.png"
  },
  {
    heading: "DEFINE YOUR BUSINESS STYLE",
    desc: "Dress to impress with our premium office wear collection designed for comfort and professionalism.",
    offer: "90+",
    brand: "Top formalwear labels",
    quality: "1400+",
    product: "Elegant office outfits",
    customer: "18,000+",
    happy: "Corporate clients",
    image: "/assest/images/saree.png"
  },
  {
    heading: "EXPLORE BOHEMIAN FASHION",
    desc: "Embrace your free-spirited side with flowy designs, vibrant patterns, and earthy tones.",
    offer: "110+",
    brand: "Boho-inspired brands",
    quality: "1600+",
    product: "Unique bohemian pieces",
    customer: "22,000+",
    happy: "Creative souls",
    image: "/assest/images/perfectt.png"
  },
  {
    heading: "MODERN MEN'S COLLECTION",
    desc: "Upgrade your wardrobe with our latest men's fashion pieces that combine comfort, confidence, and class.",
    offer: "130+",
    brand: "Men's fashion labels",
    quality: "1900+",
    product: "Stylish menswear",
    customer: "27,000+",
    happy: "Gentlemen customers",
    image: "/assest/images/girll.png"
  },
  {
    heading: "CHIC CASUAL EVERYDAY LOOKS",
    desc: "From simple tees to denim favorites, find casual wear that fits your daily lifestyle effortlessly.",
    offer: "160+",
    brand: "Everyday brands",
    quality: "2300+",
    product: "Casual daily outfits",
    customer: "32,000+",
    happy: "Everyday shoppers",
    image: "/assest/images/pp.png"
  }
];
let bannercontainer = document.getElementById('bannercontainer')
let new_arrivals = document.getElementById("new_arrivals")
let top_sellingg = document.getElementById("top_sellingg")
let veiw_all = document.getElementById("veiw_all")
let veiw_all1 = document.getElementById("veiw_all1")
veiw_all.addEventListener("click",()=>{
  showproduct(top_sellingg,Homeproduct.slice(8,12))
})
veiw_all1.addEventListener("click",()=>{
  showproduct(new_arrivals,Homeproduct.slice(12,16))
})
let Homeproduct = []
function showbanner() {
  for (const element of banner) {
    bannercontainer.innerHTML += ` <div class="main-conatiner slide">
     <div class="main-conatiner2">
      <div class="main">
        <h1 class="heading">${element.heading}</h1>
        <p>${element.desc}</p>
        <button class="btn">Shop Now</button>
        <div class="numbers">
          <div class="brands">
            <h2 class="header">${element.offer}+</h2>
            <p>${element.brand}</p>
          </div>
          <div class="brands">
            <h2 class="header">${element.quality}</h2>
            <p>${element.product}</p>
          </div>
          <div class="brands">
            <h2 class="header">${element.customer}</h2>
            <p>${element.happy}</p>
          </div>
        </div>
      </div>

      <div class="photo_div">
        <img src = "${element.image} "alt="" height="100%" width="100%">

      </div>
    </div>
   </div>`
  }
}
function slider(index) {
  let slides = document.querySelectorAll(".slide")
  slides.forEach((slide) => {
    slide.style.transition = "all 0.3s ease"
    slide.style.transform = ` translateX(-${index * 100}%)`
  })

}
let index = 0
function startSlider() {
  setInterval(() => {
    slider(index)
    index++
    let slides = document.querySelectorAll(".slide")
    if (index >= slides.length) {
      index = 0
    }
  }, 2000)

}
function showproduct(mainDiv, productArr) {
  for (const element of productArr) {
    mainDiv.innerHTML += `  
    <a href="/pages/detail.html?slug=${element.slug}"><div class="card" data-slug="${element.slug}">
            <div class="shirt_img" >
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


          </div>
</a>
    `
  }
}
function handleshowintohtml(index = 1) {
  showproduct(new_arrivals, Homeproduct.slice(0, 4))
  showproduct(top_sellingg, Homeproduct.slice(4, 8))

}
handleshowintohtml()
document.querySelectorAll('.card').forEach((x) => {

  x.addEventListener('click', () => {
    

  });
});
showbanner()
startSlider()

document.addEventListener("DOMContentLoaded",async()=>{
  let response = await all ("productss")
  if(response.success){
    Homeproduct= response.data
    handleshowintohtml()
    overlayLoder.classList.remove("active")
  }
  else{
    alert("check internet connection")
  }
})
