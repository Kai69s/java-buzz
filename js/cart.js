let cart = JSON.parse(localStorage.getItem("cart")) || [];

function showNotification(message) {
  // Remove existing notification if any
  let existingNotif = document.getElementById("cartNotification");
  if(existingNotif) existingNotif.remove();
  
  // Create notification element
  let notif = document.createElement("div");
  notif.id = "cartNotification";
  notif.innerHTML = `
    <div class="notif-content">
      <span class="notif-icon">✓</span>
      <span class="notif-text">${message}</span>
      <span class="notif-close" onclick="this.parentElement.parentElement.remove()">×</span>
    </div>
  `;
  document.body.appendChild(notif);
  
  // Auto remove after 3 seconds
  setTimeout(() => {
    if(notif.parentElement) notif.remove();
  }, 3000);
}

function addToCart(name, price, image = ""){
  price = parseFloat(price);
  let item = cart.find(i => i.name === name);
  if(item){
    item.quantity++;
  } else {
    cart.push({name, price: price, quantity: 1, image: image});
  }
  localStorage.setItem("cart", JSON.stringify(cart));
  showNotification(`✨ ${name} added to cart!`);
}
