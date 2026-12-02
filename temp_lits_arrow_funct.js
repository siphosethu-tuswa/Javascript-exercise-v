// TODO: Create a multiline string using template literals 
const address = `Life Choices
Imam Harod Road
Cape Town`;
console.log(address)

// TODO: Create a function that uses template literals for HTML generation 

const products = [
  { name: "Ultrabook Pro", price: 1299, inStock: true },
  { name: "Wireless Mouse", price: 49.5, inStock: false },
  { name: "Mechanical Keyboard", price: 150, inStock: true }
];

const createProductCard = (product) => `
  <article class="product-card">
    <h3>${product.name}</h3>
    <p>Price: $${product.price.toFixed(2)}</p>
    <p>${product.inStock ? "In Stock" : "Out of Stock"}</p>
  </article>
`.trim();

// TODO: Convert regular functions to arrow functions 

function square(n){
  return n * n
}
const squareArrow = (n) => n * n
console.log(square(4), squareArrow(4))

function greet(name){
  return `Hello, ${name}!`
}
const greetArrow = (name) => `Hello, ${name}!`;
console.log(greet("Siphosethu"), greetArrow("Siphosethu"));

// TODO: Use arrow functions with array methods 

const availableProductsHTML = products
  .filter((product) => product.inStock)
  .map(createProductCard)
  .join("\n");
console.log(availableProductsHTML);

const names = products.map((product) => product.name);
console.log(names);