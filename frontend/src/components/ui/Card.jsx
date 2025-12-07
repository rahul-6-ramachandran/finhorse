import React from 'react';
import { cn } from '../../lib/utils';

export const Card = ({ children, className, ...props }) => {
    return (
        <div
            className={cn(
                'bg-cardBg border border-gray-800 rounded-xl p-6 shadow-lg shadow-black/50',
                className
            )}
            {...props}
        >
            {children}
        </div>
    );
};
