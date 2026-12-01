import PublikasiKonten from "./PublikasiKonten";

export const metadata = {
  title: "Publikasi & Pedoman | SIGAPI",
  description:
    "Kumpulan dokumen resmi, laporan tahunan pemantauan karhutla, SOP penanganan, dan pedoman mitigasi kebakaran hutan dan lahan.",
};

// TODO: ganti dengan query asli dari Rafa
const DOKUMEN_PUBLIKASI_TIRUAN = [
  {
    id: "pub-1",
    judul: "Laporan Tahunan Pemantauan Karhutla Nasional 2026",
    kategori: "Laporan Tahunan",
    tahun: "2026",
    nomorDokumen: "LAP-SIGAPI/2026/01",
    tanggalTerbit: "2026-11-15T09:00:00+07:00",
    ukuranBerkas: "4,2 MB • PDF",
    halaman: 64,
    unggulan: true,
    ringkasan:
      "Evaluasi komprehensif sebaran titik panas, respons waktu verifikasi petugas, serta rekapitulasi luasan lahan terdampak sepanjang tahun 2026.",
  },
  {
    id: "pub-2",
    judul: "Pedoman Mitigasi & Pencegahan Kebakaran Lahan Gambut",
    kategori: "Pedoman Mitigasi",
    tahun: "2026",
    nomorDokumen: "PED-MIT/2026/04",
    tanggalTerbit: "2026-09-20T10:00:00+07:00",
    ukuranBerkas: "2,8 MB • PDF",
    halaman: 42,
    unggulan: false,
    ringkasan:
      "Panduan teknis pemantauan tinggi muka air tanah, sekat kanal, dan keterlibatan Masyarakat Peduli Api (MPA) dalam pencegahan dini.",
  },
  {
    id: "pub-3",
    judul: "SOP Verifikasi Lapangan & Pelaporan Kejadian SIGAPI",
    kategori: "SOP Penanganan",
    tahun: "2026",
    nomorDokumen: "SOP-VER/2026/02",
    tanggalTerbit: "2026-08-11T13:30:00+07:00",
    ukuranBerkas: "1,5 MB • PDF",
    halaman: 28,
    unggulan: false,
    ringkasan:
      "Standar operasional prosedur bagi petugas lapangan dalam memvalidasi koordinat laporan masyarakat, pencatatan tindak lanjut, dan unggah bukti.",
  },
  {
    id: "pub-4",
    judul: "Panduan Penggunaan Peta GIS Publik & Pelaporan Warga",
    kategori: "Pedoman Mitigasi",
    tahun: "2026",
    nomorDokumen: "PND-GIS/2026/03",
    tanggalTerbit: "2026-07-05T08:00:00+07:00",
    ukuranBerkas: "1,9 MB • PDF",
    halaman: 24,
    unggulan: false,
    ringkasan:
      "Petunjuk langkah demi langkah membaca legenda peta publik SIGAPI, memfilter wilayah rawan, dan mengirimkan laporan kebakaran disertai foto.",
  },
  {
    id: "pub-5",
    judul: "Buletin Analisis Musim Kemarau & Indeks Risiko Karhutla Q3",
    kategori: "Kajian & Buletin",
    tahun: "2026",
    nomorDokumen: "BUL-KJM/2026/03",
    tanggalTerbit: "2026-10-02T11:00:00+07:00",
    ukuranBerkas: "3,1 MB • PDF",
    halaman: 36,
    unggulan: false,
    ringkasan:
      "Analisis spasial kerentanan lahan pada kuartal ketiga tahun 2026 di wilayah prioritas Sumatra dan Kalimantan berdasarkan histori kejadian.",
  },
  {
    id: "pub-6",
    judul: "Laporan Tahunan Evaluasi Penanganan Karhutla 2025",
    kategori: "Laporan Tahunan",
    tahun: "2025",
    nomorDokumen: "LAP-SIGAPI/2025/12",
    tanggalTerbit: "2025-12-22T14:00:00+07:00",
    ukuranBerkas: "3,8 MB • PDF",
    halaman: 58,
    unggulan: false,
    ringkasan:
      "Arsip laporan tahunan 2025 mencakup capaian pemadaman terpadu, daftar wilayah prioritas pemulihan, dan rekomendasi kebijakan musim berikutnya.",
  },
];

export default function PublikasiPage() {
  return <PublikasiKonten dokumen={DOKUMEN_PUBLIKASI_TIRUAN} />;
}

