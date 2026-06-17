import { useEffect, useState } from 'react';
import Catalog from './engine/Catalog';
import { configs } from './engine/config';

// -----------------------------
// DOMAIN-BASED SITE DETECTION
// -----------------------------
function getSiteKey() {
  const hostname = window.location.hostname;

  if (hostname === 'localhost') {
    return 'shopB';
  }

  if (hostname.includes('shopa')) return 'shopA';
  if (hostname.includes('shopb')) return 'shopB';

  return 'catalog';
}

function App() {
  const [products, setProducts] = useState([]);

  const siteKey = getSiteKey();
  const config = configs[siteKey] || configs.catalog;

  useEffect(() => {
    fetch('http://localhost:5000/api/products')
      .then((res) => res.json())
      .then((data) => setProducts(data))
      .catch((err) => console.error('Error loading products:', err));
  }, []);

  return (
    <div style={{ padding: 20, fontFamily: 'Arial' }}>
      <h1 style={{ marginBottom: 20 }}>{config.siteName}</h1>

      <Catalog products={products} config={config} />
    </div>
  );
}

export default App;
