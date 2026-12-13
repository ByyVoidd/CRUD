import { useEffect, useState } from "react";
import {
  getProducts,
  createProduct,
  updateProduct,
  deleteProduct
} from "./api/products.js";

const emptyForm = { name: "", price: "", stock: "" };

export default function App() {
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");

  // READ: dipanggil saat komponen pertama kali tampil.
  async function loadProducts() {
    try {
      setLoading(true);
      const data = await getProducts();
      setProducts(data);
      setMessage("");
    } catch (error) {
      setMessage(error.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadProducts();
  }, []);

  function handleChange(event) {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  }

  // CREATE atau UPDATE bergantung apakah editingId memiliki nilai.
  async function handleSubmit(event) {
    event.preventDefault();

    const payload = {
      name: form.name.trim(),
      price: Number(form.price),
      stock: Number(form.stock)
    };

    try {
      if (editingId) {
        await updateProduct(editingId, payload);
        setMessage("Produk berhasil diperbarui.");
      } else {
        await createProduct(payload);
        setMessage("Produk berhasil ditambahkan.");
      }

      setForm(emptyForm);
      setEditingId(null);
      await loadProducts();
    } catch (error) {
      setMessage(error.message);
    }
  }

  function startEdit(product) {
    setEditingId(product._id);
    setForm({
      name: product.name,
      price: String(product.price),
      stock: String(product.stock)
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function cancelEdit() {
    setEditingId(null);
    setForm(emptyForm);
  }

  // DELETE: hapus hanya setelah pengguna mengonfirmasi.
  async function handleDelete(id) {
    if (!window.confirm("Yakin ingin menghapus produk ini?")) return;

    try {
      await deleteProduct(id);
      setMessage("Produk berhasil dihapus.");
      await loadProducts();
    } catch (error) {
      setMessage(error.message);
    }
  }

  return (
    <main className="container">
      <header className="topbar">
        <div>
          <p className="eyebrow">LEARNING PROJECT / EXPRESS + MONGODB</p>
          <h1>Product CRUD Lab<span>.</span></h1>
          <p className="subtitle">Eksperimen alur Create, Read, Update, dan Delete.</p>
        </div>
        <div className="status"><i /> API : localhost:5000</div>
      </header>

      {message && <div className="notice">{message}</div>}

      <section className="panel form-panel">
        <div className="section-heading">
          <div>
            <p className="eyebrow">01 / INPUT DATA</p>
            <h2>{editingId ? "Edit product" : "Add new product"}</h2>
          </div>
          <span className="method">{editingId ? "PUT" : "POST"}</span>
        </div>

        <form onSubmit={handleSubmit}>
          <label>
            Product name
            <input
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Contoh: Mechanical Keyboard"
              required
            />
          </label>
          <div className="form-grid">
            <label>
              Price (Rp)
              <input
                name="price"
                type="number"
                min="0"
                value={form.price}
                onChange={handleChange}
                placeholder="250000"
                required
              />
            </label>
            <label>
              Stock
              <input
                name="stock"
                type="number"
                min="0"
                value={form.stock}
                onChange={handleChange}
                placeholder="10"
                required
              />
            </label>
          </div>
          <div className="form-actions">
            <button className="primary" type="submit">
              {editingId ? "Save changes" : "Create product"} <span>↗</span>
            </button>
            {editingId && <button className="secondary" type="button" onClick={cancelEdit}>Cancel</button>}
          </div>
        </form>
      </section>

      <section className="panel table-panel">
        <div className="section-heading">
          <div>
            <p className="eyebrow">02 / DATABASE RECORDS</p>
            <h2>Product inventory</h2>
          </div>
          <span className="count">{products.length} RECORDS</span>
        </div>

        {loading ? (
          <p className="empty">Loading data from API...</p>
        ) : products.length === 0 ? (
          <div className="empty">
            <strong>No products yet.</strong>
            <p>Tambahkan data melalui form di atas. Data akan disimpan ke MongoDB.</p>
          </div>
        ) : (
          <div className="table-wrap">
            <table>
              <thead>
                <tr><th>PRODUCT</th><th>PRICE</th><th>STOCK</th><th>DOCUMENT ID</th><th>ACTIONS</th></tr>
              </thead>
              <tbody>
                {products.map((product) => (
                  <tr key={product._id}>
                    <td className="product-name">{product.name}</td>
                    <td>Rp {Number(product.price).toLocaleString("id-ID")}</td>
                    <td>{product.stock}</td>
                    <td className="id-cell">{product._id}</td>
                    <td>
                      <div className="actions">
                        <button className="edit" onClick={() => startEdit(product)}>Edit</button>
                        <button className="delete" onClick={() => handleDelete(product._id)}>Delete</button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      <footer>
        <span>CRUD LAB / 001</span>
        <span>Frontend → REST API → Controller → Model → MongoDB</span>
      </footer>
    </main>
  );
}
