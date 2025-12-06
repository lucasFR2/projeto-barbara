import React, { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Plus, Trash2, Save, CheckCircle2 } from 'lucide-react';
import { useToast } from '@/components/ui/use-toast';

function OrderEditDialog({ order, onClose, onSave }) {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    paymentStatus: order.paymentStatus || 'pago',
    unpaidAmount: order.unpaidAmount || '',
    ...order,
  });
  const [currentCost, setCurrentCost] = useState({ description: '', value: '' });
  const isLocked = (order?.status === 'concluido');

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleCostChange = (e) => {
    const { name, value } = e.target;
    setCurrentCost(prev => ({ ...prev, [name]: value }));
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
      costs: [...(prev.costs || []), {
        id: Date.now(),
        description: currentCost.description,
        value: parseFloat(currentCost.value)
      }]
    }));

    setCurrentCost({ description: '', value: '' });
  };

  const removeCost = (id) => {
    setFormData(prev => ({
      ...prev,
      costs: (prev.costs || []).filter(cost => cost.id !== id)
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(order.id, {
      ...formData,
      totalValue: parseFloat(formData.totalValue)
    });
    onClose();
  };

  const markCompleted = () => {
    const updated = {
      ...formData,
      status: 'concluido'
    };
    onSave(order.id, {
      ...updated,
      totalValue: parseFloat(updated.totalValue)
    });
    toast({ title: 'Pedido concluído!', description: 'O pedido foi marcado como concluído.' });
    onClose();
  };

  return (
    <Dialog open={true} onOpenChange={onClose}>
      <DialogContent className="bg-slate-800 border-slate-700 text-white max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold">Editar Pedido</DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6">
          {isLocked && (
            <div className="p-3 rounded-md bg-green-500/10 border border-green-500/20 text-green-300 text-sm">
              Este pedido está marcado como concluído. A edição está bloqueada.
            </div>
          )}

          <fieldset disabled={isLocked} className={isLocked ? 'opacity-70' : ''}>
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Dados do Cliente</h3>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="edit-customerName" className="text-slate-300">Nome do Cliente</Label>
                <Input
                  id="edit-customerName"
                  name="customerName"
                  value={formData.customerName}
                  onChange={handleInputChange}
                  className="bg-slate-900 border-slate-600 text-white"
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="edit-customerPhone" className="text-slate-300">Telefone</Label>
                <Input
                  id="edit-customerPhone"
                  name="customerPhone"
                  value={formData.customerPhone || ''}
                  onChange={handleInputChange}
                  className="bg-slate-900 border-slate-600 text-white"
                />
              </div>
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="edit-customerAddress" className="text-slate-300">Endereço</Label>
              <Input
                id="edit-customerAddress"
                name="customerAddress"
                value={formData.customerAddress || ''}
                onChange={handleInputChange}
                className="bg-slate-900 border-slate-600 text-white"
              />
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Informações do Pedido</h3>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="edit-totalValue" className="text-slate-300">Valor Total (R$)</Label>
                <Input
                  id="edit-totalValue"
                  name="totalValue"
                  type="number"
                  step="0.01"
                  value={formData.totalValue}
                  onChange={handleInputChange}
                  className="bg-slate-900 border-slate-600 text-white"
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="edit-deliveryDate" className="text-slate-300">Data de Entrega</Label>
                <Input
                  id="edit-deliveryDate"
                  name="deliveryDate"
                  type="date"
                  value={formData.deliveryDate || ''}
                  onChange={handleInputChange}
                  className="bg-slate-900 border-slate-600 text-white"
                />
              </div>
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="edit-observations" className="text-slate-300">Observações</Label>
              <Textarea
                id="edit-observations"
                name="observations"
                value={formData.observations || ''}
                onChange={handleInputChange}
                className="bg-slate-900 border-slate-600 text-white"
              />
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Status do Pagamento</h3>
            <div className="space-y-2">
              <Label htmlFor="edit-paymentStatus" className="text-slate-300">Status do Pagamento</Label>
              <select
                id="edit-paymentStatus"
                name="paymentStatus"
                value={formData.paymentStatus}
                onChange={handleInputChange}
                className="bg-slate-900 border border-slate-600 text-white rounded-md h-10 px-3 text-sm"
              >
                <option value="pago">Pago</option>
                <option value="parcial">Pago Parcialmente</option>
                <option value="nao_pago">Não Pago</option>
              </select>
            </div>
            {formData.paymentStatus !== 'pago' && (
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="edit-unpaidAmount" className="text-slate-300">Valor em Aberto (R$)</Label>
                  <Input
                    id="edit-unpaidAmount"
                    name="unpaidAmount"
                    type="number"
                    step="0.01"
                    value={formData.unpaidAmount}
                    onChange={handleInputChange}
                    className="bg-slate-900 border-slate-600 text-white"
                  />
                </div>
              </div>
            )}
          </div>

          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Custos do Pedido</h3>
            
            <div className="grid grid-cols-3 gap-4">
              <div className="col-span-2 space-y-2">
                <Label htmlFor="edit-costDescription" className="text-slate-300">Descrição</Label>
                <Input
                  id="edit-costDescription"
                  name="description"
                  value={currentCost.description}
                  onChange={handleCostChange}
                  className="bg-slate-900 border-slate-600 text-white"
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="edit-costValue" className="text-slate-300">Valor (R$)</Label>
                <div className="flex gap-2">
                  <Input
                    id="edit-costValue"
                    name="value"
                    type="number"
                    step="0.01"
                    value={currentCost.value}
                    onChange={handleCostChange}
                    className="bg-slate-900 border-slate-600 text-white"
                  />
                  <Button
                    type="button"
                    onClick={addCost}
                    size="icon"
                    className="bg-blue-600 hover:bg-blue-700 shrink-0"
                  >
                    <Plus className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </div>

            {formData.costs && formData.costs.length > 0 && (
              <div className="space-y-2">
                {formData.costs.map((cost) => (
                  <div
                    key={cost.id}
                    className="flex items-center justify-between bg-slate-900 p-3 rounded-lg"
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
                      className="text-red-400 hover:text-red-300"
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                ))}
              </div>
            )}
          </div>
          </fieldset>

          <div className="flex gap-4 pt-4">
            <Button
              type="button"
              variant="outline"
              onClick={onClose}
              className="flex-1 border-slate-600 text-slate-300 hover:bg-slate-700"
            >
              Cancelar
            </Button>
            {!isLocked && (
              <>
                <Button
                  type="button"
                  onClick={markCompleted}
                  className="flex-1 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700"
                >
                  <CheckCircle2 className="w-4 h-4 mr-2" />
                  Marcar como Concluído
                </Button>
                <Button
                  type="submit"
                  className="flex-1 bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700"
                >
                  <Save className="w-4 h-4 mr-2" />
                  Salvar Alterações
                </Button>
              </>
            )}
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
export default OrderEditDialog;