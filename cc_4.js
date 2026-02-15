//Array of Objects Representing Five Products 
let products = [
    { 
        name: "detergent", 
        category: "household", 
        price: 40, 
        inventory: 1000  
    }, 
    { 
        name: "xbox X", 
        category: "electronics", 
        price: 600, 
        inventory: 1000
    }, 
    { 
        name: "leather jacket", 
        category: "apparel", 
        price: 120, 
        inventory: 1000
    }, 
    { 
       name: "cargo pants", 
       category: "apparel", 
       price: 70, 
       inventory: 1000
    }, 
    { 
        name: "beef jerky", 
        category: "groceries", 
        price: 10, 
        inventory: 1000
    },
]; 

//dynamic discount based on category 
let discount = 0; 

for (const product of products) { 
switch (product.category) {
  case "electronics":
    discount = 0.2;
    break;
  case "apparel": 
    discount = 0.15;
    break;
  case "groceries": 
    discount = 0.10;
    break; 
  case "household": 
    discount = 0.10;
    break;
  default:
    console.log("No Discount.");
  }
}; 

//Applying additional discount with if...else if chain 
let customerType = ["student", "senior", "regular"]; 

if (customerType === "student") { 
  discount = discount + 0.05;
} else if (customerType === "senior") { 
  discount = discount + 0.07;
} else { 
  discount = discount + 0;
}; 


//Checkout process stimulation for three customers
const CUSTOMERS = [ 
  {
    name: "Customer 1", 
    customerType: "student",
    cart: ["detergent", "beef jerky"],
  }, 
  { 
    name: "Customer 2", 
    customerType: "senior",
    cart: ["xbox X", "leather jacket"],
  },  
  { 
    name: "Customer 3", 
    customerType: "regular",
    cart: ["cargo pants", "leather jacket"],
  }
]; 

for (let i = 0; i < CUSTOMERS.length; i++) {  
  let customer = CUSTOMERS[i]; 
  let totalCost = 0; 
  console.log(`=== Processing Checkout for: ${customer.name} ===`); 

  for (let j = 0; j < customer.cart.length; j++) { 
    let itemName = customer.cart[j]; 

    for (let k = 0; k < products.length; k++) { 
      if (products[k].name === itemName) { 
        let finalPrice = products[k].price * (1 - discount); 
        totalCost += finalPrice; 

        products[k].inventory--; 
        console.log(` Purchased: ${products[k].name} | Remaining Stock: ${products[k].inventory} `); 
      }
    }
  } 
  console.log(`Total Cost: $${totalCost.toFixed(2)}`);
}; 

//log each key/value pair for a single product after discounts are applied 
let singleProduct = products[0]; 
let finalDiscountedPrice = singleProduct.price * (1 - discount); 
singleProduct.price = finalDiscountedPrice.toFixed(2);

console.log ("")
console.log(`=== Keys/Value Pairs With Discounted Price for Product 0 ===`);

for (let key in singleProduct) { 
  console.log(`${key}: ${singleProduct[key]}`);
};

console.log ("")
console.log("=== Final Inventory Report ===");
products.forEach((product, index) => {
    console.log(`Product ${index + 1}:`);
    
    for (let [key, value] of Object.entries(product)) {
        console.log(` ${key}: ${value}`);
    }
});




