const icons = document.querySelector("#burger-icons")
const burger = document.querySelector("#burger")
const closeIcon=document.querySelector("#close")
const mobile = document.querySelector(".mobile-list")

icons.addEventListener("click",function(){
    burger.classList.toggle("hide")
    closeIcon.classList.toggle("hide")
    mobile.classList.toggle("show-mobile")
})