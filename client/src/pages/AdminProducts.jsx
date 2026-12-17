export default function AdminProducts() {

  const user = JSON.parse(localStorage.getItem(user));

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

                <form id="productForm" className="stack">

                    <div className="form-grid product-grid">
                        <div>
                            <label htmlFor="prodName" className="field-label">
                                Όνομα Προϊόντος *
                            </label>
                            <input type="text" id="prodName" required
                                placeholder="π.χ. ΑΛΤΗΡΑΣ RUBBER 20KG"
                                className="field input"/>
                        </div>

                        <div>
                            <label htmlFor="prodCategory" className="field-label">
                                Κατηγορία *
                            </label>
                            <select id="prodCategory" required className="field input" defaultValue="">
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
                                placeholder="49.99"
                                className="field input"/>
                        </div>

                        <div>
                          <label htmlFor="prodStock" className="field-label">
                            Απόθεμα *
                          </label>
                          <input type="number" id="prodStock" step="1" min="0" placeholder="10" className="field input"/>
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

        </section>
    </div>
  );
}