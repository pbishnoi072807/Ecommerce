let maindata = {}
let overlayprofile = document.getElementById("overlay-profile")
let login = document.getElementById('login')
let logout = document.getElementById("logout")
let loginuser = document.getElementById("loginuser")
let ToastNoticfation = document.getElementById("ToastNoticfation")
let overlayLoder = document.getElementById("overlay-loder")
let submit_form = document.getElementById('submit_form')
let searchInput = document.getElementById("searchInput")

document.addEventListener("keypress", (e) => {
   if (e.key == "Enter") {
      if(searchInput.value.trim()==""){
         return
      }else{
         window.location.href="/pages/shop.html?q="+encodeURIComponent(searchInput.value.trim())
      }
   }
   
})


submit_form.addEventListener("click", () => {
  showToastMassage("success","registration done...")
    mainformm.style.visibility = "visible"
   mainformm.style.opacity = "1"
   mainformm.style.pointerEvents = "auto"

})

function handelLogin(username) {
   for (const key in maindata) {
      maindata[key].islogined = false
   }
   maindata[username].islogined = true
   saveLocalData(maindata)
   handelIslogin(username)
}



function handelIslogin(username = undefined) {
   if (!username) {
      for (const key in maindata) {
         if (maindata[key].islogined) {
            showIntoHtml(key)
            return
         }
      }
   }
   else {
      showIntoHtml(username)
   }
}


function showIntoHtml(username) {
   if (username) {
      loginuser.textContent = "Hello " + username
      butn.style.display = "none"
      logout.style.display = "block"
      logout.setAttribute("data-username", username)
   } else {
      loginuser.textContent = "Hello User"
      butn.style.display = "block"
      logout.style.display = "none"
   }
}



logout.addEventListener("click", () => {
   let username = logout.getAttribute("data-username")
   maindata[username].islogined = false
   saveLocalData(maindata)
   showIntoHtml()
   showToastMassage("success", "logout done....")
   overlayprofile.style.visibility = "hidden"
   overlayprofile.style.opacity = "0"
   overlayprofile.style.pointerEvents = "none"
})


login.addEventListener('click', (e) => {
   e.stopPropagation()
   overlayprofile.style.visibility = "visible"
   overlayprofile.style.opacity = "1"
   overlayprofile.style.pointerEvents = "auto"
})

document.addEventListener("click", () => {
   overlayprofile.style.visibility = "hidden"
   overlayprofile.style.opacity = "0"
   overlayprofile.style.pointerEvents = "none"
})

overlayprofile.addEventListener('click', (e) => e.stopPropagation())


let mainformm = document.getElementById("mainformm")
let butn = document.getElementById("butn")
butn.addEventListener('click', (e) => {
   e.stopPropagation()
   mainformm.style.visibility = "visible"
   mainformm.style.opacity = "1"
   mainformm.style.pointerEvents = "auto"
   overlayprofile.style.visibility = "hidden"

})

// document.addEventListener('click',()=>{
//     mainformm.style.visibility="hidden"
//    mainformm.style.opacity="0"
//    mainformm.style.pointerEvents="none"

// })
let registeration_form = document.getElementById("registeration_form")
let signUpBtnSpan = document.getElementById('signUpBtnSpan')
signUpBtnSpan.addEventListener('click', (e) => {
   e.stopPropagation()
   registeration_form.style.visibility = "visible"
   registeration_form.style.opacity = "1"
   registeration_form.style.pointerEvents = "auto"
   mainformm.style.visibility = "hidden"

})


// document.addEventListener('click',()=>{
//     registeration_form.style.visibility="hidden"
//   registeration_form.style.opacity="0"
//    registeration_form.style.pointerEvents="none"

// })


document.getElementById('signInform').addEventListener("submit", async(e) => {
   e.preventDefault()
   const loginUser = document.getElementById("loginUser")
   const loginPass = document.getElementById("loginPass")
   Formlogin(loginUser.value, loginPass.value)

   let login = {
      username:loginUser.value,
      password:loginPass.value
   }
   console.log(login)
   let userLogin = await createLogin(login)
   console.log(userLogin)

}

)




function GetLocalData() {
   maindata = JSON.parse(localStorage.getItem('user')) || {}
   console.log(maindata)

}
function saveLocalData(data) {
   localStorage.setItem('user', JSON.stringify(data))
}

document.addEventListener("DOMContentLoaded", () => {
   overlayLoder.classList.add("active")
   setTimeout(() => {

      overlayLoder.classList.remove("active")
   }, 2000)
   GetLocalData()
   handelIslogin()

})

document.getElementById("registeration_form").addEventListener('submit',async (e) => {
   e.preventDefault()
   let User = document.getElementById('User')
   let email = document.getElementById('email')
   let contact_no = document.getElementById('contact_no')
   let passward = document.getElementById('passward')
   let Enter = document.getElementById('Enter')


   if (passward.value != Enter.value) {
      alert("passward don't match")
      return
   }

   maindata[User.value] = {
      User: User.value,
      email: email.value,
      contact_no: contact_no.value,
      passward: passward.value,
      islogined: true
   }
   
   let userData = {
      username:User.value,
      email:email.value,
      phoneNumber:"1234567890",
      password:passward.value,
      role:"user"
   }
   console.log(userData)
   let responseUser = await createUser(userData)
   console.log(responseUser)
   document.getElementById('registeration_form').reset()

   registeration_form.style.visibility = "hidden"
   registeration_form.style.opacity = "0"
   registeration_form.style.pointerEvents = "none"

})
registeration_form.addEventListener("click",(e)=>e.stopPropagation())

function Formlogin(User, passward) {
   console.log(maindata)
   if (User === maindata[User].User && passward === maindata[User].passward) {
      showToastMassage("success", "login successfully")
      handelLogin(User)
      mainformm.style.visibility = "hidden"
      mainformm.style.opacity = "0"
      mainformm.style.pointerEvents = "none"
   }
   else {
     
      
   }


}
let circle = document.querySelector('.circle')
let Status = document.getElementById('Status')
let cross = document.getElementById("cross")
cross.addEventListener("click", () => {
   ToastNoticfation.classList.remove('active')
})
let status_massage = document.getElementById('status_massage')
let root = document.documentElement

function showToastMassage(result, massage) {
   if (result == "success") {
      root.style.setProperty('--toast-color', "blue")
      circle.classList.remove('fa-xmark')
      circle.classList.add('fa-circle-check')
      Status.textContent = "success"
      status_massage.textContent = massage
   }

   else {
      root.style.setProperty('--toast-color', "red")
      Status.textContent = "error"
      status_massage.textContent = massage
   }
   ToastNoticfation.classList.add('active')
   setTimeout(() => {
      ToastNoticfation.classList.remove('active')
   }, 4700)
}








