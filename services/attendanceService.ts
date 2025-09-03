import type { AttendanceRecord, EmployeeStatus } from '../types';

/**
 * =======================================================================================
 * CATATAN PENTING UNTUK PENGEMBANG
 * =======================================================================================
 *
 * Memanggil alamat IP perangkat di jaringan lokal (seperti http://192.168.1.201)
 * secara langsung dari aplikasi web yang berjalan di browser TIDAK MUNGKIN dilakukan
 * karena kebijakan keamanan browser yang disebut Same-Origin Policy (SOP) dan
 * Cross-Origin Resource Sharing (CORS).
 *
 * Solusi Nyata:
 * Anda memerlukan layanan backend (misalnya, dibuat dengan Node.js, Python, atau Go)
 * yang berjalan di jaringan lokal yang sama dengan mesin absensi.
 *
 * Alur Kerja yang Benar:
 * 1. Aplikasi React (Frontend) ini mengirim permintaan ke layanan backend Anda.
 *    (misalnya, POST /api/sync-attendance dengan body { ip: '192.168.1.201' })
 * 2. Layanan Backend Anda menerima permintaan ini.
 * 3. Layanan Backend kemudian membuat koneksi ke mesin absensi di alamat IP-nya.
 * 4. Layanan Backend mengambil data, memformatnya jika perlu, dan mengirimkannya
 *    kembali ke aplikasi React sebagai respons.
 *
 * Fungsi di bawah ini MENIMULASIKAN proses ini dengan mengembalikan data palsu
 * setelah jeda waktu untuk meniru permintaan jaringan.
 *
 * =======================================================================================
 */

const MOCK_EMPLOYEES = [
    { id: '1001', name: 'Budi Santoso', departemen: 'Teknologi Informasi' },
    { id: '1002', name: 'Citra Lestari', departemen: 'Sumber Daya Manusia' },
    { id: '1003', name: 'Doni Firmansyah', departemen: 'Pemasaran' },
    { id: '1004', name: 'Eka Putri', departemen: 'Keuangan' },
    { id: '1005', name: 'Fajar Nugraha', departemen: 'Operasional' },
    { id: '1006', name: 'Gita Amelia', departemen: 'Teknologi Informasi' },
    { id: '1007', name: 'Hendra Wijaya', departemen: 'Pemasaran' },
    { id: '1008', name: 'Indah Permata', departemen: 'Sumber Daya Manusia' },
    { id: '1009', name: 'Joko Susilo', departemen: 'Operasional' },
    { id: '1010', name: 'Kartika Sari', departemen: 'Keuangan' },
];

const generateMockData = (): AttendanceRecord[] => {
    const today = new Date();
    const todayString = today.toLocaleDateString('id-ID', { year: 'numeric', month: 'long', day: 'numeric'});

    return MOCK_EMPLOYEES.map((employee, index): AttendanceRecord => {
        let status: EmployeeStatus;
        const randomStatus = Math.random();

        if (randomStatus < 0.1) {
            status = 'Absen';
        } else if (randomStatus < 0.3) {
            status = 'Terlambat';
        } else if (randomStatus < 0.5) {
            status = 'Pulang Cepat';
        } else {
            status = 'Hadir';
        }

        const checkInHour = 7 + Math.floor(Math.random() * 2); // 07:00 - 08:xx
        const checkInMinute = Math.floor(Math.random() * 60);
        const eventTime = new Date();
        eventTime.setHours(checkInHour, checkInMinute, 0);

        const tglWaktu = status === 'Absen' 
            ? todayString 
            : `${todayString} ${eventTime.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' })}`;

        return {
            id: (index + 1).toString(),
            departemen: employee.departemen,
            nama: employee.name,
            noId: employee.id,
            tglWaktu: tglWaktu,
            status: status,
            lokasiId: `LOK${Math.floor(1 + Math.random() * 3)}`,
            noPin: employee.id, // Using ID as PIN for mock data
            kodeVerifikasi: Math.floor(Math.random() * 2).toString(), // '0' or '1'
            noKartu: (1000000 + Math.floor(Math.random() * 9000000)).toString(),
        };
    }).sort((a,b) => a.nama.localeCompare(b.nama));
};


export const fetchAttendanceData = async (ipAddress: string): Promise<AttendanceRecord[]> => {
    console.log(`Simulasi pengambilan data dari mesin absensi di ${ipAddress}...`);

    // Validasi sederhana untuk format IP
    const ipRegex = /^(?:[0-9]{1,3}\.){3}[0-9]{1,3}$/;
    if (!ipRegex.test(ipAddress)) {
        throw new Error('Format alamat IP tidak valid.');
    }

    // Simulasi penundaan jaringan
    await new Promise(resolve => setTimeout(resolve, 1500));

    // Simulasi kemungkinan error koneksi
    if (ipAddress === '192.168.1.100') {
        console.error('Simulasi Error: Gagal terhubung ke mesin absensi.');
        throw new Error('Gagal terhubung ke mesin absensi. Pastikan alamat IP benar dan mesin terhubung ke jaringan.');
    }

    console.log('Simulasi Berhasil: Data diterima dari mesin absensi.');
    return generateMockData();
};