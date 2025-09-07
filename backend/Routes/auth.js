const router = require("express").Router();
const User = require("../Models/user");
const bcrypt = require("bcryptjs");

//Sign-Up

router.post("/signup", async (req, res) => {
  try {
    const { email, username, password } = req.body;
    const hashPassword = bcrypt.hashSync(password);
    const user = new User({ email, username, password: hashPassword });
    await user
      .save()
      .then(() => res.status(200).json({ message: "Sign Up Successfully!" }));
  } catch (error) {
    // console.log(error);
    res.status(200).json({ message: "User Already Exists" });
  }
});

//Log In

router.post("/signin", async (req, res) => {
  try {
    const user = await User.findOne({ email: req.body.email });
    if (!user) {
      res.status(200).json({ message: "Please Sign Up First" });
    }
    const isPassword = bcrypt.compareSync(req.body.password, user.password);

    if (!isPassword) {
      res.status(200).json({ message: "Password is not correct" });
    }
    const { password, ...others } = user._doc;
    res.status(200).json({ others });
  } catch (error) {
    // console.log(error);
    res.status(200).json({ message: "User Already Exists" });
  }
});

module.exports = router;
