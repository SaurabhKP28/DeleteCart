const express = require("express");
const connectDB = require("./config/db");

const userRoutes = require("./routes/user.routes");
const cartRoutes = require("./routes/cart.routes");
const productRoutes = require("./routes/product.routes"); // add
const orderRoutes = require("./routes/order.routes");


const app = express();

app.use(express.json());

connectDB();

app.use("/users", userRoutes);
app.use("/cart", cartRoutes);
app.use("/products", productRoutes); // add
app.use("/orders", orderRoutes);


app.listen(3000, () => {
  console.log("Server running on port 3000");
});