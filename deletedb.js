
const mongoose = require('mongoose');
const User = require('./models/User');

const deleteUser = async () => {
    try {
        // Kết nối MongoDB
        await mongoose.connect(
            'mongodb://127.0.0.1:27017/demonodejsmongoDB'
        );

        // Xóa người dùng có name = le
        await User.deleteOne({
            name: 'le'
        });

        // Kiểm tra lại dữ liệu
        const userFind = await User.findOne({
            name: 'le'
        });

        console.log('Delete user:', userFind);

    } catch (err) {
        console.log(err);
    } finally {
        await mongoose.disconnect();
    }
};

deleteUser();
