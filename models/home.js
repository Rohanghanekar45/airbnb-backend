const mongoose = require('mongoose');

const homeSchema = mongoose.Schema({
  houseName: {
    type: String,
    required: true
  },
  pricePerNight: {
    type: Number,
    reqired: true
  },
  location: {
    type: String,
    reqired: true
  },
  photo:String,
})

// homeSchema.pre('findOneAndDelete', async function() {
//   console.log('came to prehook while deleting a home');
//   const homeId = this.getQuery()._id;
//   await Favourite.deleteMany({houseId:homeId});
// });

module.exports = mongoose.model('Home',homeSchema )