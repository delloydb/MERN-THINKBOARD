import express from "express";

const app = express();

app.get("/", (req, res) => {
  res.send("sever is working successfully");
});
app.listen(5000, () => {
  console.log("server started at http://localhost:5000 hello");
});

//ijj5YuaY911lHGOz
