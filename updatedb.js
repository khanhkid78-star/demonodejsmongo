
const mongoose = require('mongoose');
const User = require('./models/User');

const updateUser = async () => {
    try {
        // Kết nối MongoDB
        await mongoose.connect(
            'mongodb://127.0.0.1:27017/demonodejsmongoDB'
        );

        // Cập nhật người dùng có age >= 40
        await User.updateOne(
            { age: { $gte: 40 } },
            { $set: { name: 'quannew' } }
        );

        // Truy vấn lại dữ liệu
        const userFind = await User.findOne();

        console.log('Update user:', userFind);

    } catch (err) {
        console.log(err);
    } finally {
        await mongoose.disconnect();
    }
};

updateUser();
