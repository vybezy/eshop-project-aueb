import { useState, useEffect } from 'react';
import { fetchProducts, createProduct, updateProduct, deleteProduct } from '../api';

export default function AdminProducts() {

  const [products, setProducts] = useState([]); // list of products in a state
  const [message, setMessage] = useState('');

  // one state per box of the "add product" form
  const [name, setName] = useState('');
  const [category, setCategory] = useState('');
  const [price, setPrice] = useState('');
  const [stock, setStock] = useState('');

  // the edit popup: editingId = null means the popup is closed
  const [editingId, setEditingId] = useState(null);
  const [editName, setEditName] = useState('');
  const [editCategory, setEditCategory] = useState('');
  const [editPrice, setEditPrice] = useState('');
  const [editStock, setEditStock] = useState('');

  // the delete popup: the product we are about to delete, or null = popup closed
  const [deleteTarget, setDeleteTarget] = useState(null);

  useEffect(() => {
    async function load(){
      try{
        const data = await fetchProducts();

        setProducts(data);
      } catch(err) {
        setMessage(err.message);
      }
    }
    load();
  }, []);

    async function handleAdd(e) {
        e.preventDefault(); // dont reload the page

        try {
            const data = await createProduct({
                name,
                category,
                price: Number(price), // boxes give text, the model wants numbers
                stock: Number(stock),
            });
            setProducts([...products, data.product]); // add the new product to the table
            setMessage('Το προϊόν προστέθηκε!');

            // empty the boxes again
            setName('');
            setCategory('');
            setPrice('');
            setStock('');
        } catch (err) {
            setMessage(err.message);
        }
    }

    // opens the popup, filled with the product's current values
    function startEdit(product) {
        setEditingId(product._id);
        setEditName(product.name);
        setEditCategory(product.category);
        setEditPrice(product.price);
        setEditStock(product.stock);
    }

    // closes the popup without saving
    function closeEdit() {
        setEditingId(null);
    }

    // the popup's "save" button
    async function handleSaveEdit(e) {
        e.preventDefault();

        try {
            const data = await updateProduct(editingId, {
                name: editName,
                category: editCategory,
                price: Number(editPrice),
                stock: Number(editStock),
            });
            // swap the old row for the updated product
            setProducts(products.map(p => p._id === editingId ? data.product : p));
            setMessage('Το προϊόν ενημερώθηκε.');
            closeEdit();
        } catch (err) {
            setMessage(err.message);
        }
    }

    // the popup's "Διαγραφή" button: deletes the product stored in deleteTarget
    async function handleDelete() {
        const id = deleteTarget._id;

        try {
            await deleteProduct(id);
            setProducts(products.filter(p => p._id !== id)); // remove its row
            setMessage('Το προϊόν διαγράφηκε.');
        } catch (err) {
            setMessage(err.message);
        }
        setDeleteTarget(null); // close the popup
    }

  const user = JSON.parse(localStorage.getItem('user'));

  if (!user || user.role !== 'Admin') {
    return (
      <p>Δεν έχετε πρόβαση σε αυτή την ιστοσελίδα.</p>
    )
  }
  return (
    <div>
      <section id="productsSection" className="stack">
            <div className="card">
                <div className="card-header">
                    <div>
                        <h2 id="productFormTitle" className="card-title">
                            <span className="dot"></span>
                            Προσθήκη Νέου Προϊόντος
                        </h2>
                        <p className="card-desc">Εισάγετε τα στοιχεία του προϊόντος</p>
                    </div>
                </div>

                <form id="productForm" className="stack" onSubmit={handleAdd}>

                    <div className="form-grid product-grid">
                        <div>
                            <label htmlFor="prodName" className="field-label">
                                Όνομα Προϊόντος *
                            </label>
                            <input type="text" id="prodName" required
                                value={name} onChange={e => setName(e.target.value)}
                                placeholder="π.χ. ΑΛΤΗΡΑΣ RUBBER 20KG"
                                className="field input"/>
                        </div>

                        <div>
                            <label htmlFor="prodCategory" className="field-label">
                                Κατηγορία *
                            </label>
                            <select id="prodCategory" required className="field input"
                                value={category} onChange={e => setCategory(e.target.value)}>
                                <option value="">Επιλέξτε Κατηγορία</option>
                                <option value="ΑΛΤΗΡΕΣ & ΒΑΡΗ">ΑΛΤΗΡΕΣ & ΒΑΡΗ</option>
                                <option value="ΟΡΓΑΝΑ ΓΥΜΝΑΣΤΙΚΗΣ">ΟΡΓΑΝΑ ΓΥΜΝΑΣΤΙΚΗΣ</option>
                                <option value="ΡΟYΧΙΣΜΟΣ">ΡΟYΧΙΣΜΟΣ</option>
                                <option value="ΣΥΜΠΛΗΡΩΜΑΤΑ & ΔΙΑΤΡΟΦΗ">ΣΥΜΠΛΗΡΩΜΑΤΑ & ΔΙΑΤΡΟΦΗ</option>
                                <option value="ΑΞΕΣΟΥΑΡ">ΑΞΕΣΟΥΑΡ</option>
                            </select>
                        </div>

                        <div>
                            <label htmlFor="prodPrice" className="field-label">
                                Τιμή (€) *
                            </label>
                            <input type="number" id="prodPrice" step="0.01" min="0.01" required
                                value={price} onChange={e => setPrice(e.target.value)}
                                placeholder="49.99"
                                className="field input"/>
                        </div>

                        <div>
                          <label htmlFor="prodStock" className="field-label">
                            Απόθεμα *
                          </label>
                          <input type="number" id="prodStock" step="1" min="0" placeholder="10" className="field input"
                            value={stock} onChange={e => setStock(e.target.value)}/>
                        </div>

                    </div>

                    <div className="form-actions form-actions-gap">
                        <button type="submit" id="saveProductBtn" className="btn-primary btn-save">
                            <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"/>
                            </svg>
                            <span id="saveProductBtnText">Προσθήκη Προϊόντος</span>
                        </button>
                    </div>
                </form>
            </div>

            <div className="card stack">

                <div className="filter-bar">

                    <div className="search-wrap">
                        <div className="search-icon">
                            <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>
                            </svg>
                        </div>
                        <input type="text" id="searchInput"
                            placeholder="Αναζήτηση με όνομα ή κατηγορία..."
                            className="field input input-rounded search-input"/>
                    </div>

                    <div className="filter-select-wrap">
                        <select id="categoryFilter" className="field input input-rounded">
                            <option value="">Όλες οι Κατηγορίες</option>
                            <option value="ΑΛΤΗΡΕΣ & ΒΑΡΗ">ΑΛΤΗΡΕΣ & ΒΑΡΗ</option>
                            <option value="ΟΡΓΑΝΑ ΓΥΜΝΑΣΤΙΚΗΣ">ΟΡΓΑΝΑ ΓΥΜΝΑΣΤΙΚΗΣ</option>
                            <option value="ΡΟYΧΙΣΜΟΣ">ΡΟYΧΙΣΜΟΣ</option>
                            <option value="ΣΥΜΠΛΗΡΩΜΑΤΑ & ΔΙΑΤΡΟΦΗ">ΣΥΜΠΛΗΡΩΜΑΤΑ & ΔΙΑΤΡΟΦΗ</option>
                            <option value="ΑΞΕΣΟΥΑΡ">ΑΞΕΣΟΥΑΡ</option>
                        </select>
                    </div>
                </div>

                <div className="table-wrap">
                    <table className="products-table">
                        <thead>
                            <tr>
                                <th scope="col" className="sortable" data-sort="id">
                                    ID <span className="sort-icon">↕</span>
                                </th>
                                <th scope="col" className="sortable" data-sort="name">
                                    Όνομα Προϊόντος <span className="sort-icon">↕</span>
                                </th>
                                <th scope="col" className="sortable" data-sort="category">
                                    Κατηγορία <span className="sort-icon">↕</span>
                                </th>
                                <th scope="col" className="sortable text-right" data-sort="price">
                                    Τιμή (€) <span className="sort-icon">↕</span>
                                </th>
                                <th scope="col" className="text-center">
                                    Απόθεμα
                                </th>
                                <th scope="col" className="text-right">
                                    Ενέργειες
                                </th>
                            </tr>
                        </thead>
                        <tbody id="productsTableBody" className="products-body">
                          {products.map(product => (
                            <tr key={product._id} className="product-row">
                                <td className="cell-id">{product._id.slice(-6)}</td>
                                <td className="cell-name">{product.name}</td>
                                <td className="cell-category">
                                    <span className="category-tag">{product.category}</span>
                                </td>
                                <td className="cell-price">{product.price.toFixed(2)}€</td>
                                <td className="cell-stock">{product.stock}</td>
                                <td className="cell-actions">
                                    <button className="btn-row btn-edit" onClick={() => startEdit(product)}> Επεξεργασία</button>
                                    <button className="btn-row btn-delete" onClick={() => setDeleteTarget(product)}> Διαγραφή</button>
                                </td>
                            </tr>
                          ))}
                        </tbody>
                    </table>
                </div>

                <div id="emptyState" className="empty-state hidden">
                    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4"/>
                    </svg>
                    <p className="empty-title">Δεν βρέθηκαν προϊόντα</p>
                    <p className="empty-text">Δοκιμάστε διαφορετική αναζήτηση ή προσθέστε νέο προϊόν.</p>
                </div>

            </div>
            <p>{message}</p>
        </section>

        {/* EDIT POPUP (the edit modal from Assignment 1): only drawn while editingId is set */}
        {editingId && (
          <div className="modal-overlay" onClick={closeEdit}>
            {/* stopPropagation: a click INSIDE the box should not count as a click on the dark background */}
            <div className="modal-box" role="dialog" aria-modal="true" onClick={e => e.stopPropagation()}>
              <div className="modal-header">
                <h3 className="card-title">
                  <span className="dot dot-amber"></span>
                  Επεξεργασία Προϊόντος
                </h3>
                <button type="button" className="modal-close" title="Κλείσιμο" onClick={closeEdit}>&times;</button>
              </div>

              <form className="stack" onSubmit={handleSaveEdit}>
                <div>
                  <label htmlFor="editName" className="field-label">Όνομα Προϊόντος *</label>
                  <input type="text" id="editName" required className="field input"
                    value={editName} onChange={e => setEditName(e.target.value)} />
                </div>

                <div>
                  <label htmlFor="editCategory" className="field-label">Κατηγορία *</label>
                  <select id="editCategory" required className="field input"
                    value={editCategory} onChange={e => setEditCategory(e.target.value)}>
                    <option value="ΑΛΤΗΡΕΣ & ΒΑΡΗ">ΑΛΤΗΡΕΣ & ΒΑΡΗ</option>
                    <option value="ΟΡΓΑΝΑ ΓΥΜΝΑΣΤΙΚΗΣ">ΟΡΓΑΝΑ ΓΥΜΝΑΣΤΙΚΗΣ</option>
                    <option value="ΡΟYΧΙΣΜΟΣ">ΡΟYΧΙΣΜΟΣ</option>
                    <option value="ΣΥΜΠΛΗΡΩΜΑΤΑ & ΔΙΑΤΡΟΦΗ">ΣΥΜΠΛΗΡΩΜΑΤΑ & ΔΙΑΤΡΟΦΗ</option>
                    <option value="ΑΞΕΣΟΥΑΡ">ΑΞΕΣΟΥΑΡ</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="editPrice" className="field-label">Τιμή (€) *</label>
                  <input type="number" id="editPrice" step="0.01" min="0.01" required className="field input"
                    value={editPrice} onChange={e => setEditPrice(e.target.value)} />
                </div>

                <div>
                  <label htmlFor="editStock" className="field-label">Απόθεμα *</label>
                  <input type="number" id="editStock" step="1" min="0" required className="field input"
                    value={editStock} onChange={e => setEditStock(e.target.value)} />
                </div>

                <div className="modal-actions">
                  <button type="button" className="btn-modal btn-modal-secondary" onClick={closeEdit}>Ακύρωση</button>
                  <button type="submit" className="btn-modal btn-modal-primary">Αποθήκευση Αλλαγών</button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* DELETE POPUP (the delete modal from Assignment 1): only drawn while deleteTarget is set */}
        {deleteTarget && (
          <div className="modal-overlay" onClick={() => setDeleteTarget(null)}>
            <div className="modal-box modal-small" role="dialog" aria-modal="true" onClick={e => e.stopPropagation()}>
              <div className="modal-icon modal-icon-danger">
                <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/>
                </svg>
              </div>
              <h3 className="modal-title">Διαγραφή Προϊόντος</h3>
              <p className="modal-text">
                Είστε βέβαιοι για τη διαγραφή του προϊόντος <strong className="modal-highlight">{deleteTarget.name}</strong>;
              </p>
              <div className="modal-actions">
                <button type="button" className="btn-modal btn-modal-secondary" onClick={() => setDeleteTarget(null)}>Ακύρωση</button>
                <button type="button" className="btn-modal btn-modal-danger" onClick={handleDelete}>Διαγραφή</button>
              </div>
            </div>
          </div>
        )}
    </div>
  );
}