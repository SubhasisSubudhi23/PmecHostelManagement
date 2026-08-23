const mongoose = require("mongoose");
const studentConnection = require("../studentDb");

const MonthlyBillEntrySchema = new mongoose.Schema({
    monthKey: { type: String, required: true },
    monthLabel: { type: String, required: true },
    totalMeals: { type: Number, required: true },
    amountPerMeal: { type: Number, default: 100 },
    amountDue: { type: Number, required: true },
    updatedAt: { type: Date, default: Date.now }
}, { _id: false });

module.exports = studentConnection.model("MonthlyBillEntry", MonthlyBillEntrySchema);