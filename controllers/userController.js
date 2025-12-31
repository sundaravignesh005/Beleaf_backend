import User from "../models/User.js";

// This opertion wil be  create 
export const createUser = async (req, res) => {
  try {
    const user = await User.create(req.body);
    res.status(201).json(user);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

export const getUsers = async (req, res) => {
  const users = await User.find();
  res.json(users);
};

//  this is a read operation 
export const getUserById = async (req, res) => {
  const user = await User.findById(req.params.id);
  if (!user) return res.status(404).json({ message: "User not found" });
  res.json(user);
};

// this one is the update operation 
export const updateUser = async (req, res) => {
  const user = await User.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );
  res.json(user);
};

// tisis teh delete operation 
        export const deleteUser = async (req, res) => {
       await User.findByIdAndDelete(req.params.id);
      res.json({ message: "User deleted successfullly" });
};
