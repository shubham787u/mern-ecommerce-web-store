import Product from "../models/productModel.js";

// Create Product
export const createProduct = async (req, res, next) => {
  try {
    const { itemName, price } = req.body;
    if (typeof itemName !== "string" || itemName.trim().length <= 4) {
      return res.status(400).json({
        success: false,
        message: "Item must be a character of 5 length",
      });
    }

    if (typeof price !== "number" || !Number.isFinite(price) || price <= 0) {
      return res.status(400).json({
        success: false,
        message: "Price must be a number not 0",
      });
    }

    const product = await Product.create({
      itemName,
      price,
    });

    return res.status(201).json({
      success: true,
      message: "Product Created",
      data: product,
    });
  } catch (error) {
    next(error);
  }
};

// Get All products Route
export const getAllProducts = async (req, res) => {
  const products = await Product.find({});

  res.status(200).json({
    success: true,
    message: "All Product",
    products,
  });
};

// Get Single Product Route
export const getSingleProduct = async (req, res, next) => {
 try {
  const { productId } = req.params;

  const product = await Product.findById(productId);

  if (!product) {
    return res.status(400).json({
      success: false,
      message: "Product Not Found",
    });
  }

  return res.status(200).json({
    success: true,
    message: "Product Found",
    data: product,
  });
 } catch (error) {
  next(error);
 }
};

// Update Only Field - PATCH
export const updateProduct = async (req, res, next) => {
 try {
  const { productId } = req.params;
  const newProductData = req.body;
  const product = await Product.findByIdAndUpdate(productId, newProductData, {
    new: true,
    runValidators: true,
  });

  if (!product) {
    return res.status(400).json({
      success: false,
      message: "Product Not Found",
    });
  }

  res.status(200).json({
    success: true,
    message: "Product Updated",
    data: product,
  });
 } catch (error) {
  next(error);
 }
};

// Delete Product
export const deleteProduct = async (req, res, next) => {
 try {
  const { productId } = req.params;
  const product = await Product.findByIdAndDelete(productId);

  if (!product) {
    return res.status(400).json({
      success: false,
      message: "Product Not Found",
    });
  }

  return res.status(200).json({
    success: true,
    message: "Product Deleted",
    data: product,
  });
 } catch (error) {
  next(error);
 }
};
