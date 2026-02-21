const mongoose = require('mongoose');

const EventSchema = new mongoose.Schema( {
    name:{
        type:String,
        required:true,
    },
    descripation:{
        type: String,
        required:true,
    },
    link:{
        type: String,
        required: true,
    }
},{minimize:false});
module.exports = mongoose.models.EventSchema || mongoose.model('EventSchema', EventSchema);