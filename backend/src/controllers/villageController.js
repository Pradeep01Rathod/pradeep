
const db = require("../config/database");

// ==========================================
// GET ALL VILLAGES
// GET /api/villages
// ==========================================

const getAllVillages = (req, res, next) => {
  try {
    const villages = db.prepare(`
      SELECT
        v.*,
        COUNT(a.id) AS total_assets
      FROM villages v
      LEFT JOIN assets a ON a.village_id = v.id
      GROUP BY v.id
      ORDER BY v.id DESC
    `).all();

    res.status(200).json({
      success: true,
      count: villages.length,
      data: villages,
    });
  } catch (error) {
    next(error);
  }
};

// ==========================================
// GET VILLAGE BY ID
// GET /api/villages/:id
// ==========================================

const getVillageById = (req, res, next) => {
  try {
    const id = Number(req.params.id);

    if (!Number.isSafeInteger(id) || id <= 0) {
      return res.status(400).json({
        success: false,
        message: "Invalid village ID",
      });
    }

    const village = db.prepare(`
      SELECT
        v.*,
        COUNT(a.id) AS total_assets
      FROM villages v
      LEFT JOIN assets a ON a.village_id = v.id
      WHERE v.id = ?
      GROUP BY v.id
    `).get(id);

    if (!village) {
      return res.status(404).json({
        success: false,
        message: "Village not found",
      });
    }

    res.status(200).json({
      success: true,
      data: village,
    });
  } catch (error) {
    next(error);
  }
};

// ==========================================
// CREATE VILLAGE
// POST /api/villages
// ==========================================

const createVillage = (req, res, next) => {
  try {
    const { name, district, state, pincode } = req.body;

    if (
      typeof name !== "string" ||
      typeof district !== "string" ||
      typeof state !== "string" ||
      !name.trim() ||
      !district.trim() ||
      !state.trim()
    ) {
      return res.status(400).json({
        success: false,
        message: "Village name, district and state are required.",
      });
    }

    if (
      pincode !== undefined &&
      pincode !== null &&
      pincode !== "" &&
      (typeof pincode !== "string" || !/^\d{6}$/.test(pincode))
    ) {
      return res.status(400).json({
        success: false,
        message: "Pincode must contain exactly 6 digits.",
      });
    }

    const result = db.prepare(`
      INSERT INTO villages (name, district, state, pincode)
      VALUES (?, ?, ?, ?)
    `).run(
      name.trim(),
      district.trim(),
      state.trim(),
      pincode || null
    );

    const newVillage = db.prepare(`
      SELECT * FROM villages WHERE id = ?
    `).get(result.lastInsertRowid);

    res.status(201).json({
      success: true,
      message: "Village created successfully",
      data: newVillage,
    });
  } catch (error) {
    next(error);
  }
};

// ==========================================
// UPDATE VILLAGE
// PUT /api/villages/:id
// ==========================================

const updateVillage = (req, res, next) => {
  try {
    const id = Number(req.params.id);
    const { name, district, state, pincode } = req.body;

    if (!Number.isSafeInteger(id) || id <= 0) {
      return res.status(400).json({
        success: false,
        message: "Invalid village ID",
      });
    }

    const existingVillage = db.prepare(`
      SELECT * FROM villages WHERE id = ?
    `).get(id);

    if (!existingVillage) {
      return res.status(404).json({
        success: false,
        message: "Village not found",
      });
    }

    if (
      typeof name !== "string" ||
      typeof district !== "string" ||
      typeof state !== "string" ||
      !name.trim() ||
      !district.trim() ||
      !state.trim()
    ) {
      return res.status(400).json({
        success: false,
        message: "Village name, district and state are required.",
      });
    }

    if (
      pincode !== undefined &&
      pincode !== null &&
      pincode !== "" &&
      (typeof pincode !== "string" || !/^\d{6}$/.test(pincode))
    ) {
      return res.status(400).json({
        success: false,
        message: "Pincode must contain exactly 6 digits.",
      });
    }

    db.prepare(`
      UPDATE villages
      SET
        name = ?,
        district = ?,
        state = ?,
        pincode = ?
      WHERE id = ?
    `).run(
      name.trim(),
      district.trim(),
      state.trim(),
      pincode || null,
      id
    );

    const updatedVillage = db.prepare(`
      SELECT * FROM villages WHERE id = ?
    `).get(id);

    res.status(200).json({
      success: true,
      message: "Village updated successfully",
      data: updatedVillage,
    });
  } catch (error) {
    next(error);
  }
};

// ==========================================
// DELETE VILLAGE
// DELETE /api/villages/:id
// ==========================================

const deleteVillage = (req, res, next) => {
  try {
    const id = Number(req.params.id);

    if (!Number.isSafeInteger(id) || id <= 0) {
      return res.status(400).json({
        success: false,
        message: "Invalid village ID",
      });
    }

    const existingVillage = db.prepare(`
      SELECT * FROM villages WHERE id = ?
    `).get(id);

    if (!existingVillage) {
      return res.status(404).json({
        success: false,
        message: "Village not found",
      });
    }

    db.prepare(`
      DELETE FROM villages WHERE id = ?
    `).run(id);

    res.status(200).json({
      success: true,
      message: "Village deleted successfully",
      data: existingVillage,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getAllVillages,
  getVillageById,
  createVillage,
  updateVillage,
  deleteVillage,
};
