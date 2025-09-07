const router = require("express").Router();
const User = require("../Models/user");
const List = require("../Models/list");

//create
router.post("/addTask", async (req, res) => {
  try {
    const { title, body, id } = req.body;

    const existingUser = await User.findById(id);
    if (existingUser) {
      const list = new List({
        title,
        body,
        user: existingUser,
      });
      await list.save().then(() => res.status(200).json({ list }));
      existingUser.list.push(list);
      existingUser.save();
    }
  } catch (error) {
    console.log(error);
  }
});

//update
router.put("/updateTask/:id", async (req, res) => {
  try {
    const { title, body, email } = req.body;

    const existingUser = await User.findOne({ email });
    if (!existingUser) {
      return res.status(404).json({ message: "User not found" });
    }

    // Update task
    const list = await List.findByIdAndUpdate(
      req.params.id,
      { title, body },
      { new: true } // return the updated document
    );

    if (!list) {
      return res.status(404).json({ message: "Task not found" });
    }

    res.status(200).json({ message: "Task Updated", task: list });
    // if (existingUser) {
    //   const list = await List.findByIdAndUpdate(req.params.id, { title, body });
    //   list.save().then(() => res.status(200).json({ message: "Task Updated" }));
    // }
  } catch (error) {
    console.log(error);
  }
});

//delete
router.delete("/deleteTask/:id", async (req, res) => {
  try {
    const { id } = req.body;

    const existingUser = await User.findByIdAndUpdate(id, {
      $pull: { list: req.params.id },
    });
    if (existingUser) {
      await List.findByIdAndDelete(req.params.id).then(() =>
        res.status(200).json({ message: "Task Deleted" })
      );
    }
  } catch (error) {
    console.log(error);
  }
});

//get Tasks
router.get("/getTasks/:id", async (req, res) => {
  const list = await List.find({ user: req.params.id }).sort({ createdAt: -1 });
  if (list.length !== 0) {
    res.status(200).json({ list });
  } else {
    res.status(200).json({ message: "No Task" });
  }
});

module.exports = router;
