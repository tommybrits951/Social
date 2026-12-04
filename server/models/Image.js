const mongoose = require('mongoose')
const {Schema} = mongoose

const imageSchema = new Schema({
    path: {
        type: String,
        required: true
    },
    profile: {
        type: Boolean,
        defualt: false
    },
    
    uploaded: {
        type: Date,
        default: Date.now()
    },
    owner: {
        type: Schema.Types.ObjectId,
        ref: "User"
    }
})

module.exports = mongoose.model("Image", imageSchema)