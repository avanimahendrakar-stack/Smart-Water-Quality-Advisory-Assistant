import mongoose from "mongoose";

const PlantSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    botanical_name: { type: String, required: true, trim: true },
    common_names: [{ type: String }],
    system: [{ type: String, required: true }],
    uses: [{ type: String, index: true }],
    region: { type: String, trim: true, index: true },
    description: { type: String, required: true },
    habitat: { type: String, default: "" },
    cultivation: { type: String, default: "" },
    images: [{ type: String }],
    videos: [{ type: String }],
    model_url: { type: String, default: "" },
    audio_guide: { type: String, default: "" }
  },
  { timestamps: true }
);

PlantSchema.index({ name: "text", botanical_name: "text", description: "text", uses: "text" });

export const Plant = mongoose.models.Plant || mongoose.model("Plant", PlantSchema);
