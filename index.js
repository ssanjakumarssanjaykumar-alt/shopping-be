// const express = require("express");
// const cors = require("cors");
// const mongoose=require("mongoose");
// const dotenv=require("dotenv");

// dotenv.config();
// const dns=require("dns");

// dns.setServers(["8.8.8.8","1.1.1.1"])

// const app=express();
// app.listen(process.env.PORT,"0.0.0.0")
// app.use(cors())

// mongoose.connect(process.env.MONGO_URI)
// .then(()=>{
//     console.log("connected to db")
// })


// const express = require("express");
// const cors = require("cors");
// const mongoose = require("mongoose");
// const dotenv = require("dotenv");
// const dns = require("dns");

// dotenv.config();
// dns.setServers(["8.8.8.8", "1.1.1.1"]);

// const app = express();


// app.use(cors());
// app.use(express.json()); 
// mongoose.connect(process.env.MONGO_URI)
//   .then(() => {
//     console.log("Connected to DB successfully!");
//   })
//   .catch((err) => {
//     console.error("DB Connection Error:", err);
//   });

//  const productSchema = new mongoose.Schema({
//   name: String,
//   category: String,
//   price: Number,
//   discountPrice: Number,
//   offerPercentage: Number,
//   ratings: Number,
//   ratingUsers: Number,
//   image: String,
//   description: String,
//   stock: Number
// });

// const Product = mongoose.model("Product", productSchema);

const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const dns = require("dns");

dotenv.config();
dns.setServers(["8.8.8.8", "1.1.1.1"]);

const app = express();

app.use(cors());
app.use(express.json());

const productSchema = new mongoose.Schema({
  name: String,
  category: String,
  price: Number,
  discountedPrice: Number,
  offerPercentage: Number,
  ratings: Number,
  ratingUsers: Number,
  image: String,
  description: String,
  stock: Number
});

const Product=mongoose.model("Product",productSchema);

app.get("/",(req,res)=>{
  res.send(" Backend is Running");
});

app.get("/products",async(req,res)=>{
  const products=await Product.find();
  res.json(products);
});

app.post("/addProduct",async(req,res)=>{
  const product=new Product(req.body);
  await product.save();
  res.json(product);
});

app.get("/clear", async (req, res) => {
  await Product.deleteMany({});
  res.send("Cleared!");
});

mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log("Connected to DB successfully!");
    app.listen(5000, () => {
      console.log("Server running on port 5000");
    });
  })
  .catch((err) => {
    console.error("DB Connection Error:", err);
  });
  
  const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
