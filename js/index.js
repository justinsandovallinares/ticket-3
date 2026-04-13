function calculateDiscount() {
    const purchaseAmount = parseFloat(document.getElementById("purchaseAmount").value);
    const couponValue = parseFloat(document.getElementById("couponValue").value) || 0;

    let discount = 0;

    if (purchaseAmount > 100) {
        discount = 0.20; 
    } else if (purchaseAmount > 50) {
        discount = 0.10; 
    }

    let finalPrice = purchaseAmount - (purchaseAmount * discount);

    if (couponValue > 0) {
        const extraDiscount = couponValue / 100;
        finalPrice = finalPrice - (finalPrice * extraDiscount);

        document.getElementById("couponMsg").innerText =
            "Cupón aplicado: -" + couponValue + "%";
    } else {
        document.getElementById("couponMsg").innerText = "";
    }

    document.getElementById("result").innerText =
        "Precio final: $" + finalPrice.toFixed(2);
}