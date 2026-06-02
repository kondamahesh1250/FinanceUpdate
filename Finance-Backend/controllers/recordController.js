const Record = require("../models/Record");

exports.createRecord = async (req, res) => {
  try {
    const { amount, type, category, date } = req.body;

    if (!amount || !type || !category || !date) {
      return res.status(400).json({
        msg: "Amount, type, category and date are required",
      });
    }

    const record = await Record.create({
      ...req.body,
      createdBy: req.user.id,
    });
    res.json(record);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};

exports.getRecords = async (req, res) => {
  const filters = {};

  if (req.query.type) filters.type = req.query.type;
  if (req.query.category) filters.category = req.query.category;

  const records = await Record.find(filters);
  res.json(records);
};

exports.updateRecord = async (req, res) => {
  const record = await Record.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
  });
  res.json(record);
};

exports.deleteRecord = async (req, res) => {
  await Record.findByIdAndDelete(req.params.id);
  res.json({ msg: "Deleted" });
};
