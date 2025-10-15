import project from "../models/project.model.js";
import extend from "lodash/extend.js";
import errorHandler from "./error.controller.js";

// GET
const list = async (req, res) => {
  try {
    let projects = await project.find().select({});
    res.json(projects);
  } catch (err) {
    return res.status(400).json({
      error: errorHandler.getErrorMessage(err),
    });
  }
};

// GET
const projectByID = async (req, res, next, id) => {
  try {
    let user = await project.findById(id);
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
  const project = new project(req.body);
  try {
    await project.save();
    return res.status(200).json({
      message: "Successfully added project!",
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
    let project = req.profile;
    console.log("Data to update:", req.body); // <-- ADD THIS LINE
    project = extend(project, req.body);
    await project.save();
    res.json(project);
  } catch (err) {
    return res.status(400).json({
      error: errorHandler.getErrorMessage(err),
    });
  }
};

// DELETE
const remove = async (req, res) => {
  try {
    let project = req.profile;
    let deletedproject = await project.deleteOne();
    res.json(deletedproject);
  } catch (err) {
    return res.status(400).json({
      error: errorHandler.getErrorMessage(err),
    });
  }
};

// DELETE
const removeAll = async (req, res) => {
  try {
    let deletedprojects = await project.deleteMany({});
    res.json(deletedprojects);
  } catch (err) {
    return res.status(400).json({
      error: errorHandler.getErrorMessage(err),
    });
  }
};

const read = (req, res) => {
  return res.json(req.profile);
};
export default { create, projectByID, read, list, remove, update, removeAll };