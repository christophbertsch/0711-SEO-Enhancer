
import React from 'react';
import { Zap } from './IconComponents';

export const Header: React.FC = () => {
    return (
        <header className="bg-base-100 shadow-md">
            <div className="container mx-auto px-4 md:px-8 py-4 flex items-center">
                <div className="bg-brand-primary p-2 rounded-lg mr-4">
                    <Zap className="h-6 w-6 text-white" />
                </div>
                <h1 className="text-2xl font-bold text-brand-primary tracking-tight">
                    Product SEO Enricher
                </h1>
            </div>
        </header>
    );
};
