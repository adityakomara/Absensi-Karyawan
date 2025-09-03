import React, { useState, useCallback, useMemo } from 'react';
import type { AttendanceRecord, EmployeeStatus } from './types';
import { fetchAttendanceData } from './services/attendanceService';
import ConnectionManager from './components/ConnectionManager';
import AttendanceTable from './components/AttendanceTable';
import StatCard from './components/StatCard';
import AttendanceChart from './components/AttendanceChart';
import TableToolbar from './components/TableToolbar';
import { UserGroupIcon, CheckCircleIcon, XCircleIcon } from './components/Icons';

export default function App(): React.ReactElement {
  const [ipAddress, setIpAddress] = useState<string>('192.168.1.201');
  const [records, setRecords] = useState<AttendanceRecord[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [lastSync, setLastSync] = useState<Date | null>(null);

  const handleSync = useCallback(async () => {
    if (!ipAddress) {
      setError('Silakan masukkan alamat IP mesin absensi.');
      return;
    }
    setIsLoading(true);
    setError(null);
    setRecords([]);

    try {
      const data = await fetchAttendanceData(ipAddress);
      setRecords(data);
      setLastSync(new Date());
    } catch (err: unknown) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError('Terjadi kesalahan yang tidak diketahui.');
      }
      setRecords([]);
    } finally {
      setIsLoading(false);
    }
  }, [ipAddress]);

  const handleFileImport = useCallback((file: File) => {
    if (!file) return;

    setIsLoading(true);
    setError(null);
    setRecords([]);

    const reader = new FileReader();

    reader.onload = (e: ProgressEvent<FileReader>) => {
      try {
        const text = e.target?.result as string;
        if (!text) {
          throw new Error('File kosong atau tidak bisa dibaca.');
        }

        const lines = text.trim().split(/\r?\n/);
        const headerLine = lines.shift();
        if (!headerLine) {
          throw new Error('File CSV kosong.');
        }

        const expectedHeaders = ['Departemen', 'Nama', 'No.ID', 'Tgl/Waktu', 'Status', 'Lokasi ID', 'No.PIN', 'Kode Verifikasi', 'No.Kartu'];
        const actualHeaders = headerLine.split(',').map(h => h.trim().replace(/^"|"$/g, ''));

        if (JSON.stringify(expectedHeaders) !== JSON.stringify(actualHeaders)) {
          throw new Error(`Header CSV tidak cocok. Diharapkan: ${expectedHeaders.join(', ')}`);
        }
        
        const validStatuses: EmployeeStatus[] = ['Hadir', 'Terlambat', 'Absen', 'Pulang Cepat'];

        const importedRecords: AttendanceRecord[] = lines.map((line, index) => {
          if (!line.trim()) return null;

          const values = line.split(',').map(v => v.trim().replace(/^"|"$/g, ''));
          
          if (values.length !== expectedHeaders.length) {
              throw new Error(`Baris ${index + 2} memiliki jumlah kolom yang salah.`);
          }
          
          const [departemen, nama, noId, tglWaktu, status, lokasiId, noPin, kodeVerifikasi, noKartu] = values;

          if (!validStatuses.includes(status as EmployeeStatus)) {
            throw new Error(`Status tidak valid '${status}' pada baris ${index + 2}.`);
          }

          return {
            id: `${noId}-${tglWaktu}-${index}`, // Create a unique ID
            departemen,
            nama,
            noId,
            tglWaktu,
            status: status as EmployeeStatus,
            lokasiId,
            noPin,
            kodeVerifikasi,
            noKartu,
          };
        }).filter((record): record is AttendanceRecord => record !== null);

        setRecords(importedRecords);
        setLastSync(new Date());
      } catch (err: unknown) {
        if (err instanceof Error) {
          setError(err.message);
        } else {
          setError('Gagal memproses file CSV.');
        }
        setRecords([]);
      } finally {
        setIsLoading(false);
      }
    };

    reader.onerror = () => {
      setError('Gagal membaca file.');
      setRecords([]);
      setIsLoading(false);
    };

    reader.readAsText(file);
  }, []);
  
  const handleExport = useCallback(() => {
    if (records.length === 0) return;

    const headers = ['Departemen', 'Nama', 'No.ID', 'Tgl/Waktu', 'Status', 'Lokasi ID', 'No.PIN', 'Kode Verifikasi', 'No.Kartu'];
    const csvRows = [
      headers.join(','),
      ...records.map(record => [
        `"${record.departemen}"`,
        `"${record.nama}"`,
        `"${record.noId}"`,
        `"${record.tglWaktu}"`,
        `"${record.status}"`,
        `"${record.lokasiId}"`,
        `"${record.noPin}"`,
        `"${record.kodeVerifikasi}"`,
        `"${record.noKartu}"`
      ].join(','))
    ];
    
    const csvContent = csvRows.join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    const today = new Date().toISOString().slice(0, 10);
    link.setAttribute('download', `data-absensi-${today}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  }, [records]);

  const stats = useMemo(() => {
    const total = records.length;
    const present = records.filter(r => r.status === 'Hadir' || r.status === 'Terlambat' || r.status === 'Pulang Cepat').length;
    const absent = records.filter(r => r.status === 'Absen').length;
    return { total, present, absent };
  }, [records]);

  const statusCounts = useMemo(() => {
    const counts: Record<EmployeeStatus, number> = {
      'Hadir': 0,
      'Terlambat': 0,
      'Absen': 0,
      'Pulang Cepat': 0,
    };
    for (const record of records) {
      if (counts.hasOwnProperty(record.status)) {
        counts[record.status]++;
      }
    }
    return counts;
  }, [records]);

  return (
    <div className="min-h-screen bg-gray-50 text-gray-800">
      <header className="bg-white shadow-sm sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <h1 className="text-2xl font-bold text-gray-900">Dasbor Absensi Karyawan</h1>
          <p className="text-sm text-gray-500">
            {lastSync ? `Sinkronisasi terakhir pada: ${lastSync.toLocaleString('id-ID')}` : 'Belum ada data yang disinkronkan.'}
          </p>
        </div>
      </header>
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white p-6 rounded-lg shadow-md mb-8">
          <ConnectionManager
            ipAddress={ipAddress}
            setIpAddress={setIpAddress}
            onSync={handleSync}
            onFileImport={handleFileImport}
            isLoading={isLoading}
          />
        </div>
        
        {error && (
          <div className="bg-red-100 border-l-4 border-red-500 text-red-700 p-4 mb-6 rounded-md" role="alert">
            <p className="font-bold">Error</p>
            <p>{error}</p>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <StatCard title="Total Karyawan" value={isLoading ? '...' : stats.total.toString()} icon={<UserGroupIcon />} />
          <StatCard title="Hadir Hari Ini" value={isLoading ? '...' : stats.present.toString()} icon={<CheckCircleIcon />} color="text-green-500" />
          <StatCard title="Tidak Hadir" value={isLoading ? '...' : stats.absent.toString()} icon={<XCircleIcon />} color="text-red-500" />
        </div>
        
        <div className="mb-8">
          <AttendanceChart data={statusCounts} isLoading={isLoading} />
        </div>

        <div className="bg-white rounded-lg shadow-md overflow-hidden">
           <TableToolbar 
             onExport={handleExport} 
             isLoading={isLoading} 
             hasData={records.length > 0} 
           />
           <AttendanceTable records={records} isLoading={isLoading} />
        </div>
      </main>
      
      <footer className="text-center py-4 text-gray-500 text-sm">
        <p>Dibangun dengan React & Tailwind CSS. © {new Date().getFullYear()} Dasbor Absensi</p>
      </footer>
    </div>
  );
}