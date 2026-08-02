async function checkLogin() {
  const {
    data: { session },
  } = await client.auth.getSession();

  if (!session) {
    window.location.href = "login.html";
    return;
  }

  loadProducts();
}

checkLogin();

console.log("Admin JS Loaded");
async function addProduct() {

const name = document.getElementById("name").value;
const price = document.getElementById("price").value;
const description = document.getElementById("description").value;
const category = document.getElementById("category").value;

const image = document.getElementById("image").files[0];
const file = document.getElementById("file").files[0];

document.getElementById("status").innerHTML = "Uploading...";

const imageName = Date.now() + "_" + image.name;
const fileName = Date.now() + "_" + file.name;

await client.storage
.from("downloads")
.upload("images/" + imageName, image);

await client.storage
.from("downloads")
.upload("files/" + fileName, file);

const imageUrl =
`${supabaseUrl}/storage/v1/object/public/downloads/images/${imageName}`;

const fileUrl =
`${supabaseUrl}/storage/v1/object/public/downloads/files/${fileName}`;

const { error } = await client
.from("products")
.insert([
{
name,
price,
description,
category,
image: imageUrl,
file: fileUrl
}
]);

if (error) {
  document.getElementById("status").innerHTML = error.message;
} else {
  document.getElementById("status").innerHTML = "✅ Product Added";
  loadProducts();
}

}
async function logout() {

  await client.auth.signOut();

  window.location.href = "login.html";

}
async function loadProducts() {

  const { data, error } = await client
    .from("products")
    .select("*")
    .order("idid", { ascending: false });

  if (error) {
    alert(error.message);
    return;
  }

  let html = "";

  data.forEach(product => {

    html += `
    <div style="border:1px solid #444;padding:10px;margin:10px 0;border-radius:10px;">

      <img src="${product.image}" width="100">

      <h4>${product.name}</h4>

      <p>₹${product.price}</p>

      <button onclick="deleteProduct(${product.idid})" style="background:red;">
        Delete
      </button>

    </div>
    `;
  });

  document.getElementById("productList").innerHTML = html;

}

async function deleteProduct(id) {
alert("ID = " + id);
  if (!confirm("Delete this product?")) return;

  const { data, error } = await client
    .from("products")
    .delete()
    .eq("idid", id)
    .select();

  console.log(JSON.stringify(data));
  console.log("Delete Error:", error);

  if (error) {
    alert(error.message);
  } else {
    alert("Deleted Rows: " + data.length);
    loadProducts();
  }
}