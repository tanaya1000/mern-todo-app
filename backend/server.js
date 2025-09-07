const express = require("express");
const app = express();
const cors = require("cors");
require("./Database/db");
const auth = require("./Routes/auth");
const list = require("./Routes/list");
app.use(express.json());
app.use(cors());

app.get("/", (req, res) => {
  res.send("Hello");
});

app.use("/api/v1", auth);
app.use("/api/v2", list);

app.listen(5000, () => {
  console.log("Server started...");
});
