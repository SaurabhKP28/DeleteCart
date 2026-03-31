const mongoose = require("mongoose");

const cartSchema = new mongoose.Schema({
  product: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Product"
  },
  quantity: {
    type: Number,
    default: 1
  }
});

const userSchema = new mongoose.Schema({
  name: String,
  email: String,
  password: String,
  cart: [cartSchema]
});


// insert user
userSchema.statics.insertUser = function(data){
  return this.create(data);
};


// find user by id
userSchema.statics.findUserByID = function(id){
  return this.findById(id);
};

module.exports = mongoose.model("User", userSchema);