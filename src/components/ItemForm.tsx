import React, { useState, useEffect } from 'react';
import { z, ZodError } from 'zod';
import type { OrderItem } from '../types/Orders';
import { generateId } from '../utils/storage';
import { X, Check } from 'lucide-react';

const itemSchema = z.object({
  name: z.string().min(1, "Please enter an item name"),
  quantity: z.number().min(1, "Quantity must be greater than 0"),
  unitPrice: z.number().min(0.01, "Unit price must be greater than 0")
});

interface ItemFormProps {
  item?: OrderItem;
  onSave: (item: OrderItem) => void;
  onCancel: () => void;
}

const ItemForm: React.FC<ItemFormProps> = ({ item, onSave, onCancel }) => {
  const [formData, setFormData] = useState({
    name: '',
    quantity: 1,
    unitPrice: 0
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validateField = <K extends keyof OrderItem>(field: K, value: OrderItem[K]) => {
    try {
      itemSchema.pick({ [field]: true }).parse({ [field]: value });
      return '';
    } catch (err) {
      if (err instanceof ZodError) {
        return err.issues?.[0]?.message || 'Invalid';
      }
      return 'Invalid';
    }
  };

  useEffect(() => {
    if (item) {
      setFormData({
        name: item.name,
        quantity: item.quantity,
        unitPrice: item.unitPrice
      });
    }
  }, [item]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const validationResult = itemSchema.safeParse(formData);

    if (!validationResult.success) {
      const newErrors: Record<string, string> = {};
      validationResult.error.issues.forEach((error) => {
        if (error.path[0]) {
          newErrors[error.path[0].toString()] = error.message;
        }
      });
      setErrors(newErrors);
      return;
    }

    const newItem: OrderItem = {
      id: item?.id || generateId(),
      name: formData.name.trim(),
      quantity: Number(formData.quantity),
      unitPrice: Number(formData.unitPrice),
      totalPrice: Number(formData.quantity) * Number(formData.unitPrice)
    };

    onSave(newItem);

    if (!item) {
      setFormData({
        name: '',
        quantity: 1,
        unitPrice: 0
      });
    }
  };

  const totalPrice = formData.quantity * formData.unitPrice;

  return (
    <div className="bg-white backdrop-blur-xs border-2 border-blue-200 rounded-lg p-6 shadow-sm">
      <form onSubmit={handleSubmit} className="space-y-4" noValidate>
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-lg font-semibold text-gray-900">
            {item ? 'Edit Item' : 'Add New Item'}
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Item Name *
            </label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => {
                const value = e.target.value;
                setFormData({ ...formData, name: value });
                setErrors({ ...errors, name: validateField('name', value) });
              }}
              className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors ${errors.name ? "border-red-500" : "border-gray-300"}`}
              placeholder="Enter item name"
              required
            />
            {errors.name && <p className="text-red-500 text-sm">{errors.name}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Quantity *
            </label>
            <input
              type="number"
              min="1"
              value={formData.quantity}
              onChange={(e) => {
                const value = Math.max(1, parseInt(e.target.value) || 1);
                setFormData({ ...formData, quantity: value });
                setErrors({ ...errors, quantity: validateField('quantity', value) });
              }}
              className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors ${errors.quantity ? "border-red-500" : "border-gray-300"}`}
              required
            />
            {errors.quantity && <p className="text-red-500 text-sm">{errors.quantity}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Unit Price *
            </label>
            <input
              type="number"
              min="0.01"
              step="0.01"
              value={formData.unitPrice}
              onChange={(e) => {
                const value = Math.max(0, parseFloat(e.target.value) || 0);
                setFormData({ ...formData, unitPrice: value });
                setErrors({ ...errors, unitPrice: validateField('unitPrice', value) });
              }}
              className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors ${errors.unitPrice ? "border-red-500" : "border-gray-300"}`}
              placeholder="Enter price"
              required
            />
            {errors.unitPrice && <p className="text-red-500 text-sm">{errors.unitPrice}</p>}
          </div>
        </div>

        <div className="bg-gray-50 p-3 rounded-lg">
          <div className="flex justify-between items-center text-sm">
            <span className="text-gray-600">Total Price:</span>
            <span className="text-lg font-semibold text-blue-600">
              Rp {totalPrice.toLocaleString('id-ID')}
            </span>
          </div>
        </div>

        <div className="flex gap-3 pt-2">
          <button
            type="submit"
            className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
          >
            <Check size={16} />
            {item ? 'Update Item' : 'Add Item'}
          </button>
          <button
            type="button"
            onClick={onCancel}
            className="flex items-center gap-2 px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors font-medium"
          >
            <X size={16} />
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
};

export default ItemForm;