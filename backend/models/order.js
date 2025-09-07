import mongoose from "mongoose";

const orderSchema = new mongoose.Schema({
  customerName: { type: String, required: true, minlength: 3, maxlength: 30, trim: true },
  email: { type: String, required: true, lowercase: true, trim: true },
  contactNumber: { type: String, required: true, match: /^\d{10}$/, trim: true },
  shippingAddress: { type: String, required: true, maxlength: 100, trim: true },

  productName: { type: String, required: true, minlength: 3, maxlength: 50, trim: true },
  quantity: { type: Number, required: true, min: 1, max: 100 },

  productImage: { type: String, required: true },

  status: {
    type: String,
    enum: ["pending", "processing", "shipped", "delivered", "cancelled"],
    default: "pending"
  }
}, { timestamps: true });

orderSchema.index({ productName: "text" });
orderSchema.index({ createdAt: 1 });

export default mongoose.model("Order", orderSchema);
