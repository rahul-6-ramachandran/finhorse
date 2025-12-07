import React from 'react';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { PiggyBank, Plane, Utensils, Plus } from 'lucide-react';

const savingsGoals = [
    { id: 1, name: 'Trip to Japan', target: 5000, current: 2400, icon: Plane, color: '#f472b6' },
    { id: 2, name: 'Emergency Fund', target: 10000, current: 8500, icon: PiggyBank, color: '#34d399' },
    { id: 3, name: 'New Laptop', target: 2000, current: 200, icon: Utensils, color: '#60a5fa' }, // Icon placeholder
];

export const Savings = () => {
    return (
        <section id="savings" className="py-20 container mx-auto px-6 bg-black/30">
            <h2 className="text-3xl font-bold mb-8 flex items-center gap-3">
                <PiggyBank className="text-neonPurple" /> Savings Goals
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {savingsGoals.map((goal) => {
                    const percentage = Math.round((goal.current / goal.target) * 100);
                    return (
                        <Card key={goal.id} className="group hover:-translate-y-1 transition-transform">
                            <div className="flex justify-between items-start mb-4">
                                <div className="p-3 rounded-xl bg-white/5 group-hover:bg-white/10 transition-colors" style={{ color: goal.color }}>
                                    <goal.icon size={24} />
                                </div>
                                <span className="text-xl font-bold">{percentage}%</span>
                            </div>

                            <h3 className="text-lg font-bold mb-1">{goal.name}</h3>
                            <p className="text-gray-400 text-sm mb-4">
                                <span className="text-white font-semibold">${goal.current}</span> / ${goal.target}
                            </p>

                            {/* Progress Bar */}
                            <div className="w-full h-2 bg-gray-800 rounded-full overflow-hidden">
                                <div
                                    className="h-full rounded-full transition-all duration-1000 ease-out"
                                    style={{
                                        width: `${percentage}%`,
                                        backgroundColor: goal.color
                                    }}
                                />
                            </div>

                            <Button variant="ghost" className="w-full mt-4 text-sm">
                                + Add Funds
                            </Button>
                        </Card>
                    );
                })}

                <Card className="flex flex-col items-center justify-center border-dashed border-gray-700 bg-transparent hover:bg-white/5 cursor-pointer min-h-[200px]">
                    <div className="bg-neonBlue/20 p-3 rounded-full text-neonBlue mb-3">
                        <Plus size={24} />
                    </div>
                    <p className="font-semibold">New Goal</p>
                </Card>
            </div>
        </section>
    );
};
