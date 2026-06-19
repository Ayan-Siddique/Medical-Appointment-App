import mongoose from "mongoose";

const doctorMedicalSchema = new mongoose.Schema(
  {
    doctorId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Doctor",
      required: [true, "Doctor ID is required"],
      unique: true,
    },
    medicalId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Medical",
      required: [true, "Medical ID is required"],
      unique: true, 
    },
    consultationFee: {
      type: Number,
      required: [true, "Consultation fee is required"],
    },
    status: {
      type: String,
      enum: ["ACTIVE", "INACTIVE"],
      default: "ACTIVE",
    },
  },
  { timestamps: true },
);

const DoctorMedical = mongoose.model("DoctorMedical", doctorMedicalSchema);

export default DoctorMedical;
