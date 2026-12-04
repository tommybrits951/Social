const controller = require("../controllers/userController");
const router = require("express").Router();
const fileUpload = require("express-fileupload");
const { requireAuth } = require("../middleware/auth");

const formFields = fileUpload({ limits: { files: 0, fields: 20, fieldSize: 10 * 1024 } });

router.post("/register", formFields, controller.register);
router.post("/login", formFields, controller.login);
router.get("/refresh", controller.refresh);
router.get("/:id", requireAuth, controller.getUser);

module.exports = router;
