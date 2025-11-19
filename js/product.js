import { getproduct } from "../store/getproduct.js";
import { cardComponent } from "../component/card.js";

// calling function
const productData = await getproduct("products");
console.log(productData);

const userData = await getproduct  ("users");
console.log(userData);

// render products
let container = document.getElementById("card-container");


productData.map(product => {
  container.innerHTML += cardComponent(product);
});
