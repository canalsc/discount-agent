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
let category = ["electronics", "apparel", "groceries", "household", "default"];  

for (let cat of category) { 
    console.log("Discount: " + cat); 

};
switch (category) {
  case "electronics":
    console.log(0.20);
    break;
  case "apparel":
    console.log(0.15);
    break;
  case "groceries":
    console.log(0.10);
    break; 
  case "household":
    console.log(0.10);
    break;
  default:
    console.log("No Discount.");
};