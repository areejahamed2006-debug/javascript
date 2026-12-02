//Create a shopping bill calculation with product name, product price, quantity, discount, and final total. Calculate the
//final amount and print it

let productName = "Keyboard";
let productPrice = 2500;
let quantity = 2;
let discount = 500;

let totalPrice = productPrice * quantity;
let finalTotal = totalPrice - discount;

console.log("Product Name:", productName);
console.log("Product Price:", productPrice);
console.log("Quantity:", quantity);
console.log("Total Price:", totalPrice);
console.log("Discount:", discount);
console.log("Final Total:", finalTotal);