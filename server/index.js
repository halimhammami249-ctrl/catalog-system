require('dotenv').config();

const express = require('express');
const cors = require('cors');
const Airtable = require('airtable');

const app = express();
app.use(cors());

const base = new Airtable({
  apiKey: process.env.AIRTABLE_TOKEN,
}).base(process.env.AIRTABLE_BASE_ID);

app.get('/api/products', async (req, res) => {
  try {
    const products = [];

    await base('Products')
      .select()
      .eachPage((records, fetchNextPage) => {
        records.forEach((record) => {
          products.push({
            id: record.id,
            name: record.get('name'),
            price: record.get('price'),
            image: record.get('image'),
            description: record.get('description'),
          });
        });

        fetchNextPage();
      });

    res.json(products);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
