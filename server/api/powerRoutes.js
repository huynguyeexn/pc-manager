const express = require("express");
const router = express.Router();
const powerController = require("../controllers/powerController");

router.get("/:id/status", powerController.getPCStatus);
router.post("/:id/test-ntfy", powerController.testNtfy);
router.post("/:id/wake", powerController.wakePC);
router.post("/:id/shutdown", powerController.shutdownPC);

module.exports = router;
