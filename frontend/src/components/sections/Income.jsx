import React, { useState } from 'react';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { Plus, TrendingUp, DollarSign, Briefcase, User } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';

const incomeData = [
    { month: 'Jan', amount: 5000, expected: 5000 },
    { month: 'Feb', amount: 5500, expected: 5200 },
    { month: 'Mar', amount: 4800, expected: 5200 },
    { month: 'Apr', amount: 6000, expected: 5500 },
    { month: 'May', amount: 0, expected: 5500 }, // Current/Future
];

const categories = [
    { name: 'Business', color: '#00f3ff', amount: 3500, icon: Briefcase },
    { name: 'Job', color: '#bc13fe', amount: 2000, icon: User },
    { name: 'Freelance', color: '#10b981', amount: 500, icon: TrendingUp },
];

export const Income = () => {
    return (
        <section id="income" className="py-20 container mx-auto px-6">
            <h2 className="text-3xl font-bold mb-8 flex items-center gap-3">
                <DollarSign className="text-neonBlue" /> Income Stream
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                <Card className="bg-black/40 backdrop-blur border-neonBlue/30">
                    <h3 className="text-gray-400 text-sm uppercase tracking-wider">Total Generated</h3>
                    <p className="text-3xl font-bold text-white mt-2">$21,300</p>
                    <div className="text-neonBlue text-sm mt-1 flex items-center gap-1">
                        <TrendingUp size={14} /> +12% vs last year
                    </div>
                </Card>
                <Card className="bg-black/40 backdrop-blur border-neonPurple/30">
                    <h3 className="text-gray-400 text-sm uppercase tracking-wider">Expected (Monthly)</h3>
                    <p className="text-3xl font-bold text-white mt-2">$5,500</p>
                </Card>
                <Card className="flex items-center justify-center border-dashed border-gray-700 bg-transparent hover:bg-white/5 cursor-pointer transition-colors">
                    <div className="text-center">
                        <div className="bg-neonBlue/20 p-3 rounded-full w-fit mx-auto mb-2 text-neonBlue">
                            <Plus />
                        </div>
                        <p className="font-semibold">Add New Income</p>
                    </div>
                </Card>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Chart */}
                <Card>
                    <h3 className="text-xl font-bold mb-6">Income History</h3>
                    <div className="h-[300px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={incomeData}>
                                <XAxis dataKey="month" stroke="#4b5563" />
                                <YAxis stroke="#4b5563" />
                                <Tooltip
                                    contentStyle={{ backgroundColor: '#1a1a1a', borderColor: '#333', color: '#fff' }}
                                    itemStyle={{ color: '#fff' }}
                                />
                                <Bar dataKey="amount" fill="#00f3ff" radius={[4, 4, 0, 0]} />
                                <Bar dataKey="expected" fill="#333" radius={[4, 4, 0, 0]} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </Card>

                {/* Categories */}
                <Card>
                    <h3 className="text-xl font-bold mb-6">Categories</h3>
                    <div className="space-y-4">
                        {categories.map((cat) => (
                            <div key={cat.name} className="flex items-center justify-between p-4 rounded-lg bg-white/5 hover:bg-white/10 transition-colors">
                                <div className="flex items-center gap-4">
                                    <div className="p-2 rounded-lg" style={{ backgroundColor: `${cat.color}20`, color: cat.color }}>
                                        <cat.icon size={20} />
                                    </div>
                                    <div>
                                        <p className="font-semibold">{cat.name}</p>
                                        <p className="text-sm text-gray-400">Monthly Avg</p>
                                    </div>
                                </div>
                                <div className="text-right">
                                    <p className="font-bold text-lg" style={{ color: cat.color }}>${cat.amount}</p>
                                    <p className="text-xs text-gray-500">65% of total</p>
                                </div>
                            </div>
                        ))}
                    </div>
                    <Button variant="outline" className="w-full mt-6">Manage Categories</Button>
                </Card>
            </div>
        </section>
    );
};
