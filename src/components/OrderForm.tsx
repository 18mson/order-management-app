import React, { useState, useEffect } from 'react';
import type { Order, OrderItem } from '../types/Orders';
import { generateId } from '../utils/storage';
import OrderItemComponent from './OrderItem';
import ItemForm from './ItemForm';
import { Plus, Save, X, Calendar, ShoppingBag } from 'lucide-react';

interface OrderFormProps {
  order?: Order;
  onSave: (order: Order) => void;
  onCancel: () => void;
}

const OrderForm: React.FC<OrderFormProps> = ({ order, onSave, onCancel }) => {
  const [orderDate, setOrderDate] = useState('');
  const [items, setItems] = useState<OrderItem[]>([]);
  const [showItemForm, setShowItemForm] = useState(false);
  const [editingItem, setEditingItem] = useState<OrderItem | undefined>();

  useEffect(() => {
    if (order) {
      setOrderDate(order.date);
      setItems(order.items);
    } else {
      const today = new Date().toISOString().split('T')[0];
      setOrderDate(today);
      setItems([]);
    }
  }, [order]);

  const handleSaveItem = (item: OrderItem) => {
    try {
      if (editingItem) {
        setItems(items.map(i => i.id === item.id ? item : i));
      } else {
        setItems([...items, item]);
      }
      setShowItemForm(false);
      setEditingItem(undefined);
    } catch (error) {
      console.error('Error saving item:', error);
      alert('Error saving item. Please try again.');
    }
  };

  const handleEditItem = (item: OrderItem) => {
    setEditingItem(item);
    setShowItemForm(true);
  };

  const handleDeleteItem = (itemId: string) => {
    setItems(items.filter(item => item.id !== itemId));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!orderDate || items.length === 0) {
      return;
    }

    const totalAmount = items.reduce((sum, item) => sum + item.totalPrice, 0);
    
    const newOrder: Order = {
      id: order?.id || generateId(),
      date: orderDate,
      items: items,
      totalAmount: totalAmount
    };

    onSave(newOrder);
  };

  const totalAmount = items.reduce((sum, item) => sum + item.totalPrice, 0);

  return (
    <>
      <div className="mx-auto bg-white rounded-xl shadow-lg p-6">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-blue-100 rounded-lg">
              <ShoppingBag className="text-blue-600" size={24} />
            </div>
            <h2 className="text-2xl font-bold text-gray-900">
              {order ? 'Edit Order' : 'Create New Order'}
            </h2>
          </div>
        </div>

        {showItemForm && (
          <div className="fixed inset-0 flex items-center justify-center bg-black/30 backdrop-blur-xs">
            <ItemForm
              item={editingItem}
              onSave={handleSaveItem}
              onCancel={() => {
                setShowItemForm(false);
                setEditingItem(undefined);
              }}
            />
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="md:col-span-1">
              <label className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-2">
                <Calendar size={16} />
                Order Date *
              </label>
              <input
                type="date"
                value={orderDate}
                onChange={(e) => setOrderDate(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
                required
              />
            </div>
            
            <div className="md:col-span-2">
              <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-4 rounded-lg border border-blue-100">
                <div className="flex justify-between items-center">
                  <span className="text-sm font-medium text-gray-600">Order Total:</span>
                  <span className="text-2xl font-bold text-blue-600">Rp {totalAmount.toLocaleString('id-ID')}</span>
                </div>
                <div className="text-xs text-gray-500 mt-1">
                  {items.length} item{items.length !== 1 ? 's' : ''}
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-gray-900">Order Items</h3>
              {!showItemForm && (
                <button
                  type="button"
                  onClick={() => setShowItemForm(true)}
                  className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
                >
                  <Plus size={16} />
                  Add Item
                </button>
              )}
            </div>

            {items.length === 0 ? (
              <div className="text-center py-12 bg-gray-50 rounded-lg border-2 border-dashed border-gray-200">
                <ShoppingBag className="mx-auto text-gray-400 mb-3" size={48} />
                <p className="text-gray-500">No items added yet</p>
                <p className="text-sm text-gray-400">Add at least one item to create the order</p>
              </div>
            ) : (
              <div className="space-y-3">
                {items.map((item) => (
                  <OrderItemComponent
                    key={item.id}
                    item={item}
                    onEdit={handleEditItem}
                    onDelete={handleDeleteItem}
                    isEditing={editingItem?.id === item.id}
                  />
                ))}
              </div>
            )}
          </div>

          <div className="flex gap-4 pt-6 border-t border-gray-200">
            <button
              type="submit"
              disabled={items.length === 0}
              className="flex items-center gap-2 px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors font-medium"
            >
              <Save size={18} />
              {order ? 'Update Order' : 'Create Order'}
            </button>
            <button
              type="button"
              onClick={onCancel}
              className="flex items-center gap-2 px-6 py-3 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors font-medium"
            >
              <X size={18} />
              Cancel
            </button>
          </div>
        </form>
      </div>


    </>
  );
};

export default OrderForm;