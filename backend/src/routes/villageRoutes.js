
const express = require("express");
const router = express.Router();

const {
  getAllVillages,
  getVillageById,
  createVillage,
  updateVillage,
  deleteVillage,
} = require("../controllers/villageController");

// GET all villages
router.get("/", getAllVillages);

// GET one village
router.get("/:id", getVillageById);

// CREATE village
router.post("/", createVillage);

// UPDATE village
router.put("/:id", updateVillage);

// DELETE village
router.delete("/:id", deleteVillage);

module.exports = router;
