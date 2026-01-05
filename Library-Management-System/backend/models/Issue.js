const mongoose = require("mongoose");

const IssueSchema = new mongoose.Schema({
  bookId: { type: mongoose.Schema.Types.ObjectId, ref: "Book" },
  issuedTo: String,
  issueDate: { type: Date, default: Date.now },
  returned: { type: Boolean, default: false },
});

module.exports = mongoose.model("Issue", IssueSchema);
