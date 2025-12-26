const menu = {
  starters: [
    "Garlic Bread",
    "Onion Rings",
    "Spring Rolls",
    "Crispy Corn",
    "French Fries"
  ],
  main_course: [
    "Paneer Butter Masala",
    "Special Biryani",
    "Veg Fried Rice",
    "Paneer Palak",
    "Shahi Paneer"
  ],
  desserts: [
    "Ice Cream",
    "Gulab Jamun",
    "Rasgulla",
    "Chocolate Cake",
    "Brownie with Ice Cream"
  ]  
};

const categorySelect = document.getElementById("category");
const itemsDiv = document.getElementById("items");
const orderList = document.getElementById("order");

categorySelect.addEventListener("change", function () {
  itemsDiv.innerHTML = "";

  if (this.value !== "") {
    menu[this.value].forEach(item => {
      itemsDiv.innerHTML += `
        <label>
          <input type="checkbox" value="${item}">
          ${item}
        </label>
      `;
    });
  }
});

function addToOrder() {
  const selectedItems = document.querySelectorAll(".items input:checked");

  selectedItems.forEach(item => {
    const li = document.createElement("li");
    li.textContent = item.value;
    orderList.appendChild(li);
    item.checked = false;
  });
}

function placeOrder() {
    alert('✅Order placed successfully!');
    localStorage.clear();
}

