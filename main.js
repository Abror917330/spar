let parent = document.querySelector('.pro')
let cartBtn = document.querySelector('#cartBtn')
let cartModal = document.querySelector('#cartModal')
let closeCart = document.querySelector('#closeCart')
let cartItems = document.querySelector('#cartItems')
let cartTotal = document.querySelector('#cartTotal')

function createCourse(el, index) {     // бекенд теги маалыматтардын верткасы ( data.js )
    return `
       <div class="pro-card">
          <img src="${el.img}" class="pro-img">
          <p class="pro-title">${el.title}</p>
          <span class="pro-price"> ${el.price} сом </span>
          <span class="pro-gramm"> ${el.gramm} gr </span>
          <button class="pro-btn" data-index="${index}">В корзину</button>
        </div>
    `
}




function renderCourses(data) {
    parent.innerHTML = data.map((el, index) => createCourse(el, index)).join('')
    let btns = document.querySelectorAll('.pro-btn')
    btns.forEach((btn) => {
        btn.addEventListener('click', (e) => {
            let index = e.target.getAttribute('data-index')
            addCart(index)
            console.log(index);
        })
    })

}

renderCourses(myProduct)

let cart = []

function addCart(index) {
    let secondProduct = myProduct[index]
    cart.push(secondProduct)
}

function renderCart() {
    let count = 0
    cartItems.innerHTML = cart.map((el, id) => {
        count += el.price
        return `
        <div class="cart-item">
        <p>${el.title} — ${el.price} сом, ${el.gramm} гр </p>
        <button class="cart-btn" data-cart-index="${id}"> &times </button>
      </div>
        `
    }).join('')
}

cartBtn.addEventListener('click', () => {
   renderCart()
    cartModal.style.display = 'block'
})

closeCart.addEventListener('click', () => {
    cartModal.style.display = 'none'
})

function renderCart(){
    let count = 0
    cartItems.innerHTML = cart.map((el,id)=>{
        count += el.price
        return `<div class="cart-item">
            <p>${el.title} — ${el.price} сом, ${el.gramm} гр </p>
            <button class="cart-btn" data-cart-index="${id}">&times;</button>
        </div>`
    }).join("")

    cartTotal.innerText = `Итого: ${count} сом`

    let delBtns = document.querySelectorAll(".cart-btn")
    delBtns.forEach(btn => {
        btn.addEventListener("click", (e) => {
            let delIndex = e.target.getAttribute("data-cart-index")
            cart.splice(delIndex, 1)
            renderCart()
        })
    })
}