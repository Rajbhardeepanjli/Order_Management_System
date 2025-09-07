// controllers/orderController.js
import Order from "../models/order.js";
import { createOrderSchema } from "../validators/orderValidator.js";
import cloudinary from "../config/cloudinary.js";
import streamifier from "streamifier";

export const createOrder = async (req, res, next) => {
  try {

    if (!req.file) return res.status(400).json({ error: "Product image is required" });

    
    const mappedBody = {
      customerName: req.body.name,
      email: req.body.email,
      contactNumber: req.body.contact,
      shippingAddress: req.body.address,
      productName: req.body.productName,
      quantity: req.body.quantity,
    };

    const { error } = createOrderSchema.validate(mappedBody);
    if (error) return res.status(400).json({ error: error.details[0].message });

    
    const result = await new Promise((resolve, reject) => {
      const uploadStream = cloudinary.uploader.upload_stream(
        { folder: "orders" },
        (error, result) => {
          if (error) reject(error);
          else resolve(result);
        }
      );
      streamifier.createReadStream(req.file.buffer).pipe(uploadStream);
    });

    const newOrder = new Order({
      ...mappedBody,
      productImage: result.secure_url, 
    });

    await newOrder.save();
    res.status(201).json({ message: "Order placed successfully", order: newOrder });

  } catch (err) {
    next(err);
  }
};


//-------------- Get all orders-----------------------
export const getOrders = async (req, res, next) => {
  try {
    const { productName, date } = req.query;
    let filter = {};

    if (productName) filter.productName = { $regex: productName, $options: "i" };
    if (date) filter.createdAt = { $gte: new Date(date) };

    const orders = await Order.find(filter).sort({ createdAt: -1 });
    res.json(orders);
  } catch (err) {
    next(err);
  }
};

// -------------Get single order------------------------
export const getOrderById = async (req, res, next) => {
  try {
    const order = await Order.findById(req.params.id);
    if (!order) return res.status(404).json({ message: "Order not found" });
    res.json(order);
  } catch (err) {
    next(err);
  }
};

// -----------Update order quantity-----------------------
export const updateOrderQuantity = async (req, res, next) => {
  try {
    const { quantity } = req.body;
    const order = await Order.findByIdAndUpdate(
      req.params.id,
      { quantity },
      { new: true }
    );
    if (!order) return res.status(404).json({ message: "Order not found" });
    res.json({ message: "Order updated", order });
  } catch (err) {
    next(err);
  }
};

// -------------------Delete order------------------------
export const deleteOrder = async (req, res, next) => {
  try {
    const order = await Order.findByIdAndDelete(req.params.id);
    if (!order) return res.status(404).json({ message: "Order not found" });
    res.json({ message: "Order deleted successfully" });
  } catch (err) {
    next(err);
  }
};
