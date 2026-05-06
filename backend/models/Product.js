const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
    productName: {
        type: String,
        required: true
    },
    price: {
        type: Number,
        required: true
    },
    image: {
        type: String,
        required: false
    },
    images: {
        type: [String],
        required: false
    },
    category: {
        type: String,
        required: false
    },
    link: {
        type: String,
        required: false
    }
});

module.exports = mongoose.model('Product', productSchema);
