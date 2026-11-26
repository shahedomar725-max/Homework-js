// Homework 2: Coffee shop receipt
// Task: A coffee order comes from a form: the price and the quantity are STRINGS. Make the receipt: size extra, discount code, 16% tax, total with 2 decimals.

const itemPrice = "2.25";   // from a form: a string!
const quantity = "3";       // a string too
const size = "L";           // "S", "M" or "L"
const code = "STUDENT";     // a discount code

// write your code herconst price=Number(itemPrice);
const qty=Number(quantity);

if(Number.isNaN(price) || Number.isNaN(qty))
{
    console.log("Error: the price or the quantity is not a number");
}
else{
let extra;
switch (size)
{
    case "S":extra=0;
    break;

    case "M":extra=.25;
    break;

    case "L":extra=.5;
    break;

    default:extra=0;

}
let discount;
switch(code)
{
    case "STUDENT":discount=.1;
    break;

    case "FRIDAY":discount=.2;
    break;

    default:discount=0;
}

const cupPrice = price + extra;
  const subtotal = cupPrice * qty;
  const afterDiscount = subtotal - subtotal * discount;
  const tax = afterDiscount * 0.16;
  const total = afterDiscount + tax;

  console.log(`Cup price: ${cupPrice.toFixed(2)} JD`);
  console.log(`Subtotal: ${subtotal.toFixed(2)} JD`);
  console.log(`Discount: ${Math.round(discount * 100)}%`);
  console.log(`Tax (16%): ${tax.toFixed(2)} JD`);
  console.log(`Total: ${total.toFixed(2)} JD`);

}
