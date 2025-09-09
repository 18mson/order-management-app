import { useState, useEffect } from 'react';
import type { Order } from './types/Orders';
import { loadOrders, saveOrders } from './utils/storage';
import OrderList from './components/OrderList';
import OrderForm from './components/OrderForm';
import { Plus, ShoppingCart, Database } from 'lucide-react';

function App() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [editingOrder, setEditingOrder] = useState<Order | undefined>();
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [orderToDelete, setOrderToDelete] = useState<string | null>(null);

  useEffect(() => {
    const loadedOrders = loadOrders();
    setOrders(loadedOrders);
  }, []);

  const handleSaveOrder = (order: Order) => {
    let updatedOrders: Order[];
    
    if (editingOrder) {
      updatedOrders = orders.map(o => o.id === order.id ? order : o);
    } else {
      updatedOrders = [...orders, order];
    }
    
    setOrders(updatedOrders);
    saveOrders(updatedOrders);
    setShowForm(false);
    setEditingOrder(undefined);
  };

  const handleEditOrder = (order: Order) => {
    setEditingOrder(order);
    setShowForm(true);
  };


  const handleDeleteOrder = (orderId: string) => {
    setOrderToDelete(orderId);
    setShowDeleteModal(true);
  };

  const confirmDeleteOrder = () => {
    if (orderToDelete) {
      const updatedOrders = orders.filter(order => order.id !== orderToDelete);
      setOrders(updatedOrders);
      saveOrders(updatedOrders);
    }
    setShowDeleteModal(false);
    setOrderToDelete(null);
  };

  const cancelDeleteOrder = () => {
    setShowDeleteModal(false);
    setOrderToDelete(null);
  };

  const handleCancel = () => {
    setShowForm(false);
    setEditingOrder(undefined);
  };

  const totalRevenue = orders.reduce((sum, order) => sum + order.totalAmount, 0);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
      {showDeleteModal && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/30 backdrop-blur-xs">
          <div className="bg-white rounded-lg shadow-lg p-6 max-w-sm w-full">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Delete Confirmation</h3>
            <p className="text-sm text-gray-600 mb-6">Are you sure you want to delete this order?</p>
            <div className="flex justify-end gap-3">
              <button
                onClick={cancelDeleteOrder}
                className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors font-medium"
              >
                Cancel
              </button>
              <button
                onClick={confirmDeleteOrder}
                className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors font-medium"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
      <div className="container mx-auto px-4 py-8 max-w-7xl">
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="p-3 bg-blue-600 rounded-xl shadow-lg">
              <ShoppingCart className="text-white" size={32} />
            </div>
            <h1 className="text-4xl font-bold text-gray-900">Order Management</h1>
          </div>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Manage the orders with complete CRUD operations.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-blue-100 rounded-lg">
                <ShoppingCart className="text-blue-600" size={20} />
              </div>
              <div>
                <p className="text-sm font-medium text-gray-600">Total Orders</p>
                <p className="text-2xl font-bold text-gray-900">{orders.length}</p>
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-green-100 rounded-lg">
                <Database className="text-green-600" size={20} />
              </div>
              <div>
                <p className="text-sm font-medium text-gray-600">Total Revenue</p>
                <p className="text-2xl font-bold text-gray-900">Rp {totalRevenue.toLocaleString('id-ID')}</p>
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-purple-100 rounded-lg">
                <Plus className="text-purple-600" size={20} />
              </div>
              <div>
                <p className="text-sm font-medium text-gray-600">Total Items</p>
                <p className="text-2xl font-bold text-gray-900">
                  {orders.reduce((sum, order) => sum + order.items.length, 0)}
                </p>
              </div>
            </div>
          </div>
        </div>
        {showForm ? (
          <OrderForm
            order={editingOrder}
            onSave={handleSaveOrder}
            onCancel={handleCancel}
          />
        ) : (
          <div className="mb-6">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold text-gray-900">
                {orders.length === 0 ? 'Get Started' : 'Your Orders'}
              </h2>
              <button
                onClick={() => setShowForm(true)}
                className="flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium shadow-sm"
              >
                <Plus size={20} />
                Create New Order
              </button>
            </div>
          </div>
        )}
        <div className="mt-6">
          <OrderList
            orders={orders}
            onEdit={handleEditOrder}
            onDelete={handleDeleteOrder}
          />
        </div>
      </div>

    </div>
  );
}

export default App;