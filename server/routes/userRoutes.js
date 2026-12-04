const controller = require('../controllers/userController')
const router = require("express").Router()
const {logger} = require("../middleware/logger")


router.post("/register",  controller.register)
router.post("/login",  controller.login)
router.get("/refresh", controller.refresh)
router.get("/:id", controller.getUser)

module.exports = router