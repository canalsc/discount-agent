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

for (const product of products) { 
  console.log("Product: " + product.name); 

switch (product.category) {
  case "electronics":
    console.log(`Discount Price: $${product.price * 0.80}`);
    break;
  case "apparel":
    console.log(`Discount Price: $${product.price * 0.75}`);
    break;
  case "groceries":
    console.log(`Discount Price: $${product.price * 0.90}`);
    break; 
  case "household":
    console.log(`Discount Price: $${product.price * 0.90}`);
    break;
  default:
    console.log("No Discount.");
  }
}; 

//Applying additional discount with if...else if chain 

let customerType = ["student", "senior", "regular"]; 

if (customerType[0]) { 
  console.log(`Apply Additional Discount: ${products.price * 0.95}`); 
} else if (customerType[1]) { 
  console.log(`Apply Additional Discount: ${products.price * 0.93}`);
} else { 
  console.log(`No Extra Discount`);
};