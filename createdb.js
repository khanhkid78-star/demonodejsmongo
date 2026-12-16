
const mongoose = require('mongoose');
const User = require('./models/User');

const createUser = async () => {
    try {
        // Kết nối MongoDB
        await mongoose.connect(
            'mongodb://127.0.0.1:27017/demonodejsmongoDB'
        );

        console.log('MongoDB connected!');

        // Thêm dữ liệu
        const result = await User.create([
            { name: 'le', age: 41 },
            { name: 'the', age: 22 }
        ]);

        console.log('Created users:', result);

    } catch (err) {
        console.log('Error:', err);
    } finally {
        await mongoose.disconnect();
    }
};

createUser();
