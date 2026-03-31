const express = require("express");
const router = express.Router();
const cartController = require("../controllers/cart.controller");

router.post("/add", cartController.addToCart);
router.get("/:userId", cartController.getCart);

// IMPORTANT: delete route with params
router.delete("/:userId/:productId", cartController.deleteCartItem);

module.exports = router;