import mongoose from "mongoose";

const doctorSchema = new mongoose.Schema(
  {
    dateOfBirth: {
      type: Date,
      required: [true, "Date of birth is required"],
    },
    specialization: {
      type: String,
      required: [true, "Specialization is required"],
    },
    sex: {
      type: String,
      enum: ["MALE", "FEMALE", "OTHER"],
      required: [true, "Sex is required"],
    },
    qualification: {
      type: [String],
      required: [true, "Qualification is required"],
    },
    experienceInYears: {
      type: Number,
      default: 0,
    },
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: [true, "User ID is required"],
    },
    registrationNumber: {
      type: String,
      required: [true, "Registration number is required"],
    },
    isVerified: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true },
);

const Doctor = mongoose.model("Doctor", doctorSchema);
export default Doctor;
