import React from 'react';
import type { AttendanceRecord } from '../types';

interface AttendanceTableProps {
  records: AttendanceRecord[];
  isLoading: boolean;
}

const StatusBadge: React.FC<{ status: string }> = ({ status }) => {
    const baseClasses = "px-2.5 py-0.5 inline-flex text-xs leading-5 font-semibold rounded-full";
    let colorClasses = "";

    switch (status) {
        case 'Hadir':
            colorClasses = "bg-green-100 text-green-800";
            break;
        case 'Terlambat':
            colorClasses = "bg-yellow-100 text-yellow-800";
            break;
        case 'Absen':
            colorClasses = "bg-red-100 text-red-800";
            break;
        case 'Pulang Cepat':
            colorClasses = "bg-blue-100 text-blue-800";
            break;
        default:
            colorClasses = "bg-gray-100 text-gray-800";
    }

    return <span className={`${baseClasses} ${colorClasses}`}>{status}</span>;
};


const TableSkeleton: React.FC = () => (
    <>
        {[...Array(8)].map((_, i) => (
            <tr key={i} className={i % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                <td className="px-6 py-4 whitespace-nowrap"><div className="h-4 bg-gray-200 rounded animate-pulse w-3/4"></div></td>
                <td className="px-6 py-4 whitespace-nowrap"><div className="h-4 bg-gray-200 rounded animate-pulse w-full"></div></td>
                <td className="px-6 py-4 whitespace-nowrap"><div className="h-4 bg-gray-200 rounded animate-pulse w-1/2"></div></td>
                <td className="px-6 py-4 whitespace-nowrap"><div className="h-4 bg-gray-200 rounded animate-pulse w-full"></div></td>
                <td className="px-6 py-4 whitespace-nowrap"><div className="h-6 w-20 bg-gray-200 rounded-full animate-pulse"></div></td>
                <td className="px-6 py-4 whitespace-nowrap"><div className="h-4 bg-gray-200 rounded animate-pulse w-1/4"></div></td>
                <td className="px-6 py-4 whitespace-nowrap"><div className="h-4 bg-gray-200 rounded animate-pulse w-1/4"></div></td>
                <td className="px-6 py-4 whitespace-nowrap"><div className="h-4 bg-gray-200 rounded animate-pulse w-1/4"></div></td>
                <td className="px-6 py-4 whitespace-nowrap"><div className="h-4 bg-gray-200 rounded animate-pulse w-3/4"></div></td>
            </tr>
        ))}
    </>
);

const AttendanceTable: React.FC<AttendanceTableProps> = ({ records, isLoading }) => {
  return (
    <div className="align-middle inline-block min-w-full">
        <div className="shadow overflow-x-auto border-b border-gray-200 sm:rounded-lg">
            <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                    <tr>
                        <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Departemen</th>
                        <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Nama</th>
                        <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">No. ID</th>
                        <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Tgl/Waktu</th>
                        <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                        <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Lokasi ID</th>
                        <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">No. PIN</th>
                        <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Kode Verifikasi</th>
                        <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">No. Kartu</th>
                    </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                    {isLoading ? <TableSkeleton /> : (
                        records.length > 0 ? (
                            records.map((record, index) => (
                                <tr key={record.id} className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{record.departemen}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{record.nama}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{record.noId}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{record.tglWaktu}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                        <StatusBadge status={record.status} />
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{record.lokasiId}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{record.noPin}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{record.kodeVerifikasi}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{record.noKartu}</td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan={9} className="px-6 py-12 text-center text-gray-500">
                                    <p className="text-lg">Tidak ada data untuk ditampilkan.</p>
                                    <p className="text-sm">Silakan sinkronkan data dari mesin absensi atau impor file CSV.</p>
                                </td>
                            </tr>
                        )
                    )}
                </tbody>
            </table>
        </div>
    </div>
  );
};

export default AttendanceTable;