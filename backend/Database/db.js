const mongoose = require("mongoose");

const db = async (req, res) => {
  try {
    await mongoose
      .connect(
        "mongodb+srv://tanaya:tanaya@cluster0.zhgn8pf.mongodb.net/MernToDo"
      )
      .then(() => {
        console.log("Connected...");
      });
  } catch (error) {
    res.status(400).json({ message: "Not Connected" });
  }
};
db();
