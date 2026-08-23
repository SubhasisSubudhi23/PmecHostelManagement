const mongoose = require("mongoose");

const VendorFeedbackSchema = new mongoose.Schema({
    studentId: { type: String, required: true, unique: true },
    name: String,
    month: Number,
    year: Number,
    ratings: {
        overall: { type: Number, default: 0 },
        foodQuality: { type: Number, default: 0 },
        cleanliness: { type: Number, default: 0 },
        behavior: { type: Number, default: 0 }
    },
    comment: { type: String, default: "" }
}, { timestamps: true });
module.exports = mongoose.model("VendorFeedback", VendorFeedbackSchema);