const User = require("../models/user.model");
const Order = require("../models/order.model");


// place order (cart → order)
exports.placeOrder = async (req, res) => {
  try {
    const { userId } = req.body;

    const user = await User.findById(userId).populate("cart.product");

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    if (user.cart.length === 0) {
      return res.status(400).json({ message: "Cart is empty" });
    }

    // create order
    const order = new Order({
      user: userId,
      items: user.cart
    });

    await order.save();

    // empty cart
    user.cart = [];
    await user.save();

    res.json({
      message: "Order placed successfully",
      order
    });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};



// get all user orders
exports.getUserOrders = async (req, res) => {
  try {
    const orders = await Order.find({ user: req.params.userId })
      .populate("items.product");

    console.log(orders); // as asked

    res.json(orders);

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};