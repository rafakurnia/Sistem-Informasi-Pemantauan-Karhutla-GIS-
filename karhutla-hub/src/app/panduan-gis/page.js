import Link from "next/link";
import {
  ArrowRight,
  BadgeCheck,
  Camera,
  CheckCircle2,
  CircleAlert,
  Crosshair,
  Flame,
  Layers3,
  Map,
  MapPin,
  MousePointer2,
  ShieldCheck,
  ZoomIn,
} from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/Accordion";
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
  title: "Panduan Peta GIS | SIGAPI",
  description:
    "Panduan membaca peta pemantauan karhutla, menggunakan filter, dan mengirim laporan dengan koordinat serta bukti foto yang akurat.",
};

const LEGENDA_STATUS = [
  {
    status: STATUS_LAPORAN.TERVERIFIKASI,
    warna: "#dc2626",
    ikon: BadgeCheck,
    penjelasan:
      "Laporan telah diperiksa petugas dan dinyatakan valid. Status ini menunjukkan laporan terverifikasi, bukan kepastian bahwa api masih aktif saat ini.",
  },
  {
    status: STATUS_LAPORAN.DITANGANI,
    warna: "#d97706",
    ikon: Flame,
    penjelasan:
      "Petugas sedang menindaklanjuti kejadian atau melakukan penanganan di lokasi.",
  },
  {
    status: STATUS_LAPORAN.SELESAI,
    warna: "#16a34a",
    ikon: CheckCircle2,
    penjelasan:
      "Penanganan telah diselesaikan dan kondisi kejadian dilaporkan terkendali.",
  },
];

const LANGKAH_PELAPORAN = [
  {
    nomor: "1",
    judul: "Tentukan titik kejadian",
    ikon: Crosshair,
    deskripsi:
      "Aktifkan GPS atau gunakan peta untuk memilih lokasi kebakaran/asap yang tepat. Tunggu sampai akurasi lokasi membaik; jangan memakai posisi Anda jika berbeda dari titik kejadian.",
  },
  {
    nomor: "2",
    judul: "Jelaskan lokasi",
    ikon: MapPin,
    deskripsi:
      "Isi wilayah dan deskripsi yang membantu petugas menemukan titik, seperti nama jalan, desa, patokan terdekat, akses masuk, dan arah dari patokan tersebut.",
  },
  {
    nomor: "3",
    judul: "Lampirkan foto yang aman",
    ikon: Camera,
    deskripsi:
      "Unggah foto pendukung berformat JPG, PNG, atau WEBP dengan ukuran maksimal 5 MB. Ambil gambar dari jarak aman; jangan mendekati api atau menghalangi petugas.",
  },
  {
    nomor: "4",
    judul: "Periksa dan kirim laporan",
    ikon: CheckCircle2,
    deskripsi:
      "Pastikan titik, wilayah, waktu, deskripsi, dan foto sudah benar sebelum mengirim. Setelah dikirim, laporan menunggu pemeriksaan petugas dan belum langsung muncul di peta publik.",
  },
];

const PERTANYAAN_UMUM = [
  {
    pertanyaan: "Bagaimana memastikan titik koordinat sudah akurat?",
    jawaban:
      "Aktifkan layanan lokasi, tunggu akurasi GPS membaik, lalu cocokkan pin dengan patokan di sekitar kejadian. Jika memasukkan koordinat secara manual, gunakan format derajat desimal dan periksa urutan lintang lalu bujur serta tanda minusnya.",
  },
  {
    pertanyaan: "Mengapa laporan saya belum terlihat di peta publik?",
    jawaban:
      "Laporan baru berstatus menunggu verifikasi. Petugas perlu memeriksa informasi, titik lokasi, dan bukti terlebih dahulu. Laporan yang ditolak juga tidak ditampilkan di peta publik.",
  },
  {
    pertanyaan: "Apa yang dilakukan petugas saat memverifikasi laporan?",
    jawaban:
      "Petugas meninjau kelengkapan dan kewajaran informasi, termasuk lokasi dan bukti yang dilampirkan. Setelah dinyatakan valid, status laporan diperbarui dan dapat ditampilkan sesuai status publiknya.",
  },
  {
    pertanyaan: "Apakah peta menunjukkan seluruh titik api secara langsung?",
    jawaban:
      "Peta publik menampilkan laporan kejadian yang telah diverifikasi beserta status penanganannya. Lapisan OpenStreetMap berfungsi sebagai peta dasar, bukan citra satelit atau sensor pendeteksi api; waktu pembaruan informasi mengikuti data yang tersedia.",
  },
];

export default function PanduanGisPage() {
  return (
    <main className="flex-1 bg-[#f3f6f2] px-4 py-8 text-[#18372e] sm:px-6 sm:py-10">
      <div className="mx-auto w-full max-w-6xl space-y-8">
        <header className="space-y-4 border-b border-[#dce5dd] pb-7">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="success">Pusat Bantuan</Badge>
            <Badge variant="neutral">Peta &amp; Pelaporan</Badge>
          </div>
          <h1 className="m-0 text-2xl font-bold tracking-tight text-[#18372e] sm:text-4xl">
            Panduan Peta GIS Karhutla
          </h1>
          <p className="m-0 max-w-3xl text-sm leading-6 text-[#52665a] sm:text-base sm:leading-7">
            Kenali arti penanda kejadian, gunakan peta untuk memahami lokasi,
            dan kirim laporan yang jelas agar petugas dapat memeriksanya.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link className={buttonVariants({ variant: "primary" })} href="/">
              Buka Peta Utama
              <ArrowRight aria-hidden="true" className="size-4" />
            </Link>
            <Link
              className={buttonVariants({ variant: "secondary" })}
              href="/dashboard/pelapor"
            >
              Buat Laporan
            </Link>
          </div>
        </header>

        <section aria-labelledby="legenda-heading" className="space-y-4">
          <div>
            <h2
              className="m-0 text-xl font-bold text-[#18372e]"
              id="legenda-heading"
            >
              Cara Membaca Peta &amp; Legenda Status
            </h2>
            <p className="m-0 mt-1 text-sm leading-6 text-[#64776f]">
              Warna penanda membedakan status laporan yang tersedia untuk
              dilihat publik.
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            {LEGENDA_STATUS.map((item) => {
              const Icon = item.ikon;
              return (
                <Card key={item.status}>
                  <CardContent className="space-y-3 p-4 sm:p-5">
                    <div className="flex items-center gap-3">
                      <span
                        aria-hidden="true"
                        className="inline-flex size-9 shrink-0 items-center justify-center rounded-full text-white"
                        style={{ backgroundColor: item.warna }}
                      >
                        <Icon className="size-5" />
                      </span>
                      <div>
                        <h3 className="m-0 text-sm font-semibold text-[#18372e]">
                          {STATUS_LAPORAN_LABEL[item.status]}
                        </h3>
                        <span className="font-mono text-xs text-[#64776f]">
                          {item.warna}
                        </span>
                      </div>
                    </div>
                    <p className="m-0 text-sm leading-6 text-[#52665a]">
                      {item.penjelasan}
                    </p>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          <Card className="border-[#e8d7b4] bg-[#fffcf5]">
            <CardContent className="flex items-start gap-3 p-4">
              <CircleAlert
                aria-hidden="true"
                className="mt-0.5 size-5 shrink-0 text-[#9a6a18]"
              />
              <div className="space-y-1">
                <h3 className="m-0 text-sm font-semibold text-[#69501f]">
                  Informasi yang belum atau tidak ditampilkan
                </h3>
                <p className="m-0 text-sm leading-6 text-[#69501f]">
                  Laporan berstatus{" "}
                  <strong>
                    {STATUS_LAPORAN_LABEL[STATUS_LAPORAN.MENUNGGU_VERIFIKASI]}
                  </strong>{" "}
                  masih perlu diperiksa. Laporan berstatus{" "}
                  <strong>{STATUS_LAPORAN_LABEL[STATUS_LAPORAN.DITOLAK]}</strong>{" "}
                  tidak ditampilkan di peta publik. Penyaringan ini membantu
                  menjaga akurasi informasi yang dilihat masyarakat.
                </p>
              </div>
            </CardContent>
          </Card>
        </section>

        <section aria-labelledby="navigasi-heading" className="space-y-4">
          <div>
            <h2
              className="m-0 text-xl font-bold text-[#18372e]"
              id="navigasi-heading"
            >
              Fitur Navigasi &amp; Filter Peta
            </h2>
            <p className="m-0 mt-1 text-sm leading-6 text-[#64776f]">
              Gunakan kontrol peta untuk mencari lokasi dan memahami informasi
              di sekitarnya.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <Card>
              <CardHeader className="flex flex-row items-center gap-3 border-b-0 pb-2">
                <ZoomIn aria-hidden="true" className="size-5 text-[#174a3a]" />
                <CardTitle>Zoom dan geser peta</CardTitle>
              </CardHeader>
              <CardContent className="pt-1">
                <p className="m-0 text-sm leading-6 text-[#52665a]">
                  Gunakan tombol +/− atau cubit layar untuk memperbesar dan
                  memperkecil. Seret peta dengan mouse atau geser dengan jari
                  untuk berpindah area.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center gap-3 border-b-0 pb-2">
                <MousePointer2
                  aria-hidden="true"
                  className="size-5 text-[#174a3a]"
                />
                <CardTitle>Pilih marker kejadian</CardTitle>
              </CardHeader>
              <CardContent className="pt-1">
                <p className="m-0 text-sm leading-6 text-[#52665a]">
                  Klik atau ketuk marker untuk membaca detail kejadian yang
                  tersedia, seperti wilayah, waktu, dan status penanganan.
                  Cocokkan warnanya dengan legenda.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center gap-3 border-b-0 pb-2">
                <Map aria-hidden="true" className="size-5 text-[#174a3a]" />
                <CardTitle>Saring wilayah dan status</CardTitle>
              </CardHeader>
              <CardContent className="pt-1">
                <p className="m-0 text-sm leading-6 text-[#52665a]">
                  Buka kontrol filter, pilih wilayah dan/atau status yang ingin
                  dilihat, lalu terapkan pilihan. Hapus filter untuk kembali
                  melihat semua kejadian publik yang tersedia.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center gap-3 border-b-0 pb-2">
                <Layers3
                  aria-hidden="true"
                  className="size-5 text-[#174a3a]"
                />
                <CardTitle>Pahami peta dasar</CardTitle>
              </CardHeader>
              <CardContent className="pt-1">
                <p className="m-0 text-sm leading-6 text-[#52665a]">
                  Lapisan OpenStreetMap memberi konteks geografis seperti
                  jalan, nama tempat, dan batas wilayah. Lapisan ini bukan
                  citra satelit atau penanda kejadian; marker SIGAPI
                  menunjukkan laporan publik.
                </p>
              </CardContent>
            </Card>
          </div>
        </section>

        <section aria-labelledby="pelaporan-heading" className="space-y-4">
          <div>
            <p className="m-0 text-xs font-semibold uppercase tracking-wider text-[#174a3a]">
              Untuk Pelapor
            </p>
            <h2
              className="m-0 mt-1 text-xl font-bold text-[#18372e]"
              id="pelaporan-heading"
            >
              Panduan Mengirim Laporan Kejadian
            </h2>
            <p className="m-0 mt-1 text-sm leading-6 text-[#64776f]">
              Informasi lokasi yang tepat dan bukti yang aman membantu petugas
              memeriksa laporan.
            </p>
          </div>

          <ol className="m-0 grid list-none gap-4 p-0 sm:grid-cols-2">
            {LANGKAH_PELAPORAN.map((langkah) => {
              const Icon = langkah.ikon;
              return (
                <li key={langkah.nomor}>
                  <Card className="h-full">
                    <CardContent className="flex h-full items-start gap-3 p-4 sm:p-5">
                      <Badge
                        className="mt-0.5 size-7 shrink-0 justify-center rounded-full p-0"
                        variant="success"
                      >
                        {langkah.nomor}
                      </Badge>
                      <div className="min-w-0 flex-1 space-y-2">
                        <div className="flex items-center gap-2">
                          <Icon
                            aria-hidden="true"
                            className="size-4 shrink-0 text-[#174a3a]"
                          />
                          <h3 className="m-0 text-sm font-semibold text-[#18372e]">
                            {langkah.judul}
                          </h3>
                        </div>
                        <p className="m-0 text-sm leading-6 text-[#52665a]">
                          {langkah.deskripsi}
                        </p>
                      </div>
                    </CardContent>
                  </Card>
                </li>
              );
            })}
          </ol>
        </section>

        <section aria-labelledby="faq-heading" className="space-y-4">
          <div>
            <h2
              className="m-0 text-xl font-bold text-[#18372e]"
              id="faq-heading"
            >
              Pertanyaan Umum
            </h2>
            <p className="m-0 mt-1 text-sm text-[#64776f]">
              Buka pertanyaan untuk membaca jawabannya.
            </p>
          </div>
          <Card>
            <Accordion>
              {PERTANYAAN_UMUM.map((item) => (
                <AccordionItem key={item.pertanyaan}>
                  <AccordionTrigger>{item.pertanyaan}</AccordionTrigger>
                  <AccordionContent>{item.jawaban}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </Card>
        </section>

        <Card className="border-[#bfd1c3] bg-[#f9fbf8]">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <ShieldCheck aria-hidden="true" className="size-5 text-[#174a3a]" />
              Keselamatan dan transparansi
            </CardTitle>
            <CardDescription>
              Utamakan keselamatan saat mengamati atau melaporkan kejadian.
            </CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <p className="m-0 max-w-3xl text-sm leading-6 text-[#52665a]">
              Jangan mendekati area terbakar untuk mengambil foto. Informasi
              laporan akan diperiksa sebelum dipublikasikan, dan identitas
              pelapor tidak ditampilkan di peta publik.
            </p>
            <Link
              className={buttonVariants({ variant: "secondary" })}
              href="/tentang-kami"
            >
              Pelajari alur SIGAPI
            </Link>
          </CardContent>
        </Card>
      </div>
    </main>
  );
}
