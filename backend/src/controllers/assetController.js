
const db = require("../config/database");

const allowedCategories = [
  "school",
  "hospital",
  "water_tank",
  "road",
  "other",
];

const allowedStatuses = [
  "functional",
  "needs_attention",
  "not_functional",
  "unknown",
];

// ==========================================
// GET ALL ASSETS
// GET /api/assets
// ==========================================

const getAllAssets = (req, res, next) => {
  try {
    const { village_id, category, status } = req.query;

    let query = `
      SELECT
        a.*,
        v.name AS village_name,
        v.district,
        v.state
      FROM assets a
      JOIN villages v ON v.id = a.village_id
      WHERE 1 = 1
    `;

    const params = [];

    if (village_id !== undefined) {
      const villageId = Number(village_id);

      if (!Number.isSafeInteger(villageId) || villageId <= 0) {
        return res.status(400).json({
          success: false,
          message: "Invalid village ID",
        });
      }

      query += " AND a.village_id = ?";
      params.push(villageId);
    }

    if (category !== undefined) {
      if (!allowedCategories.includes(category)) {
        return res.status(400).json({
          success: false,
          message: "Invalid asset category",
        });
      }

      query += " AND a.category = ?";
      params.push(category);
    }

    if (status !== undefined) {
      if (!allowedStatuses.includes(status)) {
        return res.status(400).json({
          success: false,
          message: "Invalid asset status",
        });
      }

      query += " AND a.status = ?";
      params.push(status);
    }

    query += " ORDER BY a.id DESC";

    const assets = db.prepare(query).all(...params);

    res.status(200).json({
      success: true,
      count: assets.length,
      data: assets,
    });
  } catch (error) {
    next(error);
  }
};

// ==========================================
// GET ASSET BY ID
// GET /api/assets/:id
// ==========================================

const getAssetById = (req, res, next) => {
  try {
    const id = Number(req.params.id);

    if (!Number.isSafeInteger(id) || id <= 0) {
      return res.status(400).json({
        success: false,
        message: "Invalid asset ID",
      });
    }

    const asset = db.prepare(`
      SELECT
        a.*,
        v.name AS village_name,
        v.district,
        v.state
      FROM assets a
      JOIN villages v ON v.id = a.village_id
      WHERE a.id = ?
    `).get(id);

    if (!asset) {
      return res.status(404).json({
        success: false,
        message: "Asset not found",
      });
    }

    res.status(200).json({
      success: true,
      data: asset,
    });
  } catch (error) {
    next(error);
  }
};

// ==========================================
// CREATE ASSET
// POST /api/assets
// ==========================================

const createAsset = (req, res, next) => {
  try {
    const {
      village_id,
      name,
      category,
      latitude,
      longitude,
      description,
      status,
    } = req.body;

    const villageId = Number(village_id);
    const lat = Number(latitude);
    const lng = Number(longitude);

    if (
      village_id === undefined ||
      village_id === null ||
      village_id === "" ||
      !Number.isSafeInteger(villageId) ||
      villageId <= 0
    ) {
      return res.status(400).json({
        success: false,
        message: "A valid village ID is required",
      });
    }

    if (typeof name !== "string" || !name.trim()) {
      return res.status(400).json({
        success: false,
        message: "Asset name is required",
      });
    }

    if (!allowedCategories.includes(category)) {
      return res.status(400).json({
        success: false,
        message: "Invalid asset category",
        allowedCategories,
      });
    }

    if (
      latitude === undefined ||
      latitude === null ||
      latitude === "" ||
      !Number.isFinite(lat) ||
      lat < -90 ||
      lat > 90
    ) {
      return res.status(400).json({
        success: false,
        message: "Valid latitude between -90 and 90 is required",
      });
    }

    if (
      longitude === undefined ||
      longitude === null ||
      longitude === "" ||
      !Number.isFinite(lng) ||
      lng < -180 ||
      lng > 180
    ) {
      return res.status(400).json({
        success: false,
        message: "Valid longitude between -180 and 180 is required",
      });
    }

    const assetStatus = status || "unknown";

    if (!allowedStatuses.includes(assetStatus)) {
      return res.status(400).json({
        success: false,
        message: "Invalid asset status",
        allowedStatuses,
      });
    }

    if (
      description !== undefined &&
      description !== null &&
      typeof description !== "string"
    ) {
      return res.status(400).json({
        success: false,
        message: "Description must be text",
      });
    }

    const village = db.prepare(`
      SELECT id FROM villages WHERE id = ?
    `).get(villageId);

    if (!village) {
      return res.status(404).json({
        success: false,
        message: "Village not found. Register the village first.",
      });
    }

    const result = db.prepare(`
      INSERT INTO assets (
        village_id,
        name,
        category,
        latitude,
        longitude,
        description,
        status
      )
      VALUES (?, ?, ?, ?, ?, ?, ?)
    `).run(
      villageId,
      name.trim(),
      category,
      lat,
      lng,
      description ? description.trim() : null,
      assetStatus
    );

    const newAsset = db.prepare(`
      SELECT * FROM assets WHERE id = ?
    `).get(result.lastInsertRowid);

    res.status(201).json({
      success: true,
      message: "Asset created successfully",
      data: newAsset,
    });
  } catch (error) {
    next(error);
  }
};

