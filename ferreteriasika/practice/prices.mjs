
// pasa el precio a la moneda argentina
export function formatPrice(price) {
    return new Intl.NumberFormat('es-AR', {
        style: 'currency',
        currency: 'ARS'
    }).format(price);
}


// aplica un descuento al precio
export function applyDiscount(price, percentage = 0) {
    const discountAmount = price * (percentage / 100);
    return Number((price - discountAmount).toFixed(2));
}


export function installmentPrice(price, installments = 3){
    return Number((price / installments).toFixed(2));
}

//console.log(formatPrice(185968.33));
//console.log(applyDiscount(185968.33, 10));
//console.log(installmentPrice(185968.33, 3));
