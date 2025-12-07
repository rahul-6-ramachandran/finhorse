import React from 'react';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { Home, User, GraduationCap } from 'lucide-react';

const loans = [
    {
        id: 1,
        name: 'Home Loan',
        total: 250000,
        paid: 125000,
        interest: '3.5%',
        monthlyPayment: 1500,
        icon: Home,
        color: '#3b82f6'
    },
    {
        id: 2,
        name: 'Car Loan',
        total: 30000,
        paid: 15000,
        interest: '4.2%',
        monthlyPayment: 550,
        icon: User,
        color: '#a855f7'
    },
];

export const Loans = () => {
    return (
        <section id="loans" className="py-20 container mx-auto px-6">
            <h2 className="text-3xl font-bold mb-8 flex items-center gap-3">
                <Home className="text-neonBlue" /> Active Loans
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {loans.map((loan) => {
                    const percentage = Math.round((loan.paid / loan.total) * 100);
                    return (
                        <Card key={loan.id} className="relative overflow-hidden">
                            {/* Background Decorative Element */}
                            <div
                                className="absolute -right-10 -top-10 w-40 h-40 opacity-10 rounded-full blur-3xl z-0"
                                style={{ backgroundColor: loan.color }}
                            />

                            <div className="relative z-10">
                                <div className="flex justify-between items-start mb-6">
                                    <div className="flex items-center gap-4">
                                        <div className="p-3 rounded-lg bg-white/5" style={{ color: loan.color }}>
                                            <loan.icon size={28} />
                                        </div>
                                        <div>
                                            <h3 className="text-2xl font-bold">{loan.name}</h3>
                                            <p className="text-gray-400">Interest: <span className="text-white">{loan.interest}</span></p>
                                        </div>
                                    </div>
                                    <div className="text-right">
                                        <p className="text-sm text-gray-400">Monthly</p>
                                        <p className="text-xl font-bold">${loan.monthlyPayment}</p>
                                    </div>
                                </div>

                                <div className="mb-2 flex justify-between text-sm font-medium">
                                    <span className="text-gray-400">Paid: <span className="text-white">${loan.paid.toLocaleString()}</span></span>
                                    <span className="text-gray-400">Total: <span className="text-white">${loan.total.toLocaleString()}</span></span>
                                </div>

                                <div className="w-full h-4 bg-gray-800 rounded-full overflow-hidden mb-6 relative">
                                    <div
                                        className="h-full rounded-full flex items-center justify-end pr-2 text-[10px] font-bold text-black/70 transition-all duration-1000"
                                        style={{ width: `${percentage}%`, backgroundColor: loan.color }}
                                    >
                                        {percentage}%
                                    </div>
                                </div>

                                <div className="flex gap-4">
                                    <Button variant="outline" className="flex-1">History</Button>
                                    <Button variant="primary" className="flex-1">Pay Now</Button>
                                </div>
                            </div>
                        </Card>
                    );
                })}
            </div>
        </section>
    );
};
