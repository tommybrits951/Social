const router = require('express').Router()
const controller = require('../controllers/imageController')


router.post("/", controller.uploadImage)

module.exports = router