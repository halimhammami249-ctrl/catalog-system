export const configs = {
  shopA: {
    siteName: 'Shop A - Buy Mode',
    features: {
      buy: true,
      download: false,
    },
  },

  shopB: {
    siteName: 'Shop B - Download Mode',
    features: {
      buy: false,
      download: true,
    },
  },

  catalog: {
    siteName: 'Public Catalog',
    features: {
      buy: false,
      download: false,
    },
  },
};
