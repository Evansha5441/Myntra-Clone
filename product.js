const params=new URLSearchParams(window.location.search);
const productId=params.get("id");

const product=items.find(item => item.id == productId);
console.log(product);

document.querySelector("#product-image").src=product.item_image;
document.querySelector("#product-company").innerText=product.company;
document.querySelector("#product-name").innerText=product.item_name;

document.querySelector("#product-rating").innerHTML=`${product.rating.start} ⭐(${product.rating.end}Reviews)`;

document.querySelector("#product-price").innerHTML = `
<span class="current-price">Rs ${product.current_price}</span>
<span class="original-price">Rs ${product.original_price}</span>
<span class="discount">${product.discount}% OFF</span>
`;
