export default function ProductCard({ product, config }) {
  return (
    <div style={styles.card}>
      <div style={styles.imageWrapper}>
        <img src={product.image} alt={product.name} style={styles.image} />
      </div>

      <div style={styles.content}>
        <h3 style={styles.title}>{product.name}</h3>
        <p style={styles.desc}>{product.description}</p>

        <div style={styles.bottom}>
          <span style={styles.price}>{product.price} €</span>

          <div style={styles.actions}>
            {config.features.buy && <button style={styles.buyBtn}>Buy</button>}

            {config.features.download && (
              <button style={styles.downloadBtn}>Download</button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

const styles = {
  card: {
    background: '#fff',
    borderRadius: '16px',
    overflow: 'hidden',
    boxShadow: '0 6px 20px rgba(0,0,0,0.08)',
    transition: 'transform 0.2s ease, box-shadow 0.2s ease',
    cursor: 'pointer',
  },

  imageWrapper: {
    width: '100%',
    height: '180px',
    overflow: 'hidden',
    background: '#f5f5f5',
  },

  image: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
  },

  content: {
    padding: '14px',
  },

  title: {
    fontSize: '16px',
    margin: '0 0 6px 0',
    fontWeight: '600',
  },

  desc: {
    fontSize: '13px',
    color: '#666',
    marginBottom: '12px',
  },

  bottom: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  price: {
    fontWeight: 'bold',
    fontSize: '15px',
  },

  actions: {
    display: 'flex',
    gap: '8px',
  },

  buyBtn: {
    padding: '6px 10px',
    borderRadius: '8px',
    border: 'none',
    background: '#111',
    color: '#fff',
    fontSize: '12px',
    cursor: 'pointer',
  },

  downloadBtn: {
    padding: '6px 10px',
    borderRadius: '8px',
    border: '1px solid #ccc',
    background: '#fff',
    fontSize: '12px',
    cursor: 'pointer',
  },
};
