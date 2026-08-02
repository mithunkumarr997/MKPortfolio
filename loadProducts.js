async function loadProducts() {

const { data, error } = await client
.from("products")
.select("*")
.order("idid", { ascending: false });

if (error) {
console.log(error);
return;
}

const container = document.getElementById("products");
container.innerHTML = "";

data.forEach(product => {

container.innerHTML += `
<div class="download-card ${product.category.toLowerCase()}">

<img src="${product.image}" class="product-img">

<h3>${product.name}</h3>

<p><b>₹${product.price}</b></p>

<p>${product.description}</p>

<button onclick="window.open('${product.file}','_blank')">
⬇ Download
</button>

</div>
`;

});

}

loadProducts();