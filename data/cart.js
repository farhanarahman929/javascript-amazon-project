export let cart = JSON.parse(localStorage.getItem('cart'));



if(!cart){
  cart = [];
}

export function saveToStorage(){
  localStorage.setItem('cart',JSON.stringify(cart));
}

export function loadFromStorage(){
  cart = JSON.parse(localStorage.getItem('cart')) || [];
}


 export function addToCart(productId) {
  let matchingItem;

  cart.forEach((cartItem) => {
    if (productId === cartItem.productId) {
      matchingItem = cartItem;
    }
  })

  if (matchingItem) {
    matchingItem.quantity++;
  } else {
    cart.push({
      productId: productId,
      quantity: 1
    })
  }

  saveToStorage();
}

export function calculateCartQuantity(){

  let total = 0;

  cart.forEach((cartItem) =>{
      
    total += cartItem.quantity
  })
  
  return total;
  
}









 