let bagItems = JSON.parse(localStorage.getItem('bagItems')) || [];
let bagItemObjects=[];
onLoad();
function onLoad(){
   
    loadBagItemObjects();
    console.log(bagItemObjects);
     displayBagItems();
     displayBagSummary();
}
function loadBagItemObjects(){
    console.log(items);
    console.log("bagItems:", bagItems);
console.log("bagItemObjects:", bagItemObjects);
   bagItemObjects= bagItems.map(itemId => {
   return items.find(item => item.id === itemId);
    });
  
}
function displayBagItems(itemId){
    let ContainerElement = document.querySelector(".bag-items-container")
   let innerHTML = "";
    
    bagItemObjects.forEach(bagItem=>{ 
        innerHTML +=  generateItemHTML(bagItem)
});
ContainerElement.innerHTML = innerHTML;
}


function removeFromBag(itemId){
  bagItems = bagItems.filter(bagItemId => bagItemId != itemId);
  localStorage.setItem('bagItems',JSON.stringify(bagItems));
  loadBagItemObjects();
  displayBagItems();
  displayBagSummary();
}
function displayBagSummary(){
  let totalMRP =0;
  let totalDiscount = 0;
  let finalPayment=0;
  let deliveryCharge=bagItemObjects.length>0?99:0;

  bagItemObjects.forEach(item => {
    totalMRP += item.original_price;
    totalDiscount += item.original_price - item.current_price;

  });
  finalPayment=totalMRP-totalDiscount+deliveryCharge;
  document.querySelector("#total-mrp").innerText =
`Rs ${totalMRP}`;

document.querySelector("#discount").innerText =
`- Rs ${totalDiscount}`;

document.querySelector("#delivery-charge").innerText =
`Rs ${deliveryCharge}`;

document.querySelector("#final-payment").innerText =
`Rs ${finalPayment}`;
}
function  generateItemHTML(item){ 
  return  `<div class="bag-item-container">
    <div class="item-left-part">
    <img src="${item.item_image}">
    </div>
    <div class="item-right-part">
    <div class="company">${item.company}</div>
    <div class="item-name">${item.item_name} </div>
    <div class="price-container">
    <span class="current-price">Rs ${item.current_price}</span>
     <span class="original-price">Rs ${item.original_price}</span>
      <span class="discount-percentage">${item.discount}% OFF</span>
       </div>
       <div class="return-period">
       <span class="return-period-days">14 days</span> return available</div>
       <div class="delivery-details">
       Delivery By
       <span class="delivery-details-days">10 Oct 2013</span>
       </div>
       </div>
       <div class="remove-from-cart" onClick="removeFromBag(${item.id})">X</div>
       </div>
        
      `}
