let cart = [
  { id: 1, name: "Laptop", price: 50000, qty: 1 },
  { id: 2, name: "Mouse", price: 500, qty: 1 }
];


function addItem() {
  let item = {
    id: Number(document.getElementById("id").value),
    name: document.getElementById("name").value,
    price: Number(document.getElementById("price").value),
    qty: Number(document.getElementById("qty").value)
  };

  cart.push(item);
  alert("Item Added Successfully!");
  displayCart();
}


function getItems() {
  displayCart();
}

function updateItem() {
  let id = Number(document.getElementById("id").value);

  cart = cart.map(item =>
    item.id === id
      ? {
          ...item,
          name: document.getElementById("name").value || item.name,
          price: Number(document.getElementById("price").value) || item.price,
          qty: Number(document.getElementById("qty").value) || item.qty
        }
      : item
  );

  alert("Item Updated Successfully!");
  displayCart();
}


function deleteItem() {
  let id = Number(document.getElementById("id").value);
  cart = cart.filter(item => item.id !== id);
  alert("Item Deleted Successfully!");
  displayCart();
}


function displayCart() {
  let tbody = document.querySelector("#cartTable tbody");
  tbody.innerHTML = "";

  cart.forEach(item => {
    let row = `<tr>
      <td>${item.id}</td>
      <td>${item.name}</td>
      <td>${item.price}</td>
      <td>${item.qty}</td>
    </tr>`;
    tbody.innerHTML += row;
  });
}
