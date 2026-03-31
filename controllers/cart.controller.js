const User = require("../models/user.model");


// add to cart
exports.addToCart = async (req, res) => {
  try {
    const { userId, productId } = req.body;

    const user = await User.findById(userId);

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    const index = user.cart.findIndex(
      item => item.product.toString() === productId
    );

    // increase quantity
    if (index > -1) {
      user.cart[index].quantity += 1;
    } 
    // add new product
    else {
      user.cart.push({
        product: productId,
        quantity: 1
      });
    }

    await user.save();

    res.status(200).json(user.cart);

  } catch (error) {
    console.log(error);
    res.status(500).json({ error: error.message });
  }
};



// get cart
exports.getCart = async (req, res) => {
  try {
    const user = await User.findById(req.params.userId)
      .populate("cart.product");

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    res.status(200).json(user.cart);

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};



// delete cart item
exports.deleteCartItem = async (req, res) => {
  try {
    const { userId, productId } = req.params;

    const user = await User.findById(userId);

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    user.cart = user.cart.filter(
      item => item.product.toString() !== productId
    );

    await user.save();

    res.status(200).json(user.cart);

  } catch (error) {
    console.log(error);
    res.status(500).json({ error: error.message });
  }
};