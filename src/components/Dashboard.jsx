import React from 'react';
import { TrendingUp, ShoppingCart, DollarSign } from 'lucide-react';
import { motion } from 'framer-motion';

function Dashboard({ orders, fixedExpenses }) {
  const calculateMetrics = () => {
    const totalOrders = orders.length;
    const grossRevenue = orders.reduce((sum, order) => sum + (order.totalValue || 0), 0);

    // Mantém cálculo de lucro líquido considerando custos variáveis e fixos
    const variableCosts = orders.reduce((sum, order) => {
      const costs = order.costs || [];
      return sum + costs.reduce((costSum, cost) => costSum + (cost.value || 0), 0);
    }, 0);
    const fixedCosts = fixedExpenses.reduce((sum, expense) => sum + (expense.amount || 0), 0);
    const netProfit = grossRevenue - variableCosts - fixedCosts;

    return { totalOrders, grossRevenue, netProfit };
  };

  const metrics = calculateMetrics();

  const cards = [
    {
      title: 'Total de Pedidos',
      value: metrics.totalOrders,
      icon: ShoppingCart,
      color: 'from-blue-500 to-cyan-500',
      bgColor: 'bg-blue-500/10',
      borderColor: 'border-blue-500/20'
    },
    {
      title: 'Receita Bruta',
      value: `R$ ${metrics.grossRevenue.toFixed(2)}`,
      icon: DollarSign,
      color: 'from-green-500 to-emerald-500',
      bgColor: 'bg-green-500/10',
      borderColor: 'border-green-500/20'
    },
    {
      title: 'Lucro Líquido',
      value: `R$ ${metrics.netProfit.toFixed(2)}`,
      icon: TrendingUp,
      color: metrics.netProfit >= 0 ? 'from-purple-500 to-pink-500' : 'from-red-500 to-rose-500',
      bgColor: metrics.netProfit >= 0 ? 'bg-purple-500/10' : 'bg-red-500/10',
      borderColor: metrics.netProfit >= 0 ? 'border-purple-500/20' : 'border-red-500/20'
    }
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-white mb-2">Dashboard Financeiro</h1>
        <p className="text-slate-400">Visão geral do seu negócio</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
        {cards.map((card, index) => {
          const Icon = card.icon;
          return (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className={`${card.bgColor} ${card.borderColor} border backdrop-blur-sm rounded-xl p-6 hover:scale-105 transition-transform duration-200`}
            >
              <div className="flex items-start justify-between mb-4">
                <div className={`p-3 rounded-lg bg-gradient-to-br ${card.color}`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
              </div>
              <h3 className="text-slate-400 text-sm font-medium mb-1">{card.title}</h3>
              <p className="text-2xl font-bold text-white">{card.value}</p>
            </motion.div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl p-6"
        >
          <h2 className="text-xl font-semibold text-white mb-4">Resumo de Pedidos</h2>
          <div className="space-y-3">
            <div className="flex justify-between items-center p-3 bg-slate-900/50 rounded-lg">
              <span className="text-slate-300">Pedidos Cadastrados</span>
              <span className="text-white font-semibold">{metrics.totalOrders}</span>
            </div>
            <div className="flex justify-between items-center p-3 bg-slate-900/50 rounded-lg">
              <span className="text-slate-300">Ticket Médio</span>
              <span className="text-white font-semibold">
                R$ {metrics.totalOrders > 0 ? (metrics.grossRevenue / metrics.totalOrders).toFixed(2) : '0.00'}
              </span>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl p-6"
        >
          <h2 className="text-xl font-semibold text-white mb-4">Análise Financeira</h2>
          <div className="space-y-3">
            <div className="flex justify-between items-center p-3 bg-slate-900/50 rounded-lg">
              <span className="text-slate-300">Margem de Lucro</span>
              <span className={`font-semibold ${metrics.netProfit >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                {metrics.grossRevenue > 0 ? ((metrics.netProfit / metrics.grossRevenue) * 100).toFixed(1) : '0.0'}%
              </span>
            </div>
            <div className="flex justify-between items-center p-3 bg-slate-900/50 rounded-lg">
              <span className="text-slate-300">Status</span>
              <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                metrics.netProfit >= 0 
                  ? 'bg-green-500/20 text-green-400' 
                  : 'bg-red-500/20 text-red-400'
              }`}>
                {metrics.netProfit >= 0 ? 'Lucrativo' : 'Prejuízo'}
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

export default Dashboard;