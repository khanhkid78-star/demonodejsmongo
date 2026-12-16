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


router.get('/form-add', function(req, res) {

    res.render('form-add', {
        title: 'Thêm người dùng',
        error: null,
        old: {
            name: '',
            age: ''
        }
    });

});



router.post('/add', async function(req, res, next) {

    try {

        const name = (req.body.name || '').trim();

        const ageText = String(req.body.age ?? '').trim();

        const age = Number(ageText);

        
        if (
            !name ||
            ageText === '' ||
            !Number.isInteger(age) ||
            age < 0
        ) {
            return res.status(400).render('form-add', {
                title: 'Thêm người dùng',
                error: 'Vui lòng nhập tên và tuổi hợp lệ.',
                old: {
                    name: name,
                    age: ageText
                }
            });
        }

        
        await User.create({
            name: name,
            age: age
        });

        // Quay ve trang chu
        res.redirect('/');

    } catch (err) {

        next(err);

    }

});



router.get('/form-delete/:id', async function(req, res, next) {

    try {

        const id = req.params.id;

        
        if (!mongoose.isValidObjectId(id)) {
            return res.status(400).send('ID không hợp lệ');
        }

        
        const result = await User.findByIdAndDelete(id);

        if (!result) {
            return res.status(404).send('Không tìm thấy người dùng');
        }

        
        res.redirect('/');

    } catch (err) {

        next(err);

    }

});


router.get('/form-update/:id', async function(req, res, next) {

    try {

        const id = req.params.id;

        
        if (!mongoose.isValidObjectId(id)) {
            return res.status(400).send('ID không hợp lệ');
        }

        
        const user = await User.findById(id);

        if (!user) {
            return res.status(404).send('Không tìm thấy người dùng');
        }

        
        res.render('form-update', {
            title: 'Cập nhật người dùng',
            user: user,
            error: null
        });

    } catch (err) {

        next(err);

    }

});


router.post('/update/:id', async function(req, res, next) {

    try {

        const id = req.params.id;

        if (!mongoose.isValidObjectId(id)) {
            return res.status(400).send('ID không hợp lệ');
        }

        const name = (req.body.name || '').trim();

        const ageText = String(req.body.age ?? '').trim();

        const age = Number(ageText);

        
        if (
            !name ||
            ageText === '' ||
            !Number.isInteger(age) ||
            age < 0
        ) {

            return res.status(400).render('form-update', {
                title: 'Cập nhật người dùng',
                user: {
                    _id: id,
                    name: name,
                    age: ageText
                },
                error: 'Vui lòng nhập tên và tuổi hợp lệ.'
            });

        }

        
        const updatedUser = await User.findByIdAndUpdate(
            id,
            {
                name: name,
                age: age
            },
            {
                new: true,
                runValidators: true
            }
        );

        if (!updatedUser) {
            return res.status(404).send('Không tìm thấy người dùng');
        }

        res.redirect('/');

    } catch (err) {

        next(err);

    }

});

module.exports = router;
