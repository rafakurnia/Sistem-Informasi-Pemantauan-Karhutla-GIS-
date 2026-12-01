import DataRekapKonten from "./DataRekapKonten";
import { STATUS_LAPORAN } from "@/lib/constants/status";

export const metadata = {
  title: "Data & Statistik Karhutla | SIGAPI",
  description:
    "Rekapitulasi dan statistik kejadian kebakaran hutan dan lahan terverifikasi per wilayah di Indonesia.",
};

// TODO: ganti dengan query asli dari Rafa
const DATA_REKAP_TIRUAN = {
  terakhirDiperbarui: "2026-11-30T10:30:00+07:00",
  ringkasan: {
    totalKejadian: 148,
    terverifikasi: 22,
    dalamPenanganan: 31,
    selesaiDitangani: 95,
    totalLuasHa: 1842.6,
    jumlahWilayahTerdampak: 8,
  },
  hotspotAktif: {
    total: 26,
    tingkatKepercayaan: {
      rendah: 7,
      sedang: 12,
      tinggi: 7,
    },
  },
  hotspotPerWilayah: [
    { id: "hotspot-1", wilayah: "Kab. Kampar", provinsi: "Riau", jumlah: 8 },
    {
      id: "hotspot-2",
      wilayah: "Kab. Kapuas",
      provinsi: "Kalimantan Tengah",
      jumlah: 7,
    },
    {
      id: "hotspot-3",
      wilayah: "Kab. Ketapang",
      provinsi: "Kalimantan Barat",
      jumlah: 6,
    },
    {
      id: "hotspot-4",
      wilayah: "Kab. Ogan Komering Ilir",
      provinsi: "Sumatera Selatan",
      jumlah: 5,
    },
  ],
  trenHotspotBulanan: [
    { label: "Mei", hotspot: 14, laporan: 11 },
    { label: "Jun", hotspot: 22, laporan: 18 },
    { label: "Jul", hotspot: 31, laporan: 29 },
    { label: "Agu", hotspot: 43, laporan: 38 },
    { label: "Sep", hotspot: 36, laporan: 27 },
    { label: "Okt", hotspot: 24, laporan: 16 },
    { label: "Nov", hotspot: 17, laporan: 9 },
  ],
  daftarKejadian: [
    {
      id: "kejadian-1",
      tanggal: "2026-11-29T08:20:00+07:00",
      wilayah: "Kab. Kampar, Riau",
      koordinat: "0.3742, 101.1768",
      luasHa: 42.5,
      status: STATUS_LAPORAN.DITANGANI,
    },
    {
      id: "kejadian-2",
      tanggal: "2026-11-27T13:45:00+07:00",
      wilayah: "Kab. Kapuas, Kalimantan Tengah",
      koordinat: "-0.7893, 113.9213",
      luasHa: 36.8,
      status: STATUS_LAPORAN.TERVERIFIKASI,
    },
    {
      id: "kejadian-3",
      tanggal: "2026-11-25T10:10:00+07:00",
      wilayah: "Kab. Ogan Komering Ilir, Sumatera Selatan",
      koordinat: "-3.3194, 104.7566",
      luasHa: 28.4,
      status: STATUS_LAPORAN.SELESAI,
    },
    {
      id: "kejadian-4",
      tanggal: "2026-11-22T16:30:00+07:00",
      wilayah: "Kab. Ketapang, Kalimantan Barat",
      koordinat: "-1.6815, 110.5117",
      luasHa: 19.7,
      status: STATUS_LAPORAN.DITANGANI,
    },
    {
      id: "kejadian-5",
      tanggal: "2026-11-19T09:05:00+07:00",
      wilayah: "Kab. Muaro Jambi, Jambi",
      koordinat: "-1.5966, 103.6158",
      luasHa: 12.3,
      status: STATUS_LAPORAN.TERVERIFIKASI,
    },
    {
      id: "kejadian-6",
      tanggal: "2026-11-15T12:15:00+07:00",
      wilayah: "Kab. Tanah Laut, Kalimantan Selatan",
      koordinat: "-3.7694, 114.7790",
      luasHa: 8.6,
      status: STATUS_LAPORAN.SELESAI,
    },
    {
      id: "kejadian-7",
      tanggal: "2026-11-11T07:40:00+07:00",
      wilayah: "Kab. Siak, Riau",
      koordinat: "0.7893, 102.0181",
      luasHa: 6.4,
      status: STATUS_LAPORAN.TERVERIFIKASI,
    },
    {
      id: "kejadian-8",
      tanggal: "2026-11-08T14:55:00+07:00",
      wilayah: "Kab. Kutai Kartanegara, Kalimantan Timur",
      koordinat: "0.2348, 116.9889",
      luasHa: 4.9,
      status: STATUS_LAPORAN.SELESAI,
    },
  ],
};

export default function DataPage() {
  return <DataRekapKonten data={DATA_REKAP_TIRUAN} />;
}

