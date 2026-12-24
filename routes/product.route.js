const express = require("express");
const Product = require("../models/product.model.js");
const router = express.Router();
const {getProducts, getProduct, createProduct, updateProduct, deleteProduct} = require('../controllers/product.controller.js');

const getNameProduct = async (req, res) => {
  try {
    const { name } = req.params;
    const product = await Product.find({ name: name });
    res.status(200).json(product);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getPrice = async (req, res) => {
  try {
    const { price } = req.params;
    const product = await Product.find({ price: Number(price) });
    res.status(200).json(product);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


router.get('/', getProducts);
router.get("/:id", getProduct);

router.post("/", createProduct);

// update a product
router.put("/:id", updateProduct);

// delete a product
router.delete("/:id", deleteProduct);

router.get("/name/:name", getNameProduct);
router.get("/price/:price", getPrice);


module.exports = router;