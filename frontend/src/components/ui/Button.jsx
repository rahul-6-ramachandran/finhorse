import React from 'react';
import { cn } from '../../lib/utils';

export const Button = ({ children, variant = 'primary', className, ...props }) => {
    const variants = {
        primary: 'bg-neonBlue text-black hover:bg-cyan-400',
        secondary: 'bg-neonPurple text-white hover:bg-purple-600',
        outline: 'border border-neonBlue text-neonBlue hover:bg-neonBlue/10',
        ghost: 'hover:bg-gray-800 text-gray-300',
    };

    return (
        <button
            className={cn(
                'px-4 py-2 rounded-lg font-semibold transition-all duration-200 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed',
                variants[variant],
                className
            )}
            {...props}
        >
            {children}
        </button>
    );
};
