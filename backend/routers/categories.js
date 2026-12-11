import { trusted } from 'mongoose';
import Category from '../models/category.js'
import express from 'express'

const router = express.Router()

router.get(`/`, async (req, res) =>{
    const categoryList = await Category.find();

    if(!categoryList){
        res.status(500).json({success: false})
    }

    res.status(200).send(categoryList)
})

//Category by id

router.get('/:id', async(req,res) => {
    const category = await Category.findById(req.params.id);
    if(!category){
        res.status(500).json({
            message: 'The category with the given id was not found'
        })
    }

    res.status(200).send(category);
})

router.post(`/`, async (req, res) =>{
    let category = new Category({
        name: req.body.name,
        icon: req.body.icon,
        color:  req.body.color
    })
    category = await category.save()

    if(!category){
    return res.status(404).send('The category cannot be saved!');
    }

    res.send(category)
    
})


//Udate gategory
router.put('/:id', async (req, res) =>{
    const idToUpdate = req.params.id;
    const category = await Category.findByIdAndUpdate(
        idToUpdate,
        {
            name: req.body.name,
            icon: req.body.icon,
            color: req.body.color
        },

        //Means i want to return the new updated data
        {new: trusted}
    )
    if(!category){
    return res.status(404).send('The category cannot be saved!');
    }
    res.status(200).send(category);
})

//Delete category using the promise way
router.delete('/:id', (req, res) => {
    let idToDelete = req.params.id;
    Category.findByIdAndDelete(idToDelete).then(category =>{
        if(category){
            return res.status(200).json({
                success: true,
                messge: 'The category is deleted.'
                 })
            }
            else{
                return res.status(404).json({
                    success: false,
                    message: 'Categorry not found'
                })
        }
    }).catch(err => {
        return res.status(400).json({
            success: false,
            error: err
        })
    })
})

export default router;