const router = require("express").Router();
const fileUpload = require("express-fileupload");
const controller = require("../controllers/imageController");
const { requireAuth } = require("../middleware/auth");

const imageUpload = fileUpload({
  limits: { fileSize: 10 * 1024 * 1024, files: 1, fields: 10, fieldSize: 1024 },
  abortOnLimit: true,
  responseOnLimit: JSON.stringify({ message: "Image must be 10 MB or smaller" }),
});

router.post("/", requireAuth, imageUpload, controller.uploadImage);
router.post("/profile", requireAuth, imageUpload, controller.uploadProfilePhoto);

module.exports = router;
