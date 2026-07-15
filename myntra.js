 let  bagItems=[]
 let wishlistItems=[];
 
 function onLoad(){
 
 let bagItemsStr=localStorage.getItem('bagItems')
 bagItems = bagItemsStr ? JSON.parse(bagItemsStr):[];

 let wishlistStr=localStorage.getItem("wishlistItems");

 wishlistItems=wishlistStr?JSON.parse(wishlistStr):[];
 displayItemonHomePage();
 displayBagIcon();
 displayWishlistIcon();
  const params = new URLSearchParams(window.location.search);
 const category = params.get("category");

 if(category){
    filterCategory(category);
 }
 const user = JSON.parse(localStorage.getItem("user"));

const profileName = document.querySelector("#profile-name");

if(user && profileName){

    const firstName = user.name.split(" ")[0];

    profileName.innerText = `Hi, ${firstName}`;
}
 }
onLoad();

function showToast(message){
  const toast=document.querySelector("#toast");
  toast.innerText=message;
  toast.classList.add("show");
  setTimeout(()=>{
    toast.classList.remove("show");
  },2000)
}


 function addToBag(itemId){
  console.log(itemId);
   bagItems.push(itemId)
   displayBagIcon()
   localStorage.setItem('bagItems',JSON.stringify(bagItems))
   showToast("🛍 Added to Bag");
}
function toggleWishlist(itemId){
  if(wishlistItems.includes(itemId)){
    wishlistItems=wishlistItems.filter(id => id !== itemId);
    showToast("💔 Removed from Wishlist");
  }
  else{
    wishlistItems.push(itemId);
    showToast("❤️ Added to Wishlist");
  }
  localStorage.setItem("wishlistItems",JSON.stringify(wishlistItems));
  displayWishlistIcon();
  displayItemonHomePage();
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
function displayItemonHomePage(products=items){
let itemContainerElement=document.querySelector(".items_container");


let innerHTML=" "
products.forEach(item=>{
    innerHTML += `<div class="item-container"
    onClick="openProduct('${item.id}')">

    <img class="item-image" src="${item.item_image}" alt="img"/>
        <button
  class="wishlist-btn"
       onClick="event.stopPropagation();
       toggleWishlist('${item.id}')">

   <i class="${
wishlistItems.includes(item.id)
? 'fa-solid fa-heart'
: 'fa-regular fa-heart'
}"></i>

</button>
    <div class="product-details">

        <div class="rating">
            ${item.rating.start}⭐ ${item.rating.end}
   
        </div>

        <div class="company">${item.company}</div>

        <div class="item-name">${item.item_name}</div>

        <div class="price">
            <span class="current-price">Rs${item.current_price}</span>
            <span class="original-price">Rs${item.original_price}</span>
            <span class="discount">(${item.discount}% OFF)</span>
        </div>

        <button class="btn-add-bag"
            onClick="event.stopPropagation();
            addToBag('${item.id}')">
            <i class="fa-solid fa-bag-shopping"></i>
            Add To Bag
        </button>

    </div>

</div>`
})
itemContainerElement.innerHTML = innerHTML
}

// slider

const slides = document.querySelectorAll(".slide");
const dots = document.querySelectorAll(".dot");

let currentSlide=0;
showSlide(currentSlide);
function showSlide(index){
  slides.forEach(slide=>{
    slide.classList.remove("active");
  });
  dots.forEach(dot=>{
    dot.classList.remove("active");
  });
   slides[index].classList.add("active");
    dots[index].classList.add("active");
}
  
function nextSlide(){
  currentSlide++;

  if(currentSlide >= slides.length){
    currentSlide=0;
  }
  showSlide(currentSlide);
}

//autoplay after 3sec

setInterval(nextSlide,3000);

//click on dots

dots.forEach((dot,index)=>{
  dot.addEventListener("click",()=>{
    currentSlide=index;
    showSlide(currentSlide);
  });
});
      
 //search func

 const searchBox = document.querySelector("#search-box");
 const heroSlider=document.querySelector("#hero-slider");
 const trendingSection=document.querySelector("#trending-section");

 searchBox.addEventListener("input",function(){
  const searchText = searchBox.value.toLowerCase().trim();
  if(searchText === ""){
    heroSlider.style.display="block";
    trendingSection.style.display="block";
  }
  else{
    heroSlider.style.display="none";
    trendingSection.style.display="none";
  }
  const filteredProducts = items.filter(item=>
    item.company.toLowerCase().includes(searchText)||
      item.item_name.toLowerCase().includes(searchText)
  );
  displayItemonHomePage(filteredProducts);
 })

 //navbar

const menBtn = document.querySelector("#men");
const womenBtn = document.querySelector("#women");
const kidsBtn = document.querySelector("#kids");
const homeBtn = document.querySelector("#home");
const beautyBtn = document.querySelector("#beauty");
const logo = document.querySelector("#logo");

function filterCategory(category){
  const filteredProducts=items.filter(item => item.category === category);

  displayItemonHomePage(filteredProducts);

  document.querySelector("#hero-slider").style.display="none";
  document.querySelector("#trending-section").style.display="none";

}
womenBtn.addEventListener("click",()=>{

    filterCategory("women");

});

menBtn.addEventListener("click",()=>{

    filterCategory("men");

});

kidsBtn.addEventListener("click",()=>{

    filterCategory("kids");

});

homeBtn.addEventListener("click",()=>{

    filterCategory("home");

});

beautyBtn.addEventListener("click",()=>{

    filterCategory("beauty");

});
logo.addEventListener("click",()=>{

    displayItemonHomePage(items);

    document.querySelector("#hero-slider").style.display="block";
    document.querySelector("#trending-section").style.display="block";

    searchBox.value="";

});

//wishlist

function displayWishlistIcon(){

    const wishlistCountElement = document.querySelector(".wishlist-count");

    if(!wishlistCountElement) return;

    if(wishlistItems.length > 0){
        wishlistCountElement.style.visibility = "visible";
        wishlistCountElement.innerText = wishlistItems.length;
    }else{
        wishlistCountElement.style.visibility = "hidden";
    }

}


//sort prices

const sortSelect=document.querySelector("#sort-select");

sortSelect.addEventListener("change",()=>{
  let sortedItems=[...items];
  switch (sortSelect.value){
    case "low-high":
      sortedItems.sort((a,b)=> a.current_price - b.current_price);
      break;
    case "high-low":
      sortedItems.sort((a,b)=> b.current_price - a.current_price);
      break;
    case "rating":
      sortedItems.sort((a,b)=> b.rating.start - a.rating.start);
      break;
    case "discount":
      sortedItems.sort((a,b)=> b.discount - a.discount);
      break;
    default:
      sortedItems=[...items];
  }
  displayItemonHomePage(sortedItems);
});


//clickable cards

function openProduct(id){
  window.location.href=`product.html?id=${id}`;
}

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

