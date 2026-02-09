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
let name = ["detergent", "xbox x", "leather jacket", "cargo pants", "beef jerky"]; 
let category = ["electronics", "apparel", "groceries", "household", "default"];  

for (let cat of category) { 
    console.log("Reporting from: " + cat); 

};
switch (category) {
  case "electronics":
    console.log("20% 0ff.");
    break;
  case "apparel":
    console.log("15% off.");
    break;
  case "groceries":
    console.log("10% off.");
    break; 
  case "household":
    console.log("10% off.");
    break;
  default:
    console.log("No Discount.");
};