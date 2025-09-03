import React from 'react';
import type { EmployeeStatus } from '../types';

interface AttendanceChartProps {
  data: Record<EmployeeStatus, number>;
  isLoading: boolean;
}

const getStatusColor = (status: EmployeeStatus): string => {
    switch (status) {
        case 'Hadir': return 'bg-green-500';
        case 'Terlambat': return 'bg-yellow-500';
        case 'Absen': return 'bg-red-500';
        case 'Pulang Cepat': return 'bg-blue-500';
        default: return 'bg-gray-500';
    }
};

const ChartSkeleton: React.FC = () => (
    <div className="flex justify-around items-end h-64 border-b border-gray-200 animate-pulse px-4">
        {[75, 50, 25, 60].map((height, i) => (
            <div key={i} className="w-1/5 flex flex-col items-center justify-end">
                <div className="w-full bg-gray-300 rounded-t-md" style={{ height: `${height}%` }}></div>
                <div className="h-4 mt-2 w-12 bg-gray-300 rounded"></div>
            </div>
        ))}
    </div>
);


const AttendanceChart: React.FC<AttendanceChartProps> = ({ data, isLoading }) => {
    const total = Object.values(data).reduce((sum, count) => sum + count, 0);
    const maxCount = total > 0 ? Math.max(...Object.values(data)) : 1;

    const chartData = Object.entries(data) as [EmployeeStatus, number][];

    return (
        <div className="bg-white p-6 rounded-lg shadow-md">
            <h3 className="text-lg font-semibold text-gray-700 mb-4">Ringkasan Status Karyawan</h3>
            {isLoading ? <ChartSkeleton /> : (
                <div className="flex justify-around items-end h-64 border-b border-gray-200 px-2 sm:px-4 text-center">
                    {chartData.map(([status, count]) => {
                         const barHeight = total > 0 ? (count / maxCount) * 100 : 0;
                         return (
                            <div key={status} className="w-1/5 flex flex-col items-center justify-end h-full">
                                <p className="text-sm font-bold text-gray-700 mb-1">{count}</p>
                                <div
                                    className={`w-1/2 md:w-2/5 rounded-t-md transition-all duration-500 ease-out ${getStatusColor(status)}`}
                                    style={{ height: `${barHeight}%` }}
                                    title={`${status}: ${count} karyawan`}
                                ></div>
                                <p className="text-xs text-gray-500 mt-2 whitespace-nowrap">{status}</p>
                            </div>
                         )
                    })}
                </div>
            )}
        </div>
    );
};

export default AttendanceChart;
