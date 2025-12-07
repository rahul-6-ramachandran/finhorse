import React from 'react';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { Shield, Heart, Truck, Home } from 'lucide-react';

const insurances = [
    {
        id: 1,
        name: 'Health Prime',
        type: 'Health',
        coverage: '$500,000',
        spent: '$2,400',
        benefits: 'Family Coverage, Dental',
        color: '#ef4444',
        icon: Heart
    },
    {
        id: 2,
        name: 'Life Secure',
        type: 'Term Life',
        coverage: '$1,000,000',
        spent: '$1,200',
        benefits: 'Critical Illness Rider',
        color: '#f59e0b',
        icon: Shield
    },
    {
        id: 3,
        name: 'Auto Protect',
        type: 'Vehicle',
        coverage: '$50,000',
        spent: '$800',
        benefits: 'Zero Dep, Roadside Assist',
        color: '#3b82f6',
        icon: Truck
    },
];

export const Insurance = () => {
    return (
        <section id="insurance" className="py-20 container mx-auto px-6 bg-black/30">
            <div className="flex items-center justify-between mb-8">
                <h2 className="text-3xl font-bold flex items-center gap-3">
                    <Shield className="text-neonPurple" /> Insurance Portfolio
                </h2>
                <Button variant="secondary">Add Policy</Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {insurances.map((ins) => (
                    <Card key={ins.id} className="relative overflow-hidden group hover:border-neonPurple/50 transition-colors">
                        <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                            <ins.icon size={100} color={ins.color} />
                        </div>

                        <div className="flex items-start justify-between mb-4">
                            <div>
                                <h3 className="text-xl font-bold">{ins.name}</h3>
                                <span className="text-xs font-semibold px-2 py-1 rounded bg-white/10 mt-1 inline-block" style={{ color: ins.color }}>
                                    {ins.type}
                                </span>
                            </div>
                            <div className="p-3 rounded-full bg-white/5 text-white">
                                <ins.icon size={24} />
                            </div>
                        </div>

                        <div className="space-y-3 pt-4 border-t border-gray-800">
                            <div className="flex justify-between">
                                <span className="text-gray-400">Coverage</span>
                                <span className="font-semibold text-white">{ins.coverage}</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-gray-400">Total Spent</span>
                                <span className="font-semibold text-white">{ins.spent}</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-gray-400">Benefits</span>
                                <span className="font-semibold text-right text-xs max-w-[50%]">{ins.benefits}</span>
                            </div>
                        </div>

                        <Button className="w-full mt-6 bg-white/5 hover:bg-white/10 text-white border-0">
                            View Details
                        </Button>
                    </Card>
                ))}

                {/* Placeholder for Add */}
                <Card className="flex flex-col items-center justify-center border-dashed border-gray-700 bg-transparent min-h-[300px] hover:bg-white/5 cursor-pointer transition-colors group">
                    <div className="bg-neonPurple/20 p-4 rounded-full text-neonPurple mb-4 group-hover:scale-110 transition-transform">
                        <Shield size={32} />
                    </div>
                    <p className="text-lg font-semibold">Add Policy</p>
                    <p className="text-sm text-gray-500">Home, Vehicle, Health...</p>
                </Card>
            </div>
        </section>
    );
};
