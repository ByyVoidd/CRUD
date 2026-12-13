// File ini menjadi satu tempat untuk komunikasi HTTP dengan backend.
const API_URL = "http://localhost:5000/api/products";

async function request(url, options = {}) {
  const response = await fetch(url, {
    headers: { "Content-Type": "application/json" },
    ...options
  });

  // Backend mengirim JSON untuk respons sukses maupun error.
  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.message || "Request gagal");
  }

  return result;
}

export function getProducts() {
  return request(API_URL);
}

export function createProduct(productData) {
  return request(API_URL, {
    method: "POST",
    body: JSON.stringify(productData)
  });
}

export function updateProduct(id, productData) {
  return request(`${API_URL}/${id}`, {
    method: "PUT",
    body: JSON.stringify(productData)
  });
}

export function deleteProduct(id) {
  return request(`${API_URL}/${id}`, {
    method: "DELETE"
  });
}
