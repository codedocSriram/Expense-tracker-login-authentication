const Users = require("../models/users");

const addNewUser = async (req, res) => {
  try {
    const { username, email, password } = req.body;
    const newUser = await Users.create({
      username,
      email,
      password
    });
    console.log(`User ${username} added`);
    res.status(201).send(`User ${username} added`);
  } catch (error) {
    if (error.message === "Validation error") {
      console.log(`An acount with email id ${req.body.email} already exist`);
      res
        .status(409)
        .send(`An acount with email id ${req.body.email} already exist`);
      return;
    }
    console.log(`An error occured in userController file: ${error.message}`);
    res
      .status(500)
      .send(`An error occured in userController file: ${error.message}`);
  }
};

const checkUser = async (req, res) => {
  try {
    console.log(req.body);
    const { email, password } = req.body;
    const userExist = await Users.findOne({
      where: {
        email: email
      }
    });
    console.log(userExist);
    if (userExist === null) {
      console.log(`Account does not exist`);
      res.status(404).json({
        success: false,
        status: 404,
        message: "Account does not exist"
      });
      res.end();
      return;
    }
    const isPasswordTrue = userExist.password == password;
    if (!isPasswordTrue) {
      console.log(`Worng password, please try again`);
      res.status(401).json({
        success: false,
        status: 401,
        message: "Worng password, please try again"
      });
      res.end();
      return;
    }
    console.log(`Welcome back ${userExist.username}!`);
    res.status(200).json({
      success: true,
      status: 200,
      message: `Welcome back ${userExist.username}!`
    });
    console.log(isPasswordTrue);
    res.end();
  } catch (error) {
    console.log(`An error occured in userController file: ${error.message}`);
    res.status(500).json({
      success: false,
      status: 500,
      message: `An error occured in userController file: ${error.message}`
    });
    res.end();
  }
};

module.exports = {
  addNewUser,
  checkUser
};
