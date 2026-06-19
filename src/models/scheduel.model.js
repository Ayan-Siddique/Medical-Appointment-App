import mongoose from "mongoose";

const scheduleSchema = new mongoose.Schema(
  {
    doctorMedicalId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "DoctorMedical",
      required: [true, "DoctorMedical ID is required"],
    },
    days: [{
      type: String,
      enum: [
        "MONDAY",
        "TUESDAY",
        "WEDNESDAY",
        "THURSDAY",
        "FRIDAY",
        "SATURDAY",
        "SUNDAY",
      ],
      required: [true, "Days are required"],
    }],
    startTime: {
      type: String,
      required: [true, "Start time is required"],
    },
    endTime: {
      type: String,
      required: [true, "End time is required"],
    },
  },
  { timestamps: true },
);

const Schedule = mongoose.model("Schedule", scheduleSchema);
export default Schedule;
