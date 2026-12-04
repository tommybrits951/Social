const User = require("../models/User")
const Image = require("../models/Image")
const sharp = require("sharp")
const path = require("path")
const fs = require('fs')
const fsPromises = require("fs/promises")


async function createOutput(img, email) {
    const outputPath = path.join(__dirname, "..", "images", "output", `${email}.png`)
    await fsPromises.appendFile(outputPath, img.data)
    return outputPath
}

async function extractImage(x, y, width, height, img, user) {
    const outputPath = await createOutput(img, user.email)
    return await sharp(outputPath).extract({
        left: parseInt(x),
        top: parseInt(y),
        width: parseInt(width),
        height: parseInt(height)
    }).toBuffer()
}

async function uploadImage(req, res) {
    try {
        const {x, y, width, height, user} = req.body;
        const imgFile = req.files[0]
        console.log(imgFile)

    } catch (err) {
        return res.status(500).json({message: "Problem uploading image"})
    }
}


module.exports = {
    uploadImage
}