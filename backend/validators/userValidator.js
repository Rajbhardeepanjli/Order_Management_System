// validators/userValidator.js
import Joi from "joi";

//-------------------Registration validation---------------
export const registerUserSchema = Joi.object({
  name: Joi.string().min(3).max(30).required(),
  email: Joi.string().email().required(),
  password: Joi.string().min(6).required(),
  contactNumber: Joi.string()
    .pattern(/^\d{10}$/)
    .required()
    .messages({
      "string.pattern.base": "Contact number must be exactly 10 digits",
    }),
  shippingAddress: Joi.string().max(100).required(),
  isAdmin: Joi.boolean().default(false),
});

// ------- Login validation--------------------
export const loginUserSchema = Joi.object({
  email: Joi.string().email().required(),
  password: Joi.string().required(),
});
