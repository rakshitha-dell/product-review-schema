const mongoose = require("mongoose");

// ====== Product Schema ======

const productSchema = new mongoose.Schema({
    name: {
        type: String,
        require: true, // to display product name
    },
    category: {
        type: String,
        require: true,
        enum: ['electronics', 'fashion', 'home', 'books'], // Product classification
    },
    price: {
        type: Number,
        require: true,
        minimum: 1, //for the price of the product in INR
    },
    inStock: {
        type: Boolean,
        default: true, //for the avalability of product
    },
    releaseDate: {
        type: Date, //for Launch date of the product
    },
    reviews: [
        {
          type: mongoose.Schema.Types.ObjectId,
          ref: "Review", // List of reviews received for this product
        },
    ],
});

// ===== Review Schema ======

const reviewSchema = new mongoose.Schema({
    reviewerName: {
        type: String,
        require: true, // for list of reviews received for this product
    },
    rating: {
        type: Number,
        require: true,
        min: 1,
        max: 5, //for rating score given to the product
    },
    comment: {
        type: String, // for text feedback
    },
    createdAt: {
        type: Date,
        default: Date.now, // for review time submission
    },
    product: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Product",
        require: true, // for the product being reviwed
    },
});

//Export models
const Product = mongoose.model("Product", productSchema);
const Review = mongoose.model("Review", reviewSchema);

module.exports = {Product, Review};