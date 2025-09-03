export type EmployeeStatus = 'Hadir' | 'Terlambat' | 'Absen' | 'Pulang Cepat';

export interface AttendanceRecord {
  id: string;
  departemen: string;
  nama: string;
  noId: string;
  tglWaktu: string;
  status: EmployeeStatus;
  lokasiId: string;
  noPin: string;
  kodeVerifikasi: string;
  noKartu: string;
}
