const mongoose = require("mongoose");
const MonthlyBillEntry = require("./Monthlybillentry");
const studentConnection = require("../studentDb");

const StudentBillingSchema = new mongoose.Schema({
    studentId: { type: String, required: true, unique: true },
    name: String,
    monthlyBills: [MonthlyBillEntry.schema]
}, { timestamps: true });
module.exports = studentConnection.model("StudentBilling", StudentBillingSchema, "StudentBillings");
