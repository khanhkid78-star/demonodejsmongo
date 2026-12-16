const express = require('express');
const router = express.Router();

const mongoose = require('mongoose');
const User = require('../models/User');

// Kết nối MongoDB
mongoose.connect(
    'mongodb://127.0.0.1:27017/demonodejsmongoDB'
)
.then(() => {
    console.log('Da ket noi MongoDB!');
})
.catch(err => {
    console.log('Loi ket noi MongoDB:', err);
});


router.get('/', async function(req, res, next) {
    try {
        
        const userFind = await User.find();

        
        res.render('index', {
            title: 'Danh sách người dùng',
            ds: userFind
        });

    } catch (err) {
        next(err);
    }
});



module.exports = router;
