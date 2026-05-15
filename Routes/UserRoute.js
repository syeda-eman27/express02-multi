const express = require("express");
const router = express.Router();
const {  getUsers,getSingleUser,addUser,updateUser,deleteUser}= require("../Controller/UserController");

// GET ALL USERS
router.get("/users", getUsers);
// GET SINGLE USER
router.get("/users/:id", getSingleUser);
// ADD USER
router.post("/users", addUser);
// UPDATE USER
router.put("/users/:id", updateUser);
// DELETE USER
router.delete("/users/:id", deleteUser);
module.exports = router;