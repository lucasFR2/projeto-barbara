import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Plus, Trash2, Receipt } from 'lucide-react';
import { useToast } from '@/components/ui/use-toast';

function ExpenseManager({ expenses, onAddExpense, onDeleteExpense }) {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    description: '',
    amount: '',
    category: ''
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!formData.description || !formData.amount) {
      toast({
        title: "Atenção",
        description: "Preencha todos os campos obrigatórios.",
        variant: "destructive"
      });
      return;
    }

    onAddExpense({
      description: formData.description,
      amount: parseFloat(formData.amount),
      category: formData.category || 'Geral'
    });

    setFormData({ description: '', amount: '', category: '' });
  };

  const totalExpenses = expenses.reduce((sum, expense) => sum + expense.amount, 0);

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('pt-BR');
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-white mb-2">Gastos Fixos e Avulsos</h1>
        <p className="text-slate-400">Gerencie despesas não relacionadas a pedidos específicos</p>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl p-6"
      >
        <h2 className="text-xl font-semibold text-white mb-4">Adicionar Novo Gasto</h2>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label htmlFor="description" className="text-slate-300">Descrição *</Label>
              <Input
                id="description"
                name="description"
                value={formData.description}
                onChange={handleInputChange}
                className="bg-slate-900 border-slate-600 text-white"
                placeholder="Ex: Aluguel, Energia, etc."
                required
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="amount" className="text-slate-300">Valor (R$) *</Label>
              <Input
                id="amount"
                name="amount"
                type="number"
                step="0.01"
                value={formData.amount}
                onChange={handleInputChange}
                className="bg-slate-900 border-slate-600 text-white"
                required
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="category" className="text-slate-300">Categoria</Label>
              <Input
                id="category"
                name="category"
                value={formData.category}
                onChange={handleInputChange}
                className="bg-slate-900 border-slate-600 text-white"
                placeholder="Ex: Fixo, Avulso"
              />
            </div>
          </div>
          
          <Button
            type="submit"
            className="w-full md:w-auto bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
          >
            <Plus className="w-4 h-4 mr-2" />
            Adicionar Gasto
          </Button>
        </form>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="bg-gradient-to-r from-orange-500/10 to-red-500/10 border border-orange-500/20 rounded-xl p-6"
      >
        <div className="flex items-center justify-between">
          <div>
            <p className="text-slate-300 text-sm mb-1">Total de Gastos Fixos/Avulsos</p>
            <p className="text-3xl font-bold text-white">R$ {totalExpenses.toFixed(2)}</p>
          </div>
          <div className="w-16 h-16 bg-orange-500/20 rounded-full flex items-center justify-center">
            <Receipt className="w-8 h-8 text-orange-400" />
          </div>
        </div>
      </motion.div>

      {expenses.length === 0 ? (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl p-12 text-center"
        >
          <div className="w-20 h-20 bg-slate-700 rounded-full flex items-center justify-center mx-auto mb-4">
            <Receipt className="w-10 h-10 text-slate-500" />
          </div>
          <h3 className="text-xl font-semibold text-white mb-2">Nenhum gasto registrado</h3>
          <p className="text-slate-400">Adicione seus gastos fixos e avulsos acima</p>
        </motion.div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {expenses.map((expense, index) => (
            <motion.div
              key={expense.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.05 }}
              className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl p-4 hover:border-slate-600 transition-all duration-200"
            >
              <div className="flex justify-between items-start mb-3">
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-white mb-1">{expense.description}</h3>
                  <p className="text-xs text-slate-400">
                    {formatDate(expense.createdAt)}
                  </p>
                </div>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => onDeleteExpense(expense.id)}
                  className="text-red-400 hover:text-red-300 hover:bg-red-500/10"
                >
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
              
              <div className="flex items-center justify-between">
                <span className="px-3 py-1 bg-slate-900/50 rounded-full text-xs text-slate-300">
                  {expense.category || 'Geral'}
                </span>
                <span className="text-xl font-bold text-orange-400">
                  R$ {expense.amount.toFixed(2)}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}

export default ExpenseManager;