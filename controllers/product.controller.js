const Product = require("../models/product.model");

exports.createProduct = async (req, res) => {
  try {

    const { title, price, createdBy } = req.body;

    if (!title || !price || !createdBy) {
      return res.status(400).json({ message: "All fields required" });
    }

    const product = new Product({
      title,
      price,
      createdBy
    });

    await product.save();

    res.status(200).json(product);

  } catch (error) {
    console.log(error); // <-- check terminal
    res.status(500).json({ error: error.message });
  }
};