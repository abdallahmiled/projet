const mongoose = require("mongoose");

const restaurantSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
      maxlength: 120,
    },
    description: {
      type: String,
      trim: true,
      maxlength: 1000,
      default: "",
    },
    speciality: {
      type: String,
      required: true,
      trim: true,
      maxlength: 50,
    },
    address: {
      type: String,
      required: true,
      trim: true,
      maxlength: 200,
    },
    city: {
      type: String,
      default: "Gabes",
      trim: true,
    },
    phone: {
      type: String,
      trim: true,
      default: "",
    },
    images: {
      type: [String],
      default: [],
    },
    // الحقل الجديد لربط المطعم بالمالك
    owner: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    location: {
      lat: {
        type: Number,
        required: true,
      },
      lng: {
        type: Number,
        required: true,
      },
    },
    averageRating: {
      type: Number,
      default: 0,
      min: 0,
      max: 5,
    },
    reviewsCount: {
      type: Number,
      default: 0,
      min: 0,
    },
    menu: {
      type: [
        {
          name: String,
          price: Number,
        },
      ],
      default: [],
    },
  },
  { timestamps: true }
);

module.exports =
  mongoose.models.Restaurant || mongoose.model("Restaurant", restaurantSchema);