import { cart , saveToStorage, calculateCartQuantity} from '../data/cart.js';
import { products } from '../data/products.js';

const DELETE_ICON = 'images/icons/delete-icon.png';
const MINUS_ICON = 'images/icons/icon-minus-24.png';

function getMinusIcon(quantity){
   
   return quantity > 1 ? MINUS_ICON : DELETE_ICON;
}

function showEmptyMessageIfNeeded() {
  if (cart.length === 0) {
    orderSummary.innerHTML = '<p>Your cart is empty.</p>';
  }
}

function updateCheckQuantity(){

  const totalQuantity = calculateCartQuantity();
  document.querySelector('.js-return-to-home-link').
  innerText = totalQuantity === 1 ? '1 item' : `${totalQuantity} items`;
}

let checkOutDetails = '';

cart.forEach((cartItem) => {
  let matchProduct;

  products.forEach((product) => {
    if (cartItem.productId === product.id) {
      matchProduct = product;
    }
  });

  checkOutDetails += `
    <div class="cart-item-container">
      <div class="delivery-date">
        Delivery date: Tuesday, June 21
      </div>

      <div class="cart-item-details-grid">
        <img class="product-image" src="${matchProduct.image}">

        <div class="cart-item-details">
          <div class="product-name">
            ${matchProduct.name}
          </div>
          <div class="product-price">
            $${(matchProduct.priceCents / 100).toFixed(2)}
          </div>
          <div class="manege-cart-iem">
            <div class="quantity-container">
               <button class="js-minus-quantity" data-product-id="${matchProduct.id}">
                  <img class="js-minus-icon" src="${getMinusIcon(cartItem.quantity)}" alt="Decrease or delete">
               </button>

               <span class="quantity-label">${cartItem.quantity}</span>
               
               <button class="js-plus-quantity" data-product-id="${matchProduct.id}">
                  <img src="images/icons/cart-add.png" alt="Increase quantity">
               </button>

            </div>
             
              <button class="delete-button js-delete-button" data-product-id="${matchProduct.id}">Delete</button>
           </div>
        </div>
      </div>
    </div>
  `;
}); 

const orderSummary = document.querySelector('.js-order-summary');
orderSummary.innerHTML = checkOutDetails;
showEmptyMessageIfNeeded();
updateCheckQuantity();

function addQuantity(cartItem, itemContainer){

     cartItem.quantity++;
     saveToStorage();
     updateItemUI(cartItem, itemContainer);
     updateCheckQuantity(); 
}

function decreaseQuantity(cartItem, itemContainer){

  if(cartItem.quantity > 1){
    cartItem.quantity--;
    saveToStorage();
    updateItemUI(cartItem, itemContainer);
    updateCheckQuantity(); 
  }else{
      
    deleteCartItem(cartItem, itemContainer);
         
}
}

function deleteCartItem(cartItem, itemContainer)
{
   const index = cart.findIndex((item) => item.productId === cartItem.productId);

   if (index !== -1) {
    cart.splice(index, 1);
    saveToStorage();
    
    itemContainer.remove();
    showEmptyMessageIfNeeded();
     updateCheckQuantity();
  }
}

function updateItemUI(cartItem, itemContainer){
 
 itemContainer.querySelector('.quantity-label').innerText = cartItem.quantity;
 itemContainer.querySelector('.js-minus-icon').src = getMinusIcon(cartItem.quantity);
}

document.querySelectorAll('.js-plus-quantity, .js-minus-quantity, .js-delete-button').forEach((btn) => {

  btn.addEventListener('click', () => {

    const Id = btn.dataset.productId;
    const cartItem = cart.find((item) => Id === item.productId );
    const itemContainer = btn.closest('.cart-item-container');

    if(btn.classList.contains('js-delete-button')){
      deleteCartItem(cartItem, itemContainer)
    }
    
    if(btn.classList.contains('js-plus-quantity')){
       addQuantity(cartItem , itemContainer);
    }
    if(btn.classList.contains('js-minus-quantity')){
       decreaseQuantity(cartItem, itemContainer);
    }
 
  });

 

});