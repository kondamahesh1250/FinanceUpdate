const router = require("express").Router();
const auth = require("../middleware/authMiddleware");
const role = require("../middleware/roleMiddleware");
const { getSummary } = require("../controllers/dashboardController");

router.get("/", auth, role("viewer", "analyst", "admin"), getSummary);

module.exports = router;