import education from "../models/education.model.js";
import extend from "lodash/extend.js";
import errorHandler from "./error.controller.js";

// GET
const list = async (req, res) => {
  try {
    let educations = await education.find().select({});
    res.json(educations);
  } catch (err) {
    return res.status(400).json({
      error: errorHandler.getErrorMessage(err),
    });
  }
};

// GET
const educationByID = async (req, res, next, id) => {
  try {
    let user = await education.findById(id);
    if (!user)
      return res.status("400").json({
        error: "User not found",
      });
    req.profile = user;
    next();
  } catch (err) {
    return res.status("400").json({
      error: "Could not retrieve user",
    });
  }
};

// POST
const create = async (req, res) => {
  const education = new education(req.body);
  try {
    await education.save();
    return res.status(200).json({
      message: "Successfully added education!",
    });
  } catch (err) {
    return res.status(400).json({
      error: errorHandler.getErrorMessage(err),
    });
  }
};

// PUT
const update = async (req, res) => {
  try {
    let education = req.profile;
    console.log("Data to update:", req.body); // <-- ADD THIS LINE
    education = extend(education, req.body);
    await education.save();
    res.json(education);
  } catch (err) {
    return res.status(400).json({
      error: errorHandler.getErrorMessage(err),
    });
  }
};

// DELETE
const remove = async (req, res) => {
  try {
    let education = req.profile;
    let deletededucation = await education.deleteOne();
    res.json(deletededucation);
  } catch (err) {
    return res.status(400).json({
      error: errorHandler.getErrorMessage(err),
    });
  }
};

// DELETE
const removeAll = async (req, res) => {
  try {
    let deletededucations = await education.deleteMany({});
    res.json(deletededucations);
  } catch (err) {
    return res.status(400).json({
      error: errorHandler.getErrorMessage(err),
    });
  }
};

const read = (req, res) => {
  return res.json(req.profile);
};
export default { create, educationByID, read, list, remove, update, removeAll };