import React from 'react';

interface StatCardProps {
    title: string;
    value: string;
    // FIX: Specify that the icon element can receive a className prop.
    icon: React.ReactElement<{ className?: string }>;
    color?: string;
}

const StatCard: React.FC<StatCardProps> = ({ title, value, icon, color = 'text-primary-600' }) => {
    return (
        <div className="bg-white p-6 rounded-lg shadow-md flex items-center">
            <div className={`w-12 h-12 flex items-center justify-center rounded-full bg-primary-100 ${color}`}>
                {React.cloneElement(icon, { className: "w-6 h-6" })}
            </div>
            <div className="ml-4">
                <p className="text-sm font-medium text-gray-500 truncate">{title}</p>
                <p className="text-2xl font-semibold text-gray-900">{value}</p>
            </div>
        </div>
    );
};

export default StatCard;