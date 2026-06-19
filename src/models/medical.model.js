import mongoose from "mongoose";

// address schema

const addressSchema = new mongoose.Schema({
  _id: false,
  line1: {
    type: String,
    required: [true, "Address line 1 is required"],
  },
  street: {
    type: String,
  },
  landmark: {
    type: String,
    required: [true, "Landmark is required"],
  },
  city: {
    type: String,
    required: [true, "City is required"],
  },
  state: {
    type: String,
    required: [true, "State is required"],
  },
  zipCode: {
    type: String,
    required: [true, "ZIP code is required"],
  },
  country: {
    type: String,
    default: "India",
  },
});

// Medical schema

const medicalSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Name is required"],
      trim: true,
    },
    address: {
      type: addressSchema,
      required: [true, "Address is required"],
    },
    ownerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: [true, "User ID is required"],
    },
    businessLicenseNumber: {
      type: String,
      required: [true, "Business license number is required"],
      unique: [true, "Business license number already exists"],
    },
    businessPhoneNumber: {
      type: String,
      required: [true, "Business phone number is required"],
    },
    businessEmail: {
      type: String,
      required: [true, "Business email is required"],
      lowercase: true,
      unique: [true, "Business email already exists"],
    },
    isVerified: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true },
);

const Medical = mongoose.model("Medical", medicalSchema);
export default Medical;
