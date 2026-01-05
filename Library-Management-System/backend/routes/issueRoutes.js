const router = require("express").Router();
const Issue = require("../models/Issue");
const Book = require("../models/Book");

router.post("/", async (req, res) => {
  await Book.findByIdAndUpdate(req.body.bookId, { available: false });
  const issue = new Issue(req.body);
  await issue.save();
  res.json(issue);
});

router.put("/return/:id", async (req, res) => {
  const issue = await Issue.findById(req.params.id);
  await Book.findByIdAndUpdate(issue.bookId, { available: true });
  issue.returned = true;
  await issue.save();
  res.json(issue);
});

module.exports = router;
