const mongoose = require("mongoose");
const { Schema } = mongoose;

const imageSchema = new Schema({
  path: {
    type: String,
    required: true,
  },
  profile: {
    type: Boolean,
    default: false,
  },

  uploaded: {
    type: Date,
    default: Date.now,
  },
  owner: {
    type: Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
});

module.exports = mongoose.model("Image", imageSchema);
