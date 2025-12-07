import React from 'react';
import { Button } from '../ui/Button';
import { ArrowRight } from 'lucide-react';

export const Hero = () => {
    return (
        <section className="min-h-screen flex items-center justify-center relative overflow-hidden pt-20">
            {/* Background Glows */}
            <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-neonBlue/20 rounded-full blur-[128px] -z-10 animate-pulse" />
            <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-neonPurple/20 rounded-full blur-[128px] -z-10 animate-pulse delay-700" />

            <div className="container mx-auto px-6 text-center z-10">
                <h1 className="text-5xl md:text-7xl font-bold mb-6 tracking-tight">
                    Master Your <br />
                    <span className="bg-gradient-to-r from-neonBlue to-neonPurple bg-clip-text text-transparent">
                        Financial Universe
                    </span>
                </h1>
                <p className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto mb-10">
                    Track income, manage investments, and optimize savings with a futuristic, comprehensive dashboard.
                </p>
                <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                    <Button variant="primary" className="flex items-center gap-2 group">
                        Get Started <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </Button>
                    <Button variant="outline">
                        View Demo
                    </Button>
                </div>
            </div>
        </section>
    );
};
