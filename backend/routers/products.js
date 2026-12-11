import express from 'express'
import Product from '../models/product.js'
import Category from '../models/category.js'
import mongoose from 'mongoose'

const router = express.Router()

router.get(`/`, async (req, res) => {

    //filtering products by category
    let filter = {};
    if(req.query.categories){
        filter = {category:req.query.categories.split(',')};
    }

   const productList = await Product.find(filter).populate('category').select('name image -_id');
    if(!productList){
        res.status(500).json({success: false})
    }
    res.send(productList);
})

router.get(`/:id`, async (req, res) => {

    const idToGet = req.params.id;
   const product = await Product.findById(idToGet).populate('category');
    if(!product){
        return res.status(500).json({success: false})
    }
    res.status(200).send(product);
})

router.post(`/`, async(req, res) => {

    const category = await Category.findById(req.body.category);
    if(!category) return res.status(400).send('Invalid Category');

    let product = new Product({
        name: req.body.name,
        description: req.body.description,
        richDescription: req.body.richDescription,
        image: req.body.image,
        brand: req.body.brand,
        price: req.body.price,
        category: req.body.category,
        countInStock: req.body.countInStock,
        rating: req.body.rating,
        numReviews: req.body.numReviews,
        isFeatured: req.body.isFeatured,
    })

    product = await product.save();

    if(!product){
        return res.status(500).send('The product cannot be created!');
    }
    res.status(201).send(product)
})

router.put('/:id', async (req, res) =>{

   if(!mongoose.isValidObjectId(req.params.id)){
        return res.status(400).send('Invalid Product Id');
    }

    const category = await Category.findById(req.body.category);
    if(!category) return res.status(400).send('Invalid Category');

    const idToUpdate = req.params.id;
    const product = await Product.findByIdAndUpdate(
        idToUpdate,
        {
        name: req.body.name,
        description: req.body.description,
        richDescription: req.body.richDescription,
        image: req.body.image,
        brand: req.body.brand,
        price: req.body.price,
        category: req.body.category,
        countInStock: req.body.countInStock,
        rating: req.body.rating,
        numReviews: req.body.numReviews,
        isFeatured: req.body.isFeatured,
        },

        //Means i want to return the new updated data
        {new: true}
    )
    if(!product){
    return res.status(500).send('The product cannot be updated!!!');
    }
    res.status(200).send(product);
})

router.delete('/:id', (req, res) => {
    let idToDelete = req.params.id;
    Product.findByIdAndDelete(idToDelete).then(product =>{
        if(product){
            return res.status(200).json({
                success: true,
                message: 'The product is deleted.'
            })
            }
            else{
                return res.status(404).json({
                    success: false,
                    message: 'product not found'
                })
        }
    }).catch(err => {
        return res.status(400).json({
            success: false,
            error: err
        })
    })
})

//GET and count the number of products un the database
//that can be used by the admin to display the number of products in the dashboard
router.get(`/get/count`, async (req, res) => {

    //const idToGet = req.params.id;
   const productCount = await Product.countDocuments();
    if(!productCount){
        return res.status(500).json({success: false})
    }
    res.status(200).send({
        count: productCount
    });
})

//API to  get only the featured products
router.get(`/get/featured/:count`, async (req, res) => {

    //const idToGet = req.params.id;
    const count = parseInt(req.params.count) ? parseInt(req.params.count) : 0;

   const products = await Product.find({isFeatured: true}).limit(count);
    if(!products){
        return res.status(500).json({success: false})
    }
    res.status(200).send(products);
})

export default router;