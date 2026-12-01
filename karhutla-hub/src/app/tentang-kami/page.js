import Link from "next/link";
import {
  ArrowRight,
  Camera,
  CheckCircle2,
  ClipboardCheck,
  Database,
  Flame,
  LockKeyhole,
  Mail,
  MapPinned,
  Phone,
  ShieldCheck,
  Users,
} from "lucide-react";
import Badge from "@/components/ui/Badge";
import { buttonVariants } from "@/components/ui/Button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/Card";
import { STATUS_LAPORAN, STATUS_LAPORAN_LABEL } from "@/lib/constants/status";

export const metadata = {
  title: "Tentang Kami | SIGAPI",
  description:
    "Profil Sistem Informasi Pemantauan Karhutla (SIGAPI), alur pelaporan dan verifikasi kejadian, serta tim pengembang.",
};

// TODO: ganti dengan query asli dari Rafa
const PROFIL_SISTEM_TIRUAN = {
  nama: "SIGAPI (Sistem Informasi Pemantauan Karhutla)",
  deskripsi:
    "Platform pemantauan kebakaran hutan dan lahan berbasis Sistem Informasi Geografis (GIS) yang menghubungkan laporan masyarakat, verifikasi petugas lapangan, dan publikasi data terbuka secara terintegrasi.",
  cakupan: [
    {
      judul: "Pemetaan Sebaran Terverifikasi",
      keterangan:
        "Menampilkan hanya kejadian yang telah lolos verifikasi petugas pada peta interaktif publik.",
      icon: MapPinned,
    },
    {
      judul: "Pelaporan Partisipatif",
      keterangan:
        "Memudahkan warga mengirim titik koordinat, wilayah, waktu kejadian, serta foto bukti lapangan.",
      icon: Camera,
    },
    {
      judul: "Rekapitulasi & Transparansi",
      keterangan:
        "Menyajikan statistik agregat per wilayah dan perkembangan status penanganan secara berkala.",
      icon: Database,
    },
  ],
};

// TODO: ganti dengan query asli dari Rafa
const TIM_PENGEMBANG_TIRUAN = [
  {
    nama: "Rafa",
    peran: "Backend Engineer & Project Manager",
    tanggungJawab:
      "Perancangan skema basis data Supabase, kebijakan Row Level Security (RLS), autentikasi, server actions, serta query rekapitulasi.",
    badge: "Backend & PM",
    variant: "info",
  },
  {
    nama: "Sabar",
    peran: "Frontend GIS, Pelapor & Petugas",
    tanggungJawab:
      "Implementasi peta interaktif Leaflet, halaman detail kejadian publik, alur form pelaporan warga, dan panel tindak lanjut petugas.",
    badge: "GIS & Operasional",
    variant: "success",
  },
  {
    nama: "Yujin",
    peran: "Frontend Admin, Sistem UI & Halaman Publik",
    tanggungJawab:
      "Perancangan komponen antarmuka terpadu, tata letak navigasi dan footer, dasbor rekapitulasi admin, serta halaman informasi publik.",
    badge: "UI & Publik",
    variant: "warning",
  },
];

const ALUR_PELAPORAN = [
  {
    langkah: "01",
    judul: "Laporan Dikirim",
    kode: "laporan_dikirim",
    status: "Laporan diterima sistem",
    variant: "neutral",
    icon: Camera,
    deskripsi:
      "Pelapor mengirim koordinat, wilayah, waktu, deskripsi kejadian, dan foto pendukung melalui formulir SIGAPI.",
  },
  {
    langkah: "02",
    judul: "Menunggu Verifikasi",
    kode: STATUS_LAPORAN.MENUNGGU_VERIFIKASI,
    status: STATUS_LAPORAN_LABEL[STATUS_LAPORAN.MENUNGGU_VERIFIKASI],
    variant: "warning",
    icon: ClipboardCheck,
    deskripsi:
      "Laporan masuk antrean petugas untuk diperiksa kelengkapan informasi, koordinat, waktu, dan bukti foto.",
  },
  {
    langkah: "03",
    judul: "Terverifikasi",
    kode: STATUS_LAPORAN.TERVERIFIKASI,
    status: STATUS_LAPORAN_LABEL[STATUS_LAPORAN.TERVERIFIKASI],
    variant: "success",
    icon: MapPinned,
    deskripsi:
      "Petugas menyatakan laporan valid. Informasi kejadian dapat ditampilkan pada peta dan statistik publik tanpa identitas pelapor.",
  },
  {
    langkah: "04",
    judul: "Ditangani",
    kode: STATUS_LAPORAN.DITANGANI,
    status: STATUS_LAPORAN_LABEL[STATUS_LAPORAN.DITANGANI],
    variant: "danger",
    icon: Flame,
    deskripsi:
      "Tim lapangan mencatat tindakan pemadaman, perkembangan situasi, dan kebutuhan dukungan di lokasi kejadian.",
  },
  {
    langkah: "05",
    judul: "Selesai",
    kode: STATUS_LAPORAN.SELESAI,
    status: STATUS_LAPORAN_LABEL[STATUS_LAPORAN.SELESAI],
    variant: "success",
    icon: CheckCircle2,
    deskripsi:
      "Penanganan ditutup setelah kondisi dinyatakan terkendali dan petugas mengunggah bukti penyelesaian.",
  },
];

export default function TentangKamiPage() {
  return (
    <main className="flex-1 bg-[#f3f6f2] px-4 py-8 text-[#18372e] sm:px-6 sm:py-10">
      <div className="mx-auto w-full max-w-6xl space-y-10">
        <header className="space-y-4 border-b border-[#dce5dd] pb-8">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="success">Profil Sistem</Badge>
            <Badge variant="neutral">Sistem Informasi Geografis</Badge>
          </div>
          <h1 className="m-0 text-2xl font-bold tracking-tight text-[#18372e] sm:text-4xl">
            {PROFIL_SISTEM_TIRUAN.nama}
          </h1>
          <p className="m-0 max-w-3xl text-sm leading-6 text-[#52665a] sm:text-base sm:leading-7">
            {PROFIL_SISTEM_TIRUAN.deskripsi}
          </p>

          <div className="flex flex-wrap gap-3 pt-1">
            <Link className={buttonVariants({ variant: "primary" })} href="/">
              Lihat Peta Interaktif
              <ArrowRight aria-hidden="true" className="size-4" />
            </Link>
            <Link
              className={buttonVariants({ variant: "secondary" })}
              href="/dashboard/pelapor"
            >
              Buat Laporan Kejadian
            </Link>
            <Link
              className={buttonVariants({ variant: "secondary" })}
              href="/data"
            >
              Lihat Data &amp; Statistik
            </Link>
          </div>
        </header>

        <section aria-labelledby="profil-pilar-heading" className="space-y-4">
          <div>
            <h2
              className="m-0 text-xl font-bold text-[#18372e]"
              id="profil-pilar-heading"
            >
              Fokus Utama Platform
            </h2>
            <p className="m-0 mt-1 text-sm text-[#64776f]">
              Tiga pilar layanan informasi yang dibangun untuk mendukung
              pemantauan dan mitigasi karhutla.
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            {PROFIL_SISTEM_TIRUAN.cakupan.map((item) => {
              const Icon = item.icon;
              return (
                <Card key={item.judul}>
                  <CardContent className="space-y-3 p-5">
                    <span className="inline-flex size-10 items-center justify-center rounded-sm bg-[#e8eee8] text-[#174a3a]">
                      <Icon aria-hidden="true" className="size-5" />
                    </span>
                    <h3 className="m-0 text-base font-semibold text-[#18372e]">
                      {item.judul}
                    </h3>
                    <p className="m-0 text-sm leading-6 text-[#52665a]">
                      {item.keterangan}
                    </p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </section>

        <section aria-labelledby="alur-pelaporan-heading" className="space-y-4">
          <div>
            <p className="m-0 text-xs font-semibold uppercase tracking-wider text-[#174a3a]">
              Mekanisme Kerja
            </p>
            <h2
              className="m-0 mt-1 text-xl font-bold text-[#18372e]"
              id="alur-pelaporan-heading"
            >
              Alur Pelaporan &amp; Penanganan Kejadian
            </h2>
            <p className="m-0 mt-1 max-w-2xl text-sm text-[#64776f]">
              Setiap laporan melalui tahapan verifikasi terstruktur untuk
              memastikan akurasi informasi sebelum dipublikasikan ke masyarakat.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {ALUR_PELAPORAN.map((tahap) => {
              const Icon = tahap.icon;
              return (
                <Card
                  className="relative flex flex-col justify-between"
                  key={tahap.langkah}
                >
                  {tahap.langkah !== "05" ? (
                    <ArrowRight
                      aria-hidden="true"
                      className="absolute -right-3.5 top-7 z-10 hidden size-6 rounded-full bg-[#f3f6f2] p-1 text-[#78907f] lg:block"
                    />
                  ) : null}
                  <CardHeader className="space-y-2 border-b-0 pb-2">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-bold tracking-wider text-[#174a3a]">
                        TAHAP {tahap.langkah}
                      </span>
                      <span className="inline-flex size-8 items-center justify-center rounded-sm bg-[#e8eee8] text-[#174a3a]">
                        <Icon aria-hidden="true" className="size-4" />
                      </span>
                    </div>
                    <CardTitle className="text-base">{tahap.judul}</CardTitle>
                  </CardHeader>
                  <CardContent className="flex flex-1 flex-col justify-between gap-3 pt-1">
                    <p className="m-0 text-xs leading-5 text-[#52665a]">
                      {tahap.deskripsi}
                    </p>
                    <div>
                      <Badge className="max-w-full whitespace-normal text-left leading-4" variant={tahap.variant}>
                        {tahap.status}
                      </Badge>
                      <p className="m-0 mt-2 break-all font-mono text-[10px] text-[#75877f]">
                        {tahap.kode}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </section>

        <section aria-label="Komitmen keamanan dan privasi">
          <Card className="bg-[#f9fbf8]">
            <CardContent className="grid gap-5 p-5 sm:grid-cols-2 sm:p-6">
              <div className="flex items-start gap-3">
                <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-sm bg-[#e8eee8] text-[#174a3a]">
                  <LockKeyhole aria-hidden="true" className="size-5" />
                </span>
                <div className="space-y-1">
                  <h3 className="m-0 text-sm font-semibold text-[#18372e]">
                    Perlindungan Identitas Pelapor
                  </h3>
                  <p className="m-0 text-xs leading-5 text-[#52665a] sm:text-sm sm:leading-6">
                    Data publik pada peta, daftar kejadian, dan statistik tidak
                    pernah menampilkan nama maupun nomor telepon pelapor.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-sm bg-[#e8eee8] text-[#174a3a]">
                  <ShieldCheck aria-hidden="true" className="size-5" />
                </span>
                <div className="space-y-1">
                  <h3 className="m-0 text-sm font-semibold text-[#18372e]">
                    Validasi Data Berlapis
                  </h3>
                  <p className="m-0 text-xs leading-5 text-[#52665a] sm:text-sm sm:leading-6">
                    Setiap perpindahan status diperiksa di server dan dicatat ke
                    dalam log audit sehingga riwayat penanganan dapat ditelusuri.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        <section aria-labelledby="kontak-simulasi-heading">
          <Card className="border-[#e8d7b4] bg-[#fffcf5]">
            <CardHeader className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
              <div className="space-y-1">
                <CardTitle className="flex items-center gap-2 text-lg" id="kontak-simulasi-heading">
                  <Phone aria-hidden="true" className="size-5 text-[#8a5b11]" />
                  Kontak Darurat &amp; Pengaduan
                </CardTitle>
                <CardDescription className="max-w-2xl">
                  Kanal berikut hanya simulasi untuk keperluan presentasi dan
                  tidak dipantau sebagai layanan resmi.
                </CardDescription>
              </div>
              <Badge variant="warning">DATA SIMULASI</Badge>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-3 sm:grid-cols-2">
                <a
                  className="flex min-h-16 items-center gap-3 rounded-sm border border-[#e7ece8] bg-white p-4 transition-colors hover:border-[#bfd1c3] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#174a3a]"
                  href="tel:+622155502026"
                >
                  <Phone aria-hidden="true" className="size-5 shrink-0 text-[#174a3a]" />
                  <span>
                    <span className="block text-xs text-[#64776f]">Hotline simulasi</span>
                    <span className="block text-sm font-semibold text-[#18372e]">
                      (021) 5550-2026
                    </span>
                  </span>
                </a>
                <a
                  className="flex min-h-16 items-center gap-3 rounded-sm border border-[#e7ece8] bg-white p-4 transition-colors hover:border-[#bfd1c3] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#174a3a]"
                  href="mailto:pengaduan@sigapi.example"
                >
                  <Mail aria-hidden="true" className="size-5 shrink-0 text-[#174a3a]" />
                  <span className="min-w-0">
                    <span className="block text-xs text-[#64776f]">Email pengaduan simulasi</span>
                    <span className="block break-all text-sm font-semibold text-[#18372e]">
                      pengaduan@sigapi.example
                    </span>
                  </span>
                </a>
              </div>
              <p className="m-0 text-xs leading-5 text-[#79500b]">
                Untuk keadaan darurat nyata, hubungi layanan resmi setempat
                (112 bila tersedia). Jangan mengandalkan nomor simulasi pada
                halaman ini.
              </p>
            </CardContent>
          </Card>
        </section>

        <section aria-labelledby="tim-pengembang-heading" className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2
                className="m-0 flex items-center gap-2 text-xl font-bold text-[#18372e]"
                id="tim-pengembang-heading"
              >
                <Users aria-hidden="true" className="size-5 text-[#174a3a]" />
                Tim Pengembang
              </h2>
              <p className="m-0 mt-1 text-sm text-[#64776f]">
                Kolaborasi pengembangan sistem informasi geografis untuk mata
                kuliah Pemrograman Web Semester 5.
              </p>
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            {TIM_PENGEMBANG_TIRUAN.map((anggota) => (
              <Card key={anggota.nama}>
                <CardHeader className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <CardTitle>{anggota.nama}</CardTitle>
                    <Badge variant={anggota.variant}>{anggota.badge}</Badge>
                  </div>
                  <CardDescription className="m-0 font-medium text-[#40574d]">
                    {anggota.peran}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="m-0 text-sm leading-6 text-[#52665a]">
                    {anggota.tanggungJawab}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}

