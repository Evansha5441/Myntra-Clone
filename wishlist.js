let  bagItems=[]
 let wishlistItems=[];
 function onLoad(){
 
 let bagItemsStr=localStorage.getItem('bagItems')
 bagItems = bagItemsStr ? JSON.parse(bagItemsStr):[];

 let wishlistStr=localStorage.getItem("wishlistItems");

 wishlistItems=wishlistStr?JSON.parse(wishlistStr):[];

 displayBagIcon();
 displayWishlistIcon();
 displayWishlistItems();
const user = JSON.parse(localStorage.getItem("user"));

const profileName = document.querySelector("#profile-name");

if(user && profileName){

    const firstName = user.name.split(" ")[0];

    profileName.innerText = `Hi, ${firstName}`;
}
 }
onLoad();


 function addToBag(itemId){
  console.log(itemId);
   bagItems.push(itemId)
   displayBagIcon()
   localStorage.setItem('bagItems',JSON.stringify(bagItems))
}
function toggleWishlist(itemId){

    if(wishlistItems.includes(itemId)){
        wishlistItems = wishlistItems.filter(id => id !== itemId);
    }
    else{
        wishlistItems.push(itemId);
    }

    localStorage.setItem(
        "wishlistItems",
        JSON.stringify(wishlistItems)
    );

    displayWishlistIcon();
    displayWishlistItems();

}
function loadWishlistObjects(){
    return wishlistItems.map(id =>
    items.find(item => item.id === id)
);
}

function displayWishlistItems(){

    const container = document.querySelector(".wishlist-items-container");

    const wishlistObjects = loadWishlistObjects();

    let innerHTML = "";

    wishlistObjects.forEach(item=>{

        innerHTML += generateWishlistHTML(item);

    });

    container.innerHTML = innerHTML;

}
function generateWishlistHTML(item){

return `

<div class="bag-item-container">

<div class="item-left-part">

<img src="${item.item_image}">

</div>

<div class="item-right-part">

<div class="company">${item.company}</div>

<div class="item-name">${item.item_name}</div>

<div class="price-container">

<span class="current-price">Rs ${item.current_price}</span>

<span class="original-price">Rs ${item.original_price}</span>

<span class="discount-percentage">${item.discount}% OFF</span>

</div>
<button
class="btn-add-bag"
onclick="moveToBag('${item.id}')">

Move To Bag

</button>

</div>

<div
class="remove-from-cart"
onclick="toggleWishlist('${item.id}')">

✕

</div>

</div>

`;

}
function moveToBag(itemId){

    if(!bagItems.includes(itemId)){

        bagItems.push(itemId);

        localStorage.setItem(
            "bagItems",
            JSON.stringify(bagItems)
        );

    }

    toggleWishlist(itemId);

    displayBagIcon();

}

function displayBagIcon(){
    let bagItemsCountElement=document.querySelector(".bag-item-count")
    if(bagItems.length>0){
        bagItemsCountElement.style.visibility="visible"
     bagItemsCountElement.innerText=bagItems.length
    }else{
  bagItemsCountElement.style.visibility="hidden"

    }
   
}



      



//wishlist

function displayWishlistIcon(){
  let wishlistCountElement=document.querySelector(".wishlist-count");

  if(wishlistItems.length>0){
    wishlistCountElement.style.visibility="visible";
    wishlistCountElement.innerText=wishlistItems.length;

  }else{
    wishlistCountElement.style.visibility="hidden";
  }
}


const menBtn = document.querySelector("#men");
const womenBtn = document.querySelector("#women");
const kidsBtn = document.querySelector("#kids");
const homeBtn = document.querySelector("#home");
const beautyBtn = document.querySelector("#beauty");
const logo = document.querySelector("#logo");

logo?.addEventListener("click", () => {
    window.location.href = "myntra.html";
});

menBtn?.addEventListener("click", () => {
    window.location.href = "myntra.html?category=men";
});

womenBtn?.addEventListener("click", () => {
    window.location.href = "myntra.html?category=women";
});

kidsBtn?.addEventListener("click", () => {
    window.location.href = "myntra.html?category=kids";
});

homeBtn?.addEventListener("click", () => {
    window.location.href = "myntra.html?category=home";
});

beautyBtn?.addEventListener("click", () => {
    window.location.href = "myntra.html?category=beauty";
});

const user = JSON.parse(localStorage.getItem("user"));

const loginText = document.querySelector("#mobile-login-text");
const loginLink = document.querySelector("#mobile-login-link");

if(user){

    const firstName = user.name.split(" ")[0];

    loginText.innerText = `Hi, ${firstName}`;

    // Login page par na le jaaye
    loginLink.href = "#";

}else{

    loginText.innerText = "Login";

    loginLink.href = "login.html";

}