import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Edit, Trash2, Calendar, DollarSign, User, Phone, MapPin, Hash, CheckCircle2 } from 'lucide-react';
import OrderEditDialog from '@/components/OrderEditDialog';

function OrderList({ orders, onUpdateOrder, onDeleteOrder }) {
  const [editingOrder, setEditingOrder] = useState(null);

  const formatDate = (dateString) => {
    if (!dateString) return 'Não definida';
    const date = new Date(dateString);
    return date.toLocaleDateString('pt-BR');
  };

  const calculateOrderProfit = (order) => {
    const totalCosts = (order.costs || []).reduce((sum, cost) => sum + cost.value, 0);
    return order.totalValue - totalCosts;
  };

  const getPaymentStatusLabel = (order) => {
    switch (order.paymentStatus) {
      case 'pago':
        return 'Pago';
      case 'parcial':
        return 'Pago Parcialmente';
      case 'nao_pago':
        return 'Não Pago';
      default:
        return 'Não informado';
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-white mb-2">Lista de Pedidos</h1>
        <p className="text-slate-400">Gerencie todos os seus pedidos cadastrados</p>
      </div>

      {orders.length === 0 ? (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl p-12 text-center"
        >
          <div className="w-20 h-20 bg-slate-700 rounded-full flex items-center justify-center mx-auto mb-4">
            <Calendar className="w-10 h-10 text-slate-500" />
          </div>
          <h3 className="text-xl font-semibold text-white mb-2">Nenhum pedido cadastrado</h3>
          <p className="text-slate-400">Comece adicionando seu primeiro pedido!</p>
        </motion.div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {orders.map((order, index) => {
            const profit = calculateOrderProfit(order);
            return (
              <motion.div
                key={order.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
                className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl p-6 hover:border-slate-600 transition-all duration-200"
              >
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-xl font-semibold text-white mb-1 flex items-center gap-2">
                      <User className="w-5 h-5 text-blue-400" />
                      {order.customerName}
                      {order.status === 'concluido' && (
                        <span className="inline-flex items-center gap-1 text-xs font-medium px-2 py-1 rounded-full bg-green-500/20 text-green-300 border border-green-500/30">
                          <CheckCircle2 className="w-3 h-3" /> Concluído
                        </span>
                      )}
                    </h3>
                    <p className="text-sm text-slate-400">
                      Cadastrado em {formatDate(order.createdAt)}
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <Button
                      variant="ghost"
                      size="icon"
                      disabled={order.status === 'concluido'}
                      onClick={() => order.status === 'concluido' ? undefined : setEditingOrder(order)}
                      title={order.status === 'concluido' ? 'Pedido concluído — edição bloqueada' : 'Editar pedido'}
                      className={`text-blue-400 ${order.status === 'concluido' ? 'opacity-50 cursor-not-allowed' : 'hover:text-blue-300 hover:bg-blue-500/10'}`}
                    >
                      <Edit className="w-4 h-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => onDeleteOrder(order.id)}
                      className="text-red-400 hover:text-red-300 hover:bg-red-500/10"
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>

                <div className="space-y-3 mb-4">
                  {order.clientId && (
                    <div className="flex items-center gap-2 text-slate-300">
                      <Hash className="w-4 h-4 text-slate-500" />
                      <span className="text-sm">ID Cliente: {order.clientId}</span>
                    </div>
                  )}
                  {order.customerPhone && (
                    <div className="flex items-center gap-2 text-slate-300">
                      <Phone className="w-4 h-4 text-slate-500" />
                      <span className="text-sm">{order.customerPhone}</span>
                    </div>
                  )}
                  {order.customerAddress && (
                    <div className="flex items-center gap-2 text-slate-300">
                      <MapPin className="w-4 h-4 text-slate-500" />
                      <span className="text-sm">{order.customerAddress}</span>
                    </div>
                  )}
                  <div className="flex items-center gap-2 text-slate-300">
                    <DollarSign className="w-4 h-4 text-slate-500" />
                    <span className="text-sm">
                      Status pagamento: {getPaymentStatusLabel(order)}
                      {order.paymentStatus !== 'pago' && order.unpaidAmount > 0 && (
                        <>
                          {' '}• Em aberto: R$ {Number(order.unpaidAmount).toFixed(2)}
                        </>
                      )}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 text-slate-300">
                    <Calendar className="w-4 h-4 text-slate-500" />
                    <span className="text-sm">Entrega: {formatDate(order.deliveryDate)}</span>
                  </div>
                </div>

                {order.observations && (
                  <div className="bg-slate-900/50 rounded-lg p-3 mb-4">
                    <p className="text-sm text-slate-300">{order.observations}</p>
                  </div>
                )}

                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div className="bg-green-500/10 border border-green-500/20 rounded-lg p-3">
                    <p className="text-xs text-green-400 mb-1">Valor Total</p>
                    <p className="text-lg font-bold text-green-400">
                      R$ {order.totalValue.toFixed(2)}
                    </p>
                  </div>
                  <div className={`${profit >= 0 ? 'bg-blue-500/10 border-blue-500/20' : 'bg-red-500/10 border-red-500/20'} border rounded-lg p-3`}>
                    <p className={`text-xs ${profit >= 0 ? 'text-blue-400' : 'text-red-400'} mb-1`}>Lucro</p>
                    <p className={`text-lg font-bold ${profit >= 0 ? 'text-blue-400' : 'text-red-400'}`}>
                      R$ {profit.toFixed(2)}
                    </p>
                  </div>
                </div>

                {order.costs && order.costs.length > 0 && (
                  <div className="border-t border-slate-700 pt-4">
                    <p className="text-sm font-medium text-slate-400 mb-2">Custos do Pedido:</p>
                    <div className="space-y-2">
                      {order.costs.map((cost) => (
                        <div key={cost.id} className="flex justify-between items-center text-sm">
                          <span className="text-slate-300">{cost.description}</span>
                          <span className="text-slate-400">R$ {cost.value.toFixed(2)}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>
      )}

      {editingOrder && (
        <OrderEditDialog
          order={editingOrder}
          onClose={() => setEditingOrder(null)}
          onSave={onUpdateOrder}
        />
      )}
    </div>
  );
}

export default OrderList;