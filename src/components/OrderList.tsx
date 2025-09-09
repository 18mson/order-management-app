import React from 'react';
import type { Order } from '../types/Orders';
import { Edit3, Trash2, Calendar, Package } from 'lucide-react';

interface OrderListProps {
  orders: Order[];
  onEdit: (order: Order) => void;
  onDelete: (orderId: string) => void;
}

const OrderList: React.FC<OrderListProps> = ({ orders, onEdit, onDelete }) => {
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      weekday: 'short',
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  if (orders.length === 0) {
    return (
      <div className="text-center py-16 bg-white rounded-xl shadow-sm border border-gray-100">
        <Package className="mx-auto text-gray-400 mb-4" size={64} />
        <h3 className="text-xl font-semibold text-gray-900 mb-2">No Orders Yet</h3>
        <p className="text-gray-500 max-w-sm mx-auto">
          Get started by creating your first order. Click the "Create New Order" button above.
        </p>
      </div>
    );
  }

  return (
    <div className="grid gap-6">
      {orders.map((order) => (
        <div
          key={order.id}
          className="bg-white rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow p-6"
        >
          <div className="flex items-start justify-between mb-4">
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-2">
                <div className="p-2 bg-blue-100 rounded-lg">
                  <Package className="text-blue-600" size={20} />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">
                    Order #{order.id.slice(-8).toUpperCase()}
                  </h3>
                  <div className="flex items-center gap-2 text-sm text-gray-500">
                    <Calendar size={14} />
                    {formatDate(order.date)}
                  </div>
                </div>
              </div>
            </div>
            
            <div className="flex items-center gap-2">
              <button
                onClick={() => onEdit(order)}
                className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-100 rounded-lg transition-colors"
                title="Edit order"
              >
                <Edit3 size={18} />
              </button>
              <button
                onClick={() => onDelete(order.id)}
                className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-100 rounded-lg transition-colors"
                title="Delete order"
              >
                <Trash2 size={18} />
              </button>
            </div>
          </div>

          <div className="space-y-2 mb-4">
            {order.items.map((item, index) => (
              <div
                key={item.id}
                className="flex items-center justify-between py-2 px-3 bg-gray-50 rounded-lg text-sm"
              >
                <div className="flex items-center gap-3">
                  <span className="w-6 h-6 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center text-xs font-medium">
                    {index + 1}
                  </span>
                  <span className="font-medium text-gray-900">{item.name}</span>
                </div>
                <div className="flex items-center gap-4 text-gray-600">
                  <span>Qty: {item.quantity}</span>
                  <span>@ Rp {item.unitPrice.toLocaleString('id-ID')}</span>
                  <span className="font-medium text-blue-600">Rp {item.totalPrice.toLocaleString('id-ID')}</span>
                </div>
              </div>
            ))}
          </div>

          <div className="flex items-center justify-between pt-4 border-t border-gray-100">
            <div className="flex items-center gap-2 text-sm text-gray-600">
              <Package size={14} />
              {order.items.length} item{order.items.length !== 1 ? 's' : ''}
            </div>
            <div className="flex items-center gap-2 text-lg font-semibold text-blue-600">
              Rp {order.totalAmount.toLocaleString('id-ID')}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default OrderList;