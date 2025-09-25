const express = require("express");
const usersRouter = require("./routes/usersRouter");
const db = require("./utils/dbConnection");

const app = express();

app.use(express.json());

app.use(express.static("./public"));

app.use("/api/users", usersRouter);

db
  .sync({ force: false })
  .then(() => {
    app.listen(4000, () => {
      console.log("Server is running in port 4000");
    });
  })
  .catch(err => {
    console.log(err);
  });
