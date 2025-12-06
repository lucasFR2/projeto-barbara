import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Plus, Trash2, Save } from 'lucide-react';
import { useToast } from '@/components/ui/use-toast';

function OrderForm({ onAddOrder }) {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    clientId: '',
    customerName: '',
    customerAddress: '',
    customerPhone: '',
    observations: '',
    totalValue: '',
    deliveryDate: '',
    paymentStatus: 'nao_pago',
    unpaidAmount: '',
    costs: []
  });

  const [currentCost, setCurrentCost] = useState({
    description: '',
    value: ''
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleCostChange = (e) => {
    const { name, value } = e.target;
    setCurrentCost(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const addCost = () => {
    if (!currentCost.description || !currentCost.value) {
      toast({
        title: "Atenção",
        description: "Preencha todos os campos do custo.",
        variant: "destructive"
      });
      return;
    }

    setFormData(prev => ({
      ...prev,
      costs: [...prev.costs, {
        id: Date.now(),
        description: currentCost.description,
        value: parseFloat(currentCost.value)
      }]
    }));

    setCurrentCost({ description: '', value: '' });
    
    toast({
      title: "Custo adicionado!",
      description: "O custo foi incluído no pedido.",
    });
  };

  const removeCost = (id) => {
    setFormData(prev => ({
      ...prev,
      costs: prev.costs.filter(cost => cost.id !== id)
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!formData.customerName || !formData.totalValue) {
      toast({
        title: "Erro ao cadastrar",
        description: "Preencha pelo menos o nome do cliente e o valor total.",
        variant: "destructive"
      });
      return;
    }

    const parsedTotal = parseFloat(formData.totalValue);
    const parsedUnpaid = formData.unpaidAmount ? parseFloat(formData.unpaidAmount) : 0;

    onAddOrder({
      ...formData,
      totalValue: parsedTotal,
      unpaidAmount: parsedUnpaid,
    });

    setFormData({
      clientId: '',
      customerName: '',
      customerAddress: '',
      customerPhone: '',
      observations: '',
      totalValue: '',
      deliveryDate: '',
      paymentStatus: 'nao_pago',
      unpaidAmount: '',
      costs: []
    });
  };

  const totalCosts = formData.costs.reduce((sum, cost) => sum + cost.value, 0);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="max-w-4xl mx-auto"
    >
      <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl p-6 md:p-8">
        <h1 className="text-2xl font-bold text-white mb-6">Novo Pedido</h1>
        
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="bg-slate-900/50 rounded-lg p-6 space-y-4">
            <h2 className="text-lg font-semibold text-white mb-4">Dados do Cliente</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="customerName" className="text-slate-300">Nome do Cliente *</Label>
                <Input
                  id="customerName"
                  name="customerName"
                  value={formData.customerName}
                  onChange={handleInputChange}
                  className="bg-slate-800 border-slate-600 text-white"
                  required
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="customerPhone" className="text-slate-300">Telefone</Label>
                <Input
                  id="customerPhone"
                  name="customerPhone"
                  value={formData.customerPhone}
                  onChange={handleInputChange}
                  className="bg-slate-800 border-slate-600 text-white"
                  placeholder="(00) 00000-0000"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="clientId" className="text-slate-300">ID do Cliente (Shopee)</Label>
                <Input
                  id="clientId"
                  name="clientId"
                  value={formData.clientId}
                  onChange={handleInputChange}
                  className="bg-slate-800 border-slate-600 text-white"
                  placeholder="Opcional"
                />
              </div>
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="customerAddress" className="text-slate-300">Endereço</Label>
              <Input
                id="customerAddress"
                name="customerAddress"
                value={formData.customerAddress}
                onChange={handleInputChange}
                className="bg-slate-800 border-slate-600 text-white"
              />
            </div>
          </div>

          <div className="bg-slate-900/50 rounded-lg p-6 space-y-4">
            <h2 className="text-lg font-semibold text-white mb-4">Informações do Pedido</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="totalValue" className="text-slate-300">Valor Total (R$) *</Label>
                <Input
                  id="totalValue"
                  name="totalValue"
                  type="number"
                  step="0.01"
                  value={formData.totalValue}
                  onChange={handleInputChange}
                  className="bg-slate-800 border-slate-600 text-white"
                  required
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="paymentStatus" className="text-slate-300">Status do Pagamento</Label>
                <select
                  id="paymentStatus"
                  name="paymentStatus"
                  value={formData.paymentStatus}
                  onChange={handleInputChange}
                  className="bg-slate-800 border border-slate-600 text-white rounded-md h-10 px-3 text-sm"
                >
                  <option value="pago">Pago</option>
                  <option value="parcial">Pago Parcialmente</option>
                  <option value="nao_pago">Não Pago</option>
                </select>
              </div>
            </div>

            {formData.paymentStatus !== 'pago' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="unpaidAmount" className="text-slate-300">Valor em Aberto (R$)</Label>
                  <Input
                    id="unpaidAmount"
                    name="unpaidAmount"
                    type="number"
                    step="0.01"
                    value={formData.unpaidAmount}
                    onChange={handleInputChange}
                    className="bg-slate-800 border-slate-600 text-white"
                  />
                </div>
              <div className="space-y-2">
                <Label htmlFor="deliveryDate" className="text-slate-300">Data de Entrega</Label>
                <Input
                  id="deliveryDate"
                  name="deliveryDate"
                  type="date"
                  value={formData.deliveryDate}
                  onChange={handleInputChange}
                  className="bg-slate-800 border-slate-600 text-white"
                />
              </div>
              </div>
            )}
            
            <div className="space-y-2">
              <Label htmlFor="observations" className="text-slate-300">Observações</Label>
              <Textarea
                id="observations"
                name="observations"
                value={formData.observations}
                onChange={handleInputChange}
                className="bg-slate-800 border-slate-600 text-white min-h-[100px]"
                placeholder="Detalhes adicionais do pedido..."
              />
            </div>
          </div>

          <div className="bg-slate-900/50 rounded-lg p-6 space-y-4">
            <h2 className="text-lg font-semibold text-white mb-4">Custos do Pedido</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="md:col-span-2 space-y-2">
                <Label htmlFor="costDescription" className="text-slate-300">Descrição do Custo</Label>
                <Input
                  id="costDescription"
                  name="description"
                  value={currentCost.description}
                  onChange={handleCostChange}
                  className="bg-slate-800 border-slate-600 text-white"
                  placeholder="Ex: Material, Mão de obra..."
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="costValue" className="text-slate-300">Valor (R$)</Label>
                <div className="flex gap-2">
                  <Input
                    id="costValue"
                    name="value"
                    type="number"
                    step="0.01"
                    value={currentCost.value}
                    onChange={handleCostChange}
                    className="bg-slate-800 border-slate-600 text-white"
                  />
                  <Button
                    type="button"
                    onClick={addCost}
                    className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 shrink-0"
                  >
                    <Plus className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </div>

            {formData.costs.length > 0 && (
              <div className="space-y-2 mt-4">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-medium text-slate-400">Custos Adicionados</span>
                  <span className="text-sm font-semibold text-white">Total: R$ {totalCosts.toFixed(2)}</span>
                </div>
                {formData.costs.map((cost) => (
                  <div
                    key={cost.id}
                    className="flex items-center justify-between bg-slate-800 p-3 rounded-lg"
                  >
                    <div>
                      <p className="text-white font-medium">{cost.description}</p>
                      <p className="text-slate-400 text-sm">R$ {cost.value.toFixed(2)}</p>
                    </div>
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      onClick={() => removeCost(cost.id)}
                      className="text-red-400 hover:text-red-300 hover:bg-red-500/10"
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="flex gap-4 pt-4">
            <Button
              type="submit"
              className="flex-1 bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white"
            >
              <Save className="w-4 h-4 mr-2" />
              Cadastrar Pedido
            </Button>
          </div>
        </form>
      </div>
    </motion.div>
  );
}

export default OrderForm;