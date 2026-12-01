
const express = require("express");
const router = express.Router();

const {
  getAllAssets,
  getAssetById,
  createAsset,
  updateAsset,
  deleteAsset,
} = require("../controllers/assetController");

// GET all assets with optional filters
router.get("/", getAllAssets);

// GET one asset
router.get("/:id", getAssetById);

// CREATE asset
router.post("/", createAsset);

// UPDATE asset
router.put("/:id", updateAsset);

// DELETE asset
router.delete("/:id", deleteAsset);

module.exports = router;
