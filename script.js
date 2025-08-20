const orderList = [];

function addOrder() {
  const foodInput = document.getElementById("food-name");
  const quantityInput = document.getElementById("quantity");
  const message = document.getElementById("order-message");

  const food = foodInput.value.trim();
  const quantity = parseInt(quantityInput.value);

  const order = { food, quantity };
  orderList.push(order);
  
  reloadOrderList();
  message.textContent = `Added ${quantity} orders of ${food} to the list!`;

  foodInput.value = "";
  quantityInput.value = ""
}

function reloadOrderList() {
  const ordersTable = document.getElementById("orderList").tBodies[0];
  ordersTable.innerHTML = "";
  
  for (let i = 0; i < orderList.length; i++) {
    const order = orderList[i];
    
    const row = document.createElement("tr");
    row.innerHTML = `
    <td>${order.food}</td>
    <td>${order.quantity}</td>
    `;
    
    ordersTable.appendChild(row);
  };
}

