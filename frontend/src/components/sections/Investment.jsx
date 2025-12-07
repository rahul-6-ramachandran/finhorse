import React, { useState } from 'react';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { TrendingUp, LineChart, PieChart as PieChartIcon, ArrowUpRight, ArrowDownRight } from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';

const portfolioData = [
    { name: 'Stocks', value: 45000, color: '#00f3ff' },
    { name: 'Mutual Funds', value: 25000, color: '#bc13fe' },
    { name: 'Crypto', value: 10000, color: '#f59e0b' },
    { name: 'Bonds', value: 15000, color: '#10b981' },
];

const investments = [
    { name: 'Apple Inc.', symbol: 'AAPL', type: 'Stock', amount: 15000, returns: 12.5, isPositive: true },
    { name: 'Tesla', symbol: 'TSLA', type: 'Stock', amount: 8000, returns: -5.2, isPositive: false },
    { name: 'Vanguard S&P 500', symbol: 'VOO', type: 'ETF', amount: 25000, returns: 8.4, isPositive: true },
];

export const Investment = () => {
    const [activeTab, setActiveTab] = useState('long'); // 'long' or 'short'

    return (
        <section id="investment" className="py-20 container mx-auto px-6 bg-black/30">
            <div className="flex flex-col md:flex-row items-center justify-between mb-8 gap-4">
                <h2 className="text-3xl font-bold flex items-center gap-3">
                    <TrendingUp className="text-neonBlue" /> Investment Portfolio
                </h2>
                <div className="flex bg-gray-800 rounded-lg p-1">
                    <button
                        onClick={() => setActiveTab('long')}
                        className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${activeTab === 'long' ? 'bg-neonBlue text-black' : 'text-gray-400 hover:text-white'}`}
                    >
                        Long Term
                    </button>
                    <button
                        onClick={() => setActiveTab('short')}
                        className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${activeTab === 'short' ? 'bg-neonBlue text-black' : 'text-gray-400 hover:text-white'}`}
                    >
                        Short Term
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Portfolio Summary */}
                <Card className="lg:col-span-1">
                    <h3 className="text-xl font-bold mb-6">Asset Allocation</h3>
                    <div className="h-[250px] relative">
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie
                                    data={portfolioData}
                                    cx="50%"
                                    cy="50%"
                                    innerRadius={60}
                                    outerRadius={80}
                                    paddingAngle={5}
                                    dataKey="value"
                                >
                                    {portfolioData.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={entry.color} stroke="none" />
                                    ))}
                                </Pie>
                                <Tooltip
                                    contentStyle={{ backgroundColor: '#1a1a1a', borderColor: '#333', color: '#fff' }}
                                    itemStyle={{ color: '#fff' }}
                                />
                            </PieChart>
                        </ResponsiveContainer>
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center">
                            <p className="text-gray-400 text-xs uppercase">Total Value</p>
                            <p className="text-2xl font-bold">$95k</p>
                        </div>
                    </div>
                    <div className="mt-6 space-y-3">
                        {portfolioData.map(item => (
                            <div key={item.name} className="flex justify-between items-center text-sm">
                                <div className="flex items-center gap-2">
                                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                                    <span>{item.name}</span>
                                </div>
                                <span className="font-semibold">${item.value.toLocaleString()}</span>
                            </div>
                        ))}
                    </div>
                </Card>

                {/* Holdings List */}
                <Card className="lg:col-span-2">
                    <div className="flex justify-between items-center mb-6">
                        <h3 className="text-xl font-bold">Top Holdings</h3>
                        <Button variant="secondary" className="text-sm py-1">View All</Button>
                    </div>

                    <div className="space-y-4">
                        {investments.map((inv) => (
                            <div key={inv.symbol} className="flex flex-col sm:flex-row items-center justify-between p-4 rounded-xl bg-white/5 hover:bg-white/10 transition-colors gap-4">
                                <div className="flex items-center gap-4 w-full sm:w-auto">
                                    <div className="w-10 h-10 rounded-lg bg-gray-800 flex items-center justify-center font-bold text-white border border-gray-700">
                                        {inv.symbol[0]}
                                    </div>
                                    <div>
                                        <p className="font-bold text-lg">{inv.symbol}</p>
                                        <p className="text-sm text-gray-400">{inv.name}</p>
                                    </div>
                                </div>

                                <div className="flex items-center justify-between w-full sm:w-auto gap-8">
                                    <div className="text-right">
                                        <p className="font-semibold">${inv.amount.toLocaleString()}</p>
                                        <p className="text-xs text-gray-500">Invested</p>
                                    </div>
                                    <div className={`flex items-center gap-1 font-bold ${inv.isPositive ? 'text-green-400' : 'text-red-400'}`}>
                                        {inv.isPositive ? <ArrowUpRight size={18} /> : <ArrowDownRight size={18} />}
                                        {inv.returns}%
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="mt-8 grid grid-cols-2 gap-4">
                        <Card className="bg-gradient-to-br from-neonBlue/10 to-transparent border-neonBlue/20">
                            <p className="text-gray-400 text-sm">Total Returns</p>
                            <p className="text-2xl font-bold text-neonBlue">+$12,450</p>
                        </Card>
                        <Card className="bg-gradient-to-br from-neonPurple/10 to-transparent border-neonPurple/20">
                            <p className="text-gray-400 text-sm">XIRR</p>
                            <p className="text-2xl font-bold text-neonPurple">14.2%</p>
                        </Card>
                    </div>
                </Card>
            </div>
        </section>
    );
};
