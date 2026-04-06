let items = [];
let quantities = [];
let prices = [];

draw();

function addItem() {
	const itemRef = document.getElementById("item");
	const quaRef = document.getElementById("quantity");

	let item = itemRef.value;
	if (item === "Select an item") {
		alert("Select an item in the dropdown");
		return;
	}
	let quantity = parseInt(quaRef.value, 10);

	const selectedOption = itemRef.options[itemRef.selectedIndex];
	const unitPrice = parseInt(selectedOption.dataset.price, 10);

	let totalPrice = unitPrice * quantity;

	console.log("Calculated Price:", totalPrice);

	if (item && quantity > 0) {
		items.push(item);
		quantities.push(quantity);
		prices.push(totalPrice);

		quaRef.value = "1";

		draw();
	}

}

function draw() {
	const result = document.getElementById("result");
	result.innerHTML = ``;

	for (let i = 0; i < items.length; i++) {
		// Replace the old list-item code with your new code here:
		result.innerHTML += `
        <div class="list-item">
            <div class="item-info">
                <strong>${items[i]}</strong>
                <span class="item-qty">x${quantities[i]}</span>
            </div>
            <div class="item-price">₹${prices[i]}</div>
            <i class="fa-solid fa-trash remove-icon" onclick="remove(${i})" title="Remove item"></i>
        </div>`;
	}

	let total = 0;
	prices.forEach(p => {
		total += p;
	});

	if (items.length > 0) {
		result.innerHTML += `<div class="total-amount">Total: ₹${total}</div>`;

		result.innerHTML += `<button class="checkout-btn" onclick="placeOrder()">Place Order</button>`;

		result.innerHTML += `<div id="order-msg" class="order-message"></div>`;
	}

}

function placeOrder() {
	const msgDiv = document.getElementById("order-msg");
	msgDiv.innerText = "Order placed successfully!";
	msgDiv.style.display = "block";

	setTimeout(() => {
		items = [];
		quantities = [];
		prices = [];
		draw();
	}, 3000);
}

function remove(index) {
	items.splice(index, 1);
	quantities.splice(index, 1);
	prices.splice(index, 1);
	draw();
}
