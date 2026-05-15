let users = [
  {
    id: 1,
    name: "Ali",
    age: 20
  },
  {
    id: 2,
    name: "Ahmed",
    age: 22
  }
];


// GET ALL USERS
const getUsers = (req, res) => {
  res.json(users);
};


// GET SINGLE USER
const getSingleUser = (req, res) => {
  const user = users.find(u => u.id == req.params.id);

  if (!user) {
    return res.status(404).json({
      message: "User Not Found"
    });
  }

  res.json(user);
};


// ADD USER
const addUser = (req, res) => {
  const newUser = {
    id: users.length + 1,
    name: req.body.name,
    age: req.body.age
  };

  users.push(newUser);

  res.status(201).json({
    message: "User Added",
    user: newUser
  });
};


// UPDATE USER
const updateUser = (req, res) => {
  const user = users.find(u => u.id == req.params.id);

  if (!user) {
    return res.status(404).json({
      message: "User Not Found"
    });
  }

  user.name = req.body.name || user.name;
  user.age = req.body.age || user.age;

  res.json({
    message: "User Updated",
    user
  });
};


// DELETE USER
const deleteUser = (req, res) => {
  const userIndex = users.findIndex(
    u => u.id == req.params.id
  );

  if (userIndex === -1) {
    return res.status(404).json({
      message: "User Not Found"
    });
  }

  users.splice(userIndex, 1);

  res.json({
    message: "User Deleted"
  });
};


module.exports = {
  getUsers,
  getSingleUser,
  addUser,
  updateUser,
  deleteUser
};