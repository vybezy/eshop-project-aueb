import { useEffect, useMemo, useState } from 'react';
import { fetchProducts } from '../api';
import ProductCard from '../components/ProductCard';

export default function Catalog({ onAddToCart }) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('ALL');
  const [sortOrder, setSortOrder] = useState('default'); // 'default' | 'price-asc' | 'price-desc'

  useEffect(() => {
    let active = true;

    async function load() {
      try {
        setLoading(true);
        setError('');
        const data = await fetchProducts();
        if (active) {
          setProducts(Array.isArray(data) ? data : []);
        }
      } catch (err) {
        if (active) {
          setError(err.message || 'Σφάλμα κατά τη φόρτωση');
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    load();
    return () => {
      active = false;
    };
  }, []);

  const categories = useMemo(() => {
    const unique = new Set(
      products
        .map((p) => (p.category || '').trim())
        .filter(Boolean)
    );
    return Array.from(unique);
  }, [products]);

  const visibleProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    const filtered = products.filter((product) => {
      const matchesName =
        !q || (product.name || '').toLowerCase().includes(q);
      const matchesCategory =
        selectedCategory === 'ALL' || product.category === selectedCategory;
      return matchesName && matchesCategory;
    });

    if (sortOrder === 'price-asc') {
      return [...filtered].sort((a, b) => Number(a.price) - Number(b.price));
    }
    if (sortOrder === 'price-desc') {
      return [...filtered].sort((a, b) => Number(b.price) - Number(a.price));
    }
    return filtered;
  }, [products, searchQuery, selectedCategory, sortOrder]);

  if (loading) return <p>Φόρτωση προϊόντων...</p>;
  if (error) return <p style={{ color: 'crimson' }}>{error}</p>;

  return (
    <div style={{ padding: 16 }}>
      <h2>Κατάλογος Προϊόντων</h2>

      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: 12,
          marginBottom: 16,
          alignItems: 'center',
        }}
      >
        <input
          type="text"
          placeholder="Αναζήτηση με όνομα..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          style={{ padding: 8, minWidth: 220 }}
        />

        <select
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
          style={{ padding: 8 }}
        >
          <option value="ALL">Όλες οι κατηγορίες</option>
          {categories.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>

        <select
          value={sortOrder}
          onChange={(e) => setSortOrder(e.target.value)}
          style={{ padding: 8 }}
        >
          <option value="default">Ταξινόμηση: Προεπιλογή</option>
          <option value="price-asc">Τιμή: Χαμηλή προς Υψηλή</option>
          <option value="price-desc">Τιμή: Υψηλή προς Χαμηλή</option>
        </select>

        {(searchQuery || selectedCategory !== 'ALL' || sortOrder !== 'default') && (
          <button
            type="button"
            onClick={() => {
              setSearchQuery('');
              setSelectedCategory('ALL');
              setSortOrder('default');
            }}
            style={{ padding: 8, cursor: 'pointer' }}
          >
            Καθαρισμός φίλτρων
          </button>
        )}
      </div>

      {visibleProducts.length === 0 ? (
        <p>Δεν βρέθηκαν προϊόντα με αυτά τα κριτήρια.</p>
      ) : (
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))',
            gap: 16,
          }}
        >
          {visibleProducts.map((product) => (
            <ProductCard
              key={product._id}
              product={product}
              onAddToCart={onAddToCart}
            />
          ))}   
        </div>
      )}
    </div>
  );
}