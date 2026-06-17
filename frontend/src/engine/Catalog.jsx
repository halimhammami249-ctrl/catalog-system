import ProductCard from './ProductCard';

export default function Catalog({ products, config }) {
  return (
    <div style={styles.wrapper}>
      <div style={styles.grid}>
        {products.map((product) => (
          <ProductCard key={product.id} product={product} config={config} />
        ))}
      </div>
    </div>
  );
}

const styles = {
  wrapper: {
    maxWidth: '1200px',
    margin: '0 auto',
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))',
    gap: '20px',
    padding: '10px',
  },
};
