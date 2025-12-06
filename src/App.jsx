import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import Dashboard from '@/components/Dashboard';
import OrderList from '@/components/OrderList';
import OrderForm from '@/components/OrderForm';
import ExpenseManager from '@/components/ExpenseManager';
import { Toaster } from '@/components/ui/toaster';
import { useToast } from '@/components/ui/use-toast';
import { LayoutDashboard, ListOrdered, Plus, DollarSign } from 'lucide-react';

function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [orders, setOrders] = useState([]);
  const [fixedExpenses, setFixedExpenses] = useState([]);
  const { toast } = useToast();

  useEffect(() => {
    const savedOrders = localStorage.getItem('orders');
    const savedExpenses = localStorage.getItem('fixedExpenses');
    
    if (savedOrders) {
      try {
        setOrders(JSON.parse(savedOrders));
      } catch (error) {
        console.error('Erro ao carregar pedidos:', error);
      }
    }
    
    if (savedExpenses) {
      try {
        setFixedExpenses(JSON.parse(savedExpenses));
      } catch (error) {
        console.error('Erro ao carregar gastos:', error);
      }
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('orders', JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    localStorage.setItem('fixedExpenses', JSON.stringify(fixedExpenses));
  }, [fixedExpenses]);

  const addOrder = (order) => {
    const newOrder = {
      ...order,
      id: Date.now(),
      createdAt: new Date().toISOString()
    };
    setOrders([...orders, newOrder]);
    toast({
      title: "Pedido cadastrado com sucesso!",
      description: `Pedido de ${order.customerName} foi adicionado.`,
    });
  };

  const updateOrder = (id, updatedOrder) => {
    setOrders(orders.map(order => order.id === id ? { ...updatedOrder, id } : order));
    toast({
      title: "Pedido atualizado!",
      description: "As alterações foram salvas com sucesso.",
    });
  };

  const deleteOrder = (id) => {
    setOrders(orders.filter(order => order.id !== id));
    toast({
      title: "Pedido excluído",
      description: "O pedido foi removido do sistema.",
      variant: "destructive"
    });
  };

  const addFixedExpense = (expense) => {
    const newExpense = {
      ...expense,
      id: Date.now(),
      createdAt: new Date().toISOString()
    };
    setFixedExpenses([...fixedExpenses, newExpense]);
    toast({
      title: "Gasto registrado!",
      description: `Gasto de R$ ${expense.amount.toFixed(2)} foi adicionado.`,
    });
  };

  const deleteFixedExpense = (id) => {
    setFixedExpenses(fixedExpenses.filter(expense => expense.id !== id));
    toast({
      title: "Gasto excluído",
      description: "O gasto foi removido do sistema.",
      variant: "destructive"
    });
  };

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'orders', label: 'Pedidos', icon: ListOrdered },
    { id: 'new-order', label: 'Novo Pedido', icon: Plus },
    { id: 'expenses', label: 'Gastos Fixos', icon: DollarSign }
  ];

  return (
    <>
      <Helmet>
        <title>Sistema de Gerenciamento de Pedidos</title>
        <meta name="description" content="Dashboard completo para gerenciamento de pedidos, custos e análise financeira com interface moderna e intuitiva." />
      </Helmet>
      
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
        <nav className="bg-slate-950 border-b border-slate-700 sticky top-0 z-50 backdrop-blur-lg bg-opacity-90">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center h-16">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                  <LayoutDashboard className="w-6 h-6 text-white" />
                </div>
                <span className="text-xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                  Gestão de Pedidos
                </span>
              </div>
              <div className="flex gap-2">
                {navItems.map((item) => {
                  const Icon = item.icon;
                  return (
                    <button
                      key={item.id}
                      onClick={() => setActiveTab(item.id)}
                      className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all duration-200 ${
                        activeTab === item.id
                          ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg'
                          : 'text-slate-400 hover:text-white hover:bg-slate-800'
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                      <span className="hidden sm:inline">{item.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </nav>

        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {activeTab === 'dashboard' && (
            <Dashboard orders={orders} fixedExpenses={fixedExpenses} />
          )}
          {activeTab === 'orders' && (
            <OrderList 
              orders={orders} 
              onUpdateOrder={updateOrder}
              onDeleteOrder={deleteOrder}
            />
          )}
          {activeTab === 'new-order' && (
            <OrderForm onAddOrder={addOrder} />
          )}
          {activeTab === 'expenses' && (
            <ExpenseManager 
              expenses={fixedExpenses}
              onAddExpense={addFixedExpense}
              onDeleteExpense={deleteFixedExpense}
            />
          )}
        </main>

        <Toaster />
      </div>
    </>
  );
}

export default App;