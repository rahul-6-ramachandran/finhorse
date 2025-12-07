import React from 'react';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { CreditCard, ShoppingBag, Coffee, Car, Home } from 'lucide-react';

const spendingHistory = [
    { month: 'Jan', amount: 2400 },
    { month: 'Feb', amount: 1398 },
    { month: 'Mar', amount: 9800 },
    { month: 'Apr', amount: 3908 },
    { month: 'May', amount: 4800 },
    { month: 'Jun', amount: 3800 },
];

const categories = [
    { name: 'Shopping', value: 400, color: '#f472b6', icon: ShoppingBag },
    { name: 'Food', value: 300, color: '#fbbf24', icon: Coffee },
    { name: 'Transport', value: 300, color: '#60a5fa', icon: Car },
    { name: 'Bills', value: 200, color: '#a78bfa', icon: Home },
];

export const Spending = () => {
    return (
        <section id="spending" className="py-20 container mx-auto px-6">
            <h2 className="text-3xl font-bold mb-8 flex items-center gap-3">
                <CreditCard className="text-neonBlue" /> Spending Tracker
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                <Card className="md:col-span-2">
                    <h3 className="text-xl font-bold mb-4">Monthly Spending History</h3>
                    <div className="h-[300px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={spendingHistory}>
                                <defs>
                                    <linearGradient id="colorSplit" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#bc13fe" stopOpacity={0.8} />
                                        <stop offset="95%" stopColor="#bc13fe" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <XAxis dataKey="month" stroke="#4b5563" />
                                <YAxis stroke="#4b5563" />
                                <Tooltip
                                    contentStyle={{ backgroundColor: '#1a1a1a', borderColor: '#333', color: '#fff' }}
                                    itemStyle={{ color: '#fff' }}
                                />
                                <Area type="monotone" dataKey="amount" stroke="#bc13fe" fillOpacity={1} fill="url(#colorSplit)" />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </Card>

                <Card>
                    <h3 className="text-xl font-bold mb-4">Total Spent</h3>
                    <p className="text-4xl font-bold text-white mb-2">$3,450</p>
                    <p className="text-gray-400 mb-8">This Month</p>

                    <h4 className="font-semibold mb-4">Top Categories</h4>
                    <div className="space-y-4">
                        {categories.map((cat) => (
                            <div key={cat.name} className="flex items-center justify-between">
                                <div className="flex items-center gap-3">
                                    <div className="p-2 rounded bg-white/5" style={{ color: cat.color }}>
                                        <cat.icon size={16} />
                                    </div>
                                    <span>{cat.name}</span>
                                </div>
                                <span className="font-bold">${cat.value}</span>
                            </div>
                        ))}
                    </div>
                </Card>
            </div>
        </section>
    );
};
