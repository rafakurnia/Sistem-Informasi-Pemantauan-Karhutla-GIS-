// File: src/app/data/page.js
// Halaman Data & Statistik Karhutla — data dari Supabase

import DataRekapKonten from "./DataRekapKonten";
import { createPublicClient } from "@/lib/supabase/public";
import { ambilRekapStatistik } from "@/queries/rekap";

export const metadata = {
  title: "Data & Statistik Karhutla | SIGAPI",
  description:
    "Rekapitulasi dan statistik kejadian kebakaran hutan dan lahan terverifikasi per wilayah di Indonesia.",
};

export default async function DataPage() {
  const supabase = createPublicClient();

  // 1. Ambil rekap statistik (total, perlu verifikasi, ditangani, selesai, jumlah petugas, wilayah)
  const rekap = await ambilRekapStatistik();

  // 2. Ambil semua laporan terverifikasi/ditangani/selesai untuk tabel daftar kejadian
  const { data: laporan, error: laporanError } = await supabase
    .from("laporan")
    .select(`
      id,
      latitude,
      longitude,
      waktu_kejadian,
      deskripsi,
      status,
      created_at,
      wilayah:wilayah_id (
        id,
        nama_wilayah,
        kode_wilayah
      )
    `)
    .in("status", ["terverifikasi", "ditangani", "selesai"])
    .order("waktu_kejadian", { ascending: false })
    .limit(100);

  // 3. Ambil data wilayah untuk sebaran hotspot per wilayah
  const { data: hotspotPerWilayah } = await supabase
    .from("laporan")
    .select("wilayah:wilayah_id(id, nama_wilayah, kode_wilayah)")
    .in("status", ["terverifikasi", "ditangani", "selesai"]);

  // Hitung jumlah hotspot per wilayah
  const wilayahCount = {};
  (hotspotPerWilayah || []).forEach((l) => {
    if (!l.wilayah) return;
    const key = l.wilayah.id;
    if (!wilayahCount[key]) {
      wilayahCount[key] = {
        id: `hotspot-${key}`,
        wilayah: l.wilayah.nama_wilayah,
        provinsi: l.wilayah.kode_wilayah || "",
        jumlah: 0,
      };
    }
    wilayahCount[key].jumlah++;
  });

  const hotspotPerWilayahList = Object.values(wilayahCount)
    .sort((a, b) => b.jumlah - a.jumlah)
    .slice(0, 6);

  // 4. Susun tren bulanan dari data laporan nyata
  const trenMap = {};
  const BULAN = ["Jan","Feb","Mar","Apr","Mei","Jun","Jul","Agu","Sep","Okt","Nov","Des"];
  (laporan || []).forEach((l) => {
    const tgl = new Date(l.waktu_kejadian || l.created_at);
    const key = `${tgl.getFullYear()}-${tgl.getMonth()}`;
    const label = `${BULAN[tgl.getMonth()]} ${tgl.getFullYear()}`;
    if (!trenMap[key]) trenMap[key] = { label, hotspot: 0, laporan: 0, _sort: tgl.getFullYear() * 100 + tgl.getMonth() };
    trenMap[key].hotspot++;
    trenMap[key].laporan++;
  });
  const trenHotspotBulanan = Object.values(trenMap)
    .sort((a, b) => a._sort - b._sort)
    .slice(-7)
    .map(({ label, hotspot, laporan }) => ({ label, hotspot, laporan }));

  // 5. Susun daftar kejadian untuk tabel
  const daftarKejadian = (laporan || []).map((l) => ({
    id: l.id,
    tanggal: l.waktu_kejadian || l.created_at,
    wilayah: l.wilayah?.nama_wilayah || "Wilayah tidak terdaftar",
    koordinat: l.latitude && l.longitude
      ? `${Number(l.latitude).toFixed(4)}, ${Number(l.longitude).toFixed(4)}`
      : "-",
    luasHa: 0, // kolom luas belum ada di schema, default 0
    status: l.status,
  }));

  // 6. Susun struktur data untuk komponen
  const data = {
    terakhirDiperbarui: new Date().toISOString(),
    ringkasan: {
      totalKejadian: rekap.totalSemua,
      terverifikasi: rekap.totalKejadian - rekap.dalamPenanganan - rekap.selesaiDitangani,
      dalamPenanganan: rekap.dalamPenanganan,
      selesaiDitangani: rekap.selesaiDitangani,
      totalLuasHa: 0,
      jumlahWilayahTerdampak: hotspotPerWilayahList.length,
    },
    hotspotAktif: {
      total: rekap.dalamPenanganan + (rekap.totalKejadian - rekap.dalamPenanganan - rekap.selesaiDitangani),
      tingkatKepercayaan: {
        tinggi: Math.round(rekap.selesaiDitangani * 0.3),
        sedang: rekap.dalamPenanganan,
        rendah: rekap.perluVerifikasi,
      },
    },
    hotspotPerWilayah: hotspotPerWilayahList,
    trenHotspotBulanan: trenHotspotBulanan.length > 0 ? trenHotspotBulanan : [
      { label: "Belum ada data", hotspot: 0, laporan: 0 },
    ],
    daftarKejadian,
  };

  return (
    <DataRekapKonten
      data={data}
      error={laporanError ? laporanError.message : null}
    />
  );
}
