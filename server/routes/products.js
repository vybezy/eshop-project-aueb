const express = require('express');
const router = express.Router();

const mongoose = require('mongoose');

const Product = require('../models/Product'); // imports product file

router.get('/', async (req, res) => {

    const products = await Product.find();
    return res.status(200).json(products)

});

router.get('/:id', async (req, res) => {

    const {id} = req.params
    if (!mongoose.Types.ObjectId.isValid(id)) { // mongodb  check to see if valid id
        return res.status(400).json({message: 'Product id isnt valid'})
    }

    const product = await Product.findById(id)
    if (!product) {
        return res.status(404).json({message: 'Product not found.'});
    }

    return res.status(200).json(product);

});

module.exports = router;