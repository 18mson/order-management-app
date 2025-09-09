import React from 'react';
import type { OrderItem as OrderItemType } from '../types/Orders';
import { Trash2, Edit3 } from 'lucide-react';

interface OrderItemProps {
  item: OrderItemType;
  onEdit: (item: OrderItemType) => void;
  onDelete: (itemId: string) => void;
  isEditing?: boolean;
}

const OrderItem: React.FC<OrderItemProps> = ({ item, onEdit, onDelete, isEditing = false }) => {
  return (
    <div className={`flex items-center justify-between p-3 rounded-lg border transition-all ${
      isEditing ? 'bg-blue-50 border-blue-200' : 'bg-gray-50 border-gray-200 hover:bg-gray-100'
    }`}>
      <div className="flex-1">
        <div className="flex items-center gap-4">
          <div className="min-w-0 flex-1">
            <h4 className="font-medium text-gray-900 truncate">{item.name}</h4>
          </div>
          <div className="flex items-center gap-6 text-sm text-gray-600">
            <span>Qty: <span className="font-medium text-gray-900">{item.quantity}</span></span>
            <span>Unit: <span className="font-medium text-gray-900">Rp {item.unitPrice.toLocaleString('id-ID')}</span></span>
            <span>Total: <span className="font-semibold text-blue-600">Rp {item.totalPrice.toLocaleString('id-ID')}</span></span>
          </div>
        </div>
      </div>
      <div className="flex items-center gap-2 ml-4">
        <button
          onClick={() => onEdit(item)}
          className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-100 rounded-lg transition-colors"
          title="Edit item"
        >
          <Edit3 size={16} />
        </button>
        <button
          onClick={() => onDelete(item.id)}
          className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-100 rounded-lg transition-colors"
          title="Delete item"
        >
          <Trash2 size={16} />
        </button>
      </div>
    </div>
  );
};

export default OrderItem;