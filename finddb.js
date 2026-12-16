
const mongoose = require('mongoose');
const User = require('./models/User');

const findUser = async () => {
    try {
        // Kết nối MongoDB
        await mongoose.connect(
            'mongodb://127.0.0.1:27017/demonodejsmongoDB'
        );

        // Truy vấn tất cả người dùng
        const userFind = await User.find();

        console.log('Find users:');
        console.log(userFind);

    } catch (err) {
        console.log(err);
    } finally {
        await mongoose.disconnect();
    }
};

findUser();
