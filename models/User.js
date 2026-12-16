
const mongoose = require('mongoose');

// Khai báo Schema
const userSchema = new mongoose.Schema({
    name: String,
    age: Number
});

// Tạo Model
const User = mongoose.model('User', userSchema);

// Xuất Model
module.exports = User;
