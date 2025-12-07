import React from 'react';
import { cn } from '../../lib/utils';

export const Input = ({ className, ...props }) => {
    return (
        <input
            className={cn(
                'w-full bg-darkBg border border-gray-700 rounded-lg px-4 py-2 text-white placeholder-gray-500 focus:outline-none focus:border-neonBlue focus:ring-1 focus:ring-neonBlue transition-colors',
                className
            )}
            {...props}
        />
    );
};
