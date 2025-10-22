const express = require('express');
const fs = require('fs');
const path = require('path');

const router = express.Router();
const dataFile = path.join(__dirname, '../data/products.json');

// GET /products → Send all products in JSON
router.get('/', (req, res) => {
  fs.readFile(dataFile, 'utf8', (err, data) => {
    if (err) return res.status(500).json({ error: 'Error reading file' });
    const products = JSON.parse(data || '[]');
    res.json(products);
  });
});

// POST /products → Add new product using request body (JSON)
router.post('/', (req, res) => {
  const newProduct = req.body;

  fs.readFile(dataFile, 'utf8', (err, data) => {
    if (err) return res.status(500).json({ error: 'Error reading file' });

    const products = JSON.parse(data || '[]');
    newProduct.id = products.length ? products[products.length - 1].id + 1 : 1;
    products.push(newProduct);

    fs.writeFile(dataFile, JSON.stringify(products, null, 2), (err) => {
      if (err) return res.status(500).json({ error: 'Error writing file' });
      res.status(201).json(newProduct);
    });
  });
});

module.exports = router;
