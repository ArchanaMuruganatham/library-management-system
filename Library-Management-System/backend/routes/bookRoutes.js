const router = require("express").Router();
const Book = require("../models/Book");

router.get("/", async (req, res) => {
  const { q = "", page = 1 } = req.query;
  const limit = 6;

  const books = await Book.find({
    title: { $regex: q, $options: "i" },
  })
    .skip((page - 1) * limit)
    .limit(limit);

  res.json(books);
});

router.post("/", async (req, res) => {
  const book = new Book(req.body);
  await book.save();
  res.json(book);
});

router.put("/:id", async (req, res) => {
  await Book.findByIdAndUpdate(req.params.id, req.body);
  res.json({ msg: "Book Updated" });
});

router.delete("/:id", async (req, res) => {
  await Book.findByIdAndDelete(req.params.id);
  res.json({ msg: "Book Deleted" });
});

module.exports = router;
