const Supplier = require('../models/Supplier');

// Get all suppliers
const getAllSuppliers = async () => {
  const suppliers = await Supplier.find();
  return suppliers;
};

// Get supplier by ID
const getSupplierById = async (id) => {
  const supplier = await Supplier.findById(id);

  if (!supplier) {
    throw new Error('Supplier not found');
  }

  return supplier;
};

// Create new supplier
const createSupplier = async (supplierData) => {
  const supplier = await Supplier.create(supplierData);
  return supplier;
};

// Update supplier
const updateSupplier = async (id, supplierData) => {
  const supplier = await Supplier.findByIdAndUpdate(
    id,
    supplierData,
    {
      new: true,
      runValidators: true,
    }
  );

  if (!supplier) {
    throw new Error('Supplier not found');
  }

  return supplier;
};

// Delete supplier
const deleteSupplier = async (id) => {
  const supplier = await Supplier.findByIdAndDelete(id);

  if (!supplier) {
    throw new Error('Supplier not found');
  }

  return supplier;
};

module.exports = {
  getAllSuppliers,
  getSupplierById,
  createSupplier,
  updateSupplier,
  deleteSupplier,
};
