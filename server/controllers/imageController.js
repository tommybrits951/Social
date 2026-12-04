const User = require("../models/User");
const Image = require("../models/Image");
const sharp = require("sharp");
const path = require("path");
const fsPromises = require("fs/promises");

function readArea(body) {
  const area = {
    left: parseInt(body.x),
    top: parseInt(body.y),
    width: parseInt(body.width),
    height: parseInt(body.height),
  };
  const valid =
    Object.values(area).every(Number.isInteger) &&
    area.left >= 0 &&
    area.top >= 0 &&
    area.width > 0 &&
    area.height > 0;
  return valid ? area : null;
}

async function cropImage(data, area) {
  try {
    const { width, height, orientation } = await sharp(data).metadata();
    const isSideways = orientation >= 5;
    const maxWidth = isSideways ? height : width;
    const maxHeight = isSideways ? width : height;
    if (area.left + area.width > maxWidth || area.top + area.height > maxHeight) {
      return null;
    }
    return await sharp(data).rotate().extract(area).png().toBuffer();
  } catch (err) {
    console.log(err.message);
    return null;
  }
}

async function removeReplacedPhoto(url, userId) {
  if (!url) return;
  const { pathname } = new URL(url, "http://localhost");
  const fileName = path.basename(pathname);
  if (pathname !== `/profile/${fileName}` || !fileName.startsWith(`${userId}-`)) return;
  try {
    await fsPromises.rm(path.join(__dirname, "..", "pics", fileName), { force: true });
    await Image.deleteOne({ path: url, owner: userId, profile: true });
  } catch (err) {
    console.log(err.message);
  }
}

async function saveUpload(buffer, userId, isProfile) {
  const folder = isProfile ? "pics" : "images";
  const route = isProfile ? "profile" : "photos";
  const directory = path.join(__dirname, "..", folder);
  const fileName = `${userId}-${Date.now()}.png`;
  const filePath = path.join(directory, fileName);
  const url = `/${route}/${fileName}`;
  let image;
  try {
    await fsPromises.mkdir(directory, { recursive: true });
    await fsPromises.writeFile(filePath, buffer);
    image = await Image.create({ path: url, profile: isProfile, owner: userId });
    if (isProfile) {
      const previous = await User.findByIdAndUpdate(userId, { profilePhoto: url });
      await removeReplacedPhoto(previous?.profilePhoto, userId);
    }
    return image;
  } catch (err) {
    await fsPromises.rm(filePath, { force: true });
    if (image) {
      await Image.deleteOne({ _id: image._id });
    }
    throw err;
  }
}

async function handleUpload(req, res, isProfile) {
  try {
    const file = req.files?.image;
    const area = readArea(req.body || {});
    if (!file || Array.isArray(file) || !file.mimetype.startsWith("image/") || !area) {
      return res.status(400).json({ message: "An image and crop area are required" });
    }
    const buffer = await cropImage(file.data, area);
    if (!buffer) {
      return res.status(400).json({ message: "The image or crop area is not valid" });
    }
    const image = await saveUpload(buffer, req.user._id, isProfile);
    return res.status(201).json(image);
  } catch (err) {
    console.log(err);
    return res.status(500).json({ message: "Problem uploading image" });
  }
}

async function uploadImage(req, res) {
  return handleUpload(req, res, false);
}

async function uploadProfilePhoto(req, res) {
  return handleUpload(req, res, true);
}

module.exports = {
  uploadImage,
  uploadProfilePhoto,
};