// ==========================================
// UPDATE ASSET
// PUT /api/assets/:id
// ==========================================

const updateAsset = (req, res, next) => {
  try {
    const id = Number(req.params.id);

    if (!Number.isSafeInteger(id) || id <= 0) {
      return res.status(400).json({
        success: false,
        message: "Invalid asset ID",
      });
    }

    const existingAsset = db.prepare(`
      SELECT * FROM assets WHERE id = ?
    `).get(id);

    if (!existingAsset) {
      return res.status(404).json({
        success: false,
        message: "Asset not found",
      });
    }

    const {
      village_id,
      name,
      category,
      latitude,
      longitude,
      description,
      status,
    } = req.body;

    const villageId = Number(village_id);
    const lat = Number(latitude);
    const lng = Number(longitude);

    if (
      village_id === undefined ||
      village_id === null ||
      village_id === "" ||
      !Number.isSafeInteger(villageId) ||
      villageId <= 0
    ) {
      return res.status(400).json({
        success: false,
        message: "A valid village ID is required",
      });
    }

    if (typeof name !== "string" || !name.trim()) {
      return res.status(400).json({
        success: false,
        message: "Asset name is required",
      });
    }

    if (!allowedCategories.includes(category)) {
      return res.status(400).json({
        success: false,
        message: "Invalid asset category",
      });
    }

    if (
      latitude === undefined ||
      latitude === null ||
      latitude === "" ||
      !Number.isFinite(lat) ||
      lat < -90 ||
      lat > 90
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid latitude",
      });
    }

    if (
      longitude === undefined ||
      longitude === null ||
      longitude === "" ||
      !Number.isFinite(lng) ||
      lng < -180 ||
      lng > 180
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid longitude",
      });
    }

    const assetStatus = status || "unknown";

    if (!allowedStatuses.includes(assetStatus)) {
      return res.status(400).json({
        success: false,
        message: "Invalid asset status",
      });
    }

    if (
      description !== undefined &&
      description !== null &&
      typeof description !== "string"
    ) {
      return res.status(400).json({
        success: false,
        message: "Description must be text",
      });
    }

    const village = db.prepare(`
      SELECT id FROM villages WHERE id = ?
    `).get(villageId);

    if (!village) {
      return res.status(404).json({
        success: false,
        message: "Village not found",
      });
    }

    db.prepare(`
      UPDATE assets
      SET
        village_id = ?,
        name = ?,
        category = ?,
        latitude = ?,
        longitude = ?,
        description = ?,
        status = ?
      WHERE id = ?
    `).run(
      villageId,
      name.trim(),
      category,
      lat,
      lng,
      description ? description.trim() : null,
      assetStatus,
      id
    );

    const updatedAsset = db.prepare(`
      SELECT * FROM assets WHERE id = ?
    `).get(id);

    res.status(200).json({
      success: true,
      message: "Asset updated successfully",
      data: updatedAsset,
    });
  } catch (error) {
    next(error);
  }
};

// ==========================================
// DELETE ASSET
// DELETE /api/assets/:id
// ==========================================

const deleteAsset = (req, res, next) => {
  try {
    const id = Number(req.params.id);

    if (!Number.isSafeInteger(id) || id <= 0) {
      return res.status(400).json({
        success: false,
        message: "Invalid asset ID",
      });
    }

    const existingAsset = db.prepare(`
      SELECT * FROM assets WHERE id = ?
    `).get(id);

    if (!existingAsset) {
      return res.status(404).json({
        success: false,
        message: "Asset not found",
      });
    }

    db.prepare(`
      DELETE FROM assets WHERE id = ?
    `).run(id);

    res.status(200).json({
      success: true,
      message: "Asset deleted successfully",
      data: existingAsset,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getAllAssets,
  getAssetById,
  createAsset,
  updateAsset,
  deleteAsset,
};
