require('dotenv').config({ path: '../.env' });
const Airtable = require('airtable');
const XLSX = require('xlsx');
const fs = require('fs');
const path = require('path');
const cloudinary = require('cloudinary').v2;

// --------------------
// CLOUDINARY CONFIG
// --------------------
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

// --------------------
// AIRTABLE CONFIG
// --------------------
const base = new Airtable({
  apiKey: process.env.AIRTABLE_TOKEN,
}).base(process.env.AIRTABLE_BASE_ID);

// --------------------
// LOAD EXCEL
// --------------------
const workbook = XLSX.readFile('../scripts/products.xlsx');
const sheet = workbook.Sheets[workbook.SheetNames[0]];
const products = XLSX.utils.sheet_to_json(sheet);

// --------------------
// UPLOAD IMAGE TO CLOUDINARY
// --------------------
async function uploadImage(imageName) {
  const filePath = path.join(__dirname, '../images', imageName);

  if (!fs.existsSync(filePath)) {
    console.warn('⚠️ Image not found:', imageName);
    return null;
  }

  const result = await cloudinary.uploader.upload(filePath, {
    folder: 'catalog-system',
  });

  return result.secure_url;
}

// --------------------
// MAIN IMPORT
// --------------------
async function importData() {
  console.log('🚀 Starting full import...');

  for (const product of products) {
    try {
      console.log('Processing:', product.name);

      // 1. Upload image
      const imageUrl = await uploadImage(product.image);

      // 2. Send to Airtable
      await base('Products').create([
        {
          fields: {
            name: product.name,
            price: Number(product.price),
            image: imageUrl,
            description: product.description,
          },
        },
      ]);

      console.log('✔ Imported:', product.name);
    } catch (err) {
      console.error('❌ Error:', product.name, err.message);
    }
  }

  console.log('🎉 Import completed');
}

importData();
