const express = require('express');
const router = express.Router();

const mongoose = require('mongoose');

const Product = require('../models/Product'); // imports product file

const auth = require('../middleware/auth');
const admin = require('../middleware/admin');

router.get('/', async (req, res) => {

    const products = await Product.find();
    return res.status(200).json(products)

});

router.get('/:id', async (req, res) => {

    const {id} = req.params
    if (!mongoose.Types.ObjectId.isValid(id)) { // mongodb  check to see if valid id
        return res.status(400).json({message: "Product id isnt valid"})
    }

    const product = await Product.findById(id)
    if (!product) {
        return res.status(404).json({message: "Product not found."});
    }

    return res.status(200).json(product);

});

router.post('/', auth, admin, async (req,res) => {

    const { name, description, category, price, stock, image } = req.body;

    if (!name || !category || !price ) {
        return res.status(400).json({message: "'Name','Category', and 'Price' fields are required."})
    }

    if (price <= 0) {
        return res.status(400).json({message: "Price has to be a positive number."});
    }
    if (stock < 0) {
        return res.status(400).json({message: "Stock can't be negative."});
    }

    const product = new Product({ name, description, category, price, stock, image });
    await product.save();

    return res.status(201).json({
        message: "Successfully posted new product.",
        product
    })

});

router.put('/:id', auth, admin, async (req,res) => {

    const {id} = req.params
    const { name, description, category, price, stock, image } = req.body;

    if (!mongoose.Types.ObjectId.isValid(id)) { // mongodb  check to see if valid id
        return res.status(400).json({message: "Product id isnt valid"})
    }

    if (price !== undefined && price <= 0) {
        return res.status(400).json({message: "Price has to be a positive number."});
    }
    if (stock < 0) {
        return res.status(400).json({message: "Stock can't be negative."});
    }

    const product = await Product.findByIdAndUpdate(id, req.body, { new: true, runValidators: true }); // finds the product by Id and updates the updated fields
    if (!product) {
        return res.status(404).json({message: "No product found."})
    }

    return res.status(200).json({
        message: "Product details succesfully updated.",
        product
    })

});

router.delete('/:id', auth, admin, async (req,res) => {

    const {id} = req.params

    if (!mongoose.Types.ObjectId.isValid(id)) { // mongodb  check to see if valid id
        return res.status(400).json({message: "Product id isnt valid"})
    }

    const product = await Product.findByIdAndDelete(id); // finds, deletes  and returns deleted product
    if (!product) {
        return res.status(404).json({message: "No product found"});
    }

    return res.status(200).json({
        message: "Product deleted.",
        product

    })

})

module.exports = router;