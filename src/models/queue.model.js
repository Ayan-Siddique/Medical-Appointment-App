import mongoose from "mongoose";

const queueSchema = new mongoose.Schema(
  {
    doctorMedicalId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "DoctorMedical",
    },
    appointmentDate: {
      type: Date,
      required: [true, "Appointment date is required"],
    },
    currentToken: {
      type: Number,
      default: 0,
      min: 0,
    },
    lastUpdatedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: [true, "Last updated by is required"],
    },
  },
  { timestamps: true },
);

const Queue = mongoose.model("Queue", queueSchema);
export default Queue;
