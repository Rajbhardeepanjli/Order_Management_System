  import { Router } from "express";
import {createOrder,getOrders, getOrderById, updateOrderQuantity,deleteOrder,} from "../controllers/orderController.js";
import { protect, adminOnly } from "../middlewares/userMiddleware.js";
import multer from "multer";

//---------------- multer config-----------------
const storage = multer.memoryStorage(); 
const upload = multer({
  storage,
  limits: { fileSize: 2 * 1024 * 1024 },
  fileFilter: (req, file, cb) => {
    if (file.mimetype === "image/jpeg" || file.mimetype === "image/png") {
      cb(null, true);
    } else {
      cb(new Error("Only .jpg and .png images are allowed"));
    }
  },
});

const router = Router();

// Use multer middleware for file upload
router.post("/", upload.single("productImage"), createOrder); // public

router.get("/", protect, adminOnly, getOrders);
router.get("/:id", protect, adminOnly, getOrderById);
router.put("/:id", protect, adminOnly, updateOrderQuantity);
router.delete("/:id", protect, adminOnly, deleteOrder);

export default router;
