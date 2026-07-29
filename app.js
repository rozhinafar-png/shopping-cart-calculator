
const subtotalText = document.getElementById("text");
const shippingText = document.getElementById("shipping");
const discountText = document.getElementById("discount");
const finalText = document.getElementById("finaltext");
const input1 = document.getElementById("in1");
const input2 = document.getElementById("in2");
const button = document.getElementById("cal");
const progressBar = document.querySelector(".progress-bar");
const button1 = document.getElementById("reset");
button.addEventListener("click", function () {

    let price = +(input1.value);
    let quantity = +(input2.value);
    if (isNaN(price) || isNaN(quantity) || price <= 0 || quantity <= 0) {
        alert("Invalid Input");
        return;
    }
    let subtotal = price * quantity;
    let shipping;
    if (subtotal < 500) {
        shipping = 20;
        shippingText.textContent = `$${shipping}`;
    }
    else {
        shipping = 0;
        shippingText.textContent = "Free 🚚"
    }

    let discount;
    if (subtotal < 1000) {
        discount = 0
        discountText.textContent = `$${discount}`;
    }
    else {
        discount = subtotal * 20 / 100;
        discountText.textContent = `$${discount}`;
    }
    let finalTotal = subtotal + shipping - discount;
    finalTotal.toFixed(2);
    finalText.textContent = `$${finalTotal.toFixed(2)}`;
    subtotalText.textContent = `$${subtotal}`;
    let progress;
    if (subtotal < 100) {
        progress = "20%";
    }
    else if (subtotal < 500) {
        progress = "60%";
    }
    else {
        progress = "100%";
    }
    progressBar.style.width = progress;
})
button1.addEventListener("click", function () {
    input1.value = "";
    input2.value = "";
    subtotalText.textContent = "$0";
    shippingText.textContent = "-";
    discountText.textContent = "-";
    finalText.textContent = "$0";
    progressBar.style.width = "0%";
})