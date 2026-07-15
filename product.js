const params = new URLSearchParams(window.location.search);
const productId = params.get("id");

const product = items.find(item => item.id == productId);

if (!product) {
    window.location.href = "myntra.html";
}

// ---------------- PRODUCT DETAILS ----------------

document.querySelector("#product-image").src = product.item_image;
document.querySelector("#product-company").innerText = product.company;
document.querySelector("#product-name").innerText = product.item_name;

document.querySelector("#product-rating").innerHTML =
`${product.rating.start} ⭐ (${product.rating.end} Reviews)`;

document.querySelector("#product-price").innerHTML = `
<span class="current-price">Rs ${product.current_price}</span>
<span class="original-price">Rs ${product.original_price}</span>
<span class="discount">(${product.discount}% OFF)</span>
`;

// ---------------- LOCAL STORAGE ----------------

let bagItems = JSON.parse(localStorage.getItem("bagItems")) || [];
let wishlistItems = JSON.parse(localStorage.getItem("wishlistItems")) || [];

// ---------------- BAG ICON ----------------

function displayBagIcon(){

    const bag=document.querySelector(".bag-item-count");

    if(!bag) return;

    if(bagItems.length>0){
        bag.style.visibility="visible";
        bag.innerText=bagItems.length;
    }
    else{
        bag.style.visibility="hidden";
    }
}

// ---------------- WISHLIST ICON ----------------

function displayWishlistIcon(){

    const wish=document.querySelector(".wishlist-count");

    if(!wish) return;

    if(wishlistItems.length>0){
        wish.style.visibility="visible";
        wish.innerText=wishlistItems.length;
    }
    else{
        wish.style.visibility="hidden";
    }
}

// ---------------- ADD TO BAG ----------------

function addToBag(id){

    if(!bagItems.includes(id)){

        bagItems.push(id);

        localStorage.setItem(
            "bagItems",
            JSON.stringify(bagItems)
        );

        displayBagIcon();

       
    }
    
}

// ---------------- WISHLIST ----------------

function toggleWishlist(id){

    if(wishlistItems.includes(id)){

        wishlistItems=wishlistItems.filter(item=>item!==id);


    }
    else{

        wishlistItems.push(id);


    }

    localStorage.setItem(
        "wishlistItems",
        JSON.stringify(wishlistItems)
    );

    displayWishlistIcon();
}

displayBagIcon();
displayWishlistIcon();

// ---------------- BUTTONS ----------------

document.querySelector("#add-bag-btn")
.addEventListener("click",()=>{

    addToBag(product.id);

});

document.querySelector("#wishlist-btn")
.addEventListener("click",()=>{

    toggleWishlist(product.id);

});

// ---------------- NAVBAR ----------------

const menBtn=document.querySelector("#men");
const womenBtn=document.querySelector("#women");
const kidsBtn=document.querySelector("#kids");
const homeBtn=document.querySelector("#home");
const beautyBtn=document.querySelector("#beauty");
const logo=document.querySelector("#logo");

logo?.addEventListener("click",()=>{

    window.location.href="myntra.html";

});

menBtn?.addEventListener("click",()=>{

    window.location.href="myntra.html?category=men";

});

womenBtn?.addEventListener("click",()=>{

    window.location.href="myntra.html?category=women";

});

kidsBtn?.addEventListener("click",()=>{

    window.location.href="myntra.html?category=kids";

});

homeBtn?.addEventListener("click",()=>{

    window.location.href="myntra.html?category=home";

});

beautyBtn?.addEventListener("click",()=>{

    window.location.href="myntra.html?category=beauty";

});

// ---------------- SEARCH ----------------

const searchBox = document.querySelector("#search-box");

if(searchBox){

    searchBox.addEventListener("keydown",(e)=>{

        if(e.key==="Enter"){

            const text = searchBox.value.trim();

            if(text!==""){

                window.location.href =
                `myntra.html?search=${encodeURIComponent(text)}`;

            }

        }

    });

}

// ---------------- PROFILE NAME ----------------

const user = JSON.parse(localStorage.getItem("user"));

const profileName = document.querySelector("#profile-name");

if(user && profileName){

    const firstName = user.name.split(" ")[0];

    profileName.innerText = `Hi, ${firstName}`;

}

// ---------------- TOAST ----------------

function showToast(message){

    let toast = document.querySelector("#toast");

    if(!toast) return;

    toast.innerText = message;

    toast.classList.add("show");

    setTimeout(()=>{

        toast.classList.remove("show");

    },2000);

}

// ---------------- BUTTONS WITH TOAST ----------------

document.querySelector("#add-bag-btn").onclick=()=>{

    if(!bagItems.includes(product.id)){

        bagItems.push(product.id);

        localStorage.setItem(
            "bagItems",
            JSON.stringify(bagItems)
        );

        displayBagIcon();

        showToast("🛍 Added To Bag");

    }
    else{

        showToast("Already In Bag");

    }

}

document.querySelector("#wishlist-btn").onclick=()=>{

    if(wishlistItems.includes(product.id)){

        wishlistItems =
        wishlistItems.filter(id=>id!==product.id);

        showToast("💔 Removed From Wishlist");

    }
    else{

        wishlistItems.push(product.id);

        showToast("❤️ Added To Wishlist");

    }

    localStorage.setItem(
        "wishlistItems",
        JSON.stringify(wishlistItems)
    );

    displayWishlistIcon();

}

// ---------------- SIZE SELECT ----------------

const sizeButtons =
document.querySelectorAll(".sizes button");

sizeButtons.forEach(btn=>{

    btn.addEventListener("click",()=>{

        sizeButtons.forEach(b=>{

            b.style.border="1px solid #d4d5d9";
            b.style.color="#282c3f";
            b.style.background="#fff";

        });

        btn.style.border="2px solid #ff3f6c";
        btn.style.color="#ff3f6c";

    });

});

// ---------------- DEFAULT BUTTON STATE ----------------

if(bagItems.includes(product.id)){

    document.querySelector("#add-bag-btn").innerHTML =
    "✅ Added To Bag";

}

if(wishlistItems.includes(product.id)){

    document.querySelector("#wishlist-btn").innerHTML =
    "❤️ Wishlisted";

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