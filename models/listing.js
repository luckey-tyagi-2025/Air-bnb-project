const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const listingSchema = new Schema ({
    title: {
        type: String,
        required: true,
    },
    description: String,
    image: {
        type: String,
        default: "https://images.unsplash.com/photos/lone-tree-in-a-green-field-under-a-blue-sky-DYhF23HcIx4",
        set: (v) => v === "" 
        ? "https://images.unsplash.com/photos/lone-tree-in-a-green-field-under-a-blue-sky-DYhF23HcIx4" 
        : v,
    },
    price: Number,
    location: String,
    country: String,
})

const Listing = mongoose.model("Listing", listingSchema);
module.exports = Listing;