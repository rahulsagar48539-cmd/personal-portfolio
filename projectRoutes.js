const express = require("express");
const router = express.Router();

const Project = require("../models/project");

// Get all projects
router.get("/", async (req, res) => {
    const projects = await Project.find();
    res.json(projects);
});

// Add project
router.post("/", async (req, res) => {
    const project = new Project(req.body);
    await project.save();
    res.json(project);
});

module.exports = router;