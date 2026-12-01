"use client";

import { useMemo, useState } from "react";
import {
  BookOpen,
  Calendar,
  Download,
  Eye,
  FileText,
  Search,
  Sparkles,
  X,
} from "lucide-react";
import EmptyState from "@/components/feedback/EmptyState";
import { useToast } from "@/components/feedback/ToastProvider";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/Card";
import Input from "@/components/ui/Input";
import Select from "@/components/ui/Select";
import { formatTanggal } from "@/lib/utils";

const KATEGORI_BADGE_VARIANT = {
  "Laporan Tahunan": "success",
  "Pedoman Mitigasi": "info",
  "SOP Penanganan": "warning",
  "Kajian & Buletin": "neutral",
};

export default function PublikasiKonten({ dokumen = [] }) {
  const { showToast } = useToast();
  const [search, setSearch] = useState("");
  const [selectedKategori, setSelectedKategori] = useState("");
  const [selectedTahun, setSelectedTahun] = useState("");
  const [previewDoc, setPreviewDoc] = useState(null);

  const kategoriOptions = useMemo(
    () => [...new Set(dokumen.map((item) => item.kategori))],
    [dokumen],
  );
  const tahunOptions = useMemo(
    () => [...new Set(dokumen.map((item) => item.tahun))].sort((a, b) => b.localeCompare(a)),
    [dokumen],
  );

  const dokumenUnggulan = useMemo(
    () => dokumen.find((item) => item.unggulan) || dokumen[0],
    [dokumen],
  );

  const filteredDokumen = useMemo(() => {
    const keyword = search.trim().toLowerCase();
    return dokumen.filter((item) => {
      const matchKeyword =
        !keyword ||
        item.judul.toLowerCase().includes(keyword) ||
        item.ringkasan.toLowerCase().includes(keyword) ||
        item.nomorDokumen.toLowerCase().includes(keyword);
      const matchKategori =
        !selectedKategori || item.kategori === selectedKategori;
      const matchTahun = !selectedTahun || item.tahun === selectedTahun;
      return matchKeyword && matchKategori && matchTahun;
    });
  }, [dokumen, search, selectedKategori, selectedTahun]);

  function handleUnduhSimulasi(item) {
    showToast({
      variant: "info",
      title: "Pratinjau dokumen contoh",
      description: `Berkas "${item.judul}" (${item.ukuranBerkas}) akan dihubungkan ke penyimpanan Supabase Storage setelah integrasi selesai.`,
    });
  }

  function resetFilters() {
    setSearch("");
    setSelectedKategori("");
    setSelectedTahun("");
  }

  return (
    <main className="flex-1 bg-[#f3f6f2] px-4 py-8 text-[#18372e] sm:px-6 sm:py-10">
      <div className="mx-auto w-full max-w-6xl space-y-8">
        <header className="space-y-2 border-b border-[#dce5dd] pb-6">
          <p className="m-0 text-xs font-semibold uppercase tracking-wider text-[#174a3a]">
            Pusat Dokumentasi
          </p>
          <h1 className="m-0 text-2xl font-bold tracking-tight text-[#18372e] sm:text-3xl">
            Publikasi, Laporan Tahunan &amp; Pedoman Mitigasi
          </h1>
          <p className="m-0 max-w-2xl text-sm leading-6 text-[#64776f]">
            Akses dokumen laporan tahunan, standar operasional prosedur
            penanganan, dan pedoman mitigasi karhutla bagi petugas maupun
            masyarakat umum.
          </p>
        </header>

        {dokumenUnggulan ? (
          <Card className="border-[#bfd1c3] bg-white">
            <CardContent className="flex flex-col gap-5 p-5 sm:p-6 lg:flex-row lg:items-center lg:justify-between">
              <div className="space-y-3">
                <div className="flex flex-wrap items-center gap-2">
                  <Badge variant="success">
                    <Sparkles aria-hidden="true" className="mr-1 size-3.5" />
                    Dokumen Unggulan
                  </Badge>
                  <Badge variant="neutral">{dokumenUnggulan.nomorDokumen}</Badge>
                  <Badge variant="info">{dokumenUnggulan.ukuranBerkas}</Badge>
                </div>
                <h2 className="m-0 text-xl font-bold text-[#18372e]">
                  {dokumenUnggulan.judul}
                </h2>
                <p className="m-0 max-w-2xl text-sm leading-6 text-[#52665a]">
                  {dokumenUnggulan.ringkasan}
                </p>
                <p className="m-0 flex items-center gap-2 text-xs text-[#64776f]">
                  <Calendar aria-hidden="true" className="size-3.5" />
                  Diterbitkan {formatTanggal(dokumenUnggulan.tanggalTerbit)} •{" "}
                  {dokumenUnggulan.halaman} halaman
                </p>
              </div>

              <div className="flex flex-wrap gap-2.5 lg:shrink-0">
                <Button
                  onClick={() => setPreviewDoc(dokumenUnggulan)}
                  variant="secondary"
                >
                  <Eye aria-hidden="true" className="size-4" />
                  Lihat Ringkasan
                </Button>
                <Button
                  onClick={() => handleUnduhSimulasi(dokumenUnggulan)}
                  variant="primary"
                >
                  <Download aria-hidden="true" className="size-4" />
                  Unduh PDF
                </Button>
              </div>
            </CardContent>
          </Card>
        ) : null}

        <Card>
          <CardContent className="grid gap-3 p-4 sm:grid-cols-2 lg:grid-cols-12">
            <label className="relative block lg:col-span-6">
              <span className="mb-1.5 block text-xs font-medium text-[#52665a]">
                Cari dokumen atau nomor terbitan
              </span>
              <Search
                aria-hidden="true"
                className="pointer-events-none absolute left-3 top-[calc(50%+10px)] size-4 -translate-y-1/2 text-[#75877f]"
              />
              <Input
                className="pl-9"
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Cari laporan, pedoman, atau nomor dokumen..."
                type="search"
                value={search}
              />
            </label>

            <label className="block lg:col-span-3">
              <span className="mb-1.5 block text-xs font-medium text-[#52665a]">
                Kategori dokumen
              </span>
              <Select
                onChange={(event) => setSelectedKategori(event.target.value)}
                value={selectedKategori}
              >
                <option value="">Semua Kategori</option>
                {kategoriOptions.map((kategori) => (
                  <option key={kategori} value={kategori}>
                    {kategori}
                  </option>
                ))}
              </Select>
            </label>

            <label className="block lg:col-span-3">
              <span className="mb-1.5 block text-xs font-medium text-[#52665a]">
                Tahun terbit
              </span>
              <Select
                onChange={(event) => setSelectedTahun(event.target.value)}
                value={selectedTahun}
              >
                <option value="">Semua Tahun</option>
                {tahunOptions.map((tahun) => (
                  <option key={tahun} value={tahun}>
                    {tahun}
                  </option>
                ))}
              </Select>
            </label>
          </CardContent>
        </Card>

        {previewDoc ? (
          <Card className="border-[#174a3a] bg-[#f9fbf8]">
            <CardHeader className="flex flex-row items-start justify-between gap-4">
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <Badge variant={KATEGORI_BADGE_VARIANT[previewDoc.kategori] || "neutral"}>
                    {previewDoc.kategori}
                  </Badge>
                  <span className="text-xs font-medium text-[#64776f]">
                    {previewDoc.nomorDokumen}
                  </span>
                </div>
                <CardTitle className="text-lg">{previewDoc.judul}</CardTitle>
              </div>
              <Button
                aria-label="Tutup pratinjau dokumen"
                onClick={() => setPreviewDoc(null)}
                size="icon"
                variant="ghost"
              >
                <X aria-hidden="true" className="size-4" />
              </Button>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="m-0 text-sm leading-6 text-[#40574d]">
                {previewDoc.ringkasan}
              </p>
              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#e7ece8] pt-3 text-xs text-[#64776f]">
                <span>
                  Terbit: {formatTanggal(previewDoc.tanggalTerbit)} •{" "}
                  {previewDoc.halaman} halaman • {previewDoc.ukuranBerkas}
                </span>
                <Button
                  onClick={() => handleUnduhSimulasi(previewDoc)}
                  size="small"
                  variant="primary"
                >
                  <Download aria-hidden="true" className="size-3.5" />
                  Unduh Dokumen
                </Button>
              </div>
            </CardContent>
          </Card>
        ) : null}

        <section aria-label="Daftar dokumen publikasi" className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p aria-live="polite" className="m-0 text-sm text-[#52665a]">
              Menampilkan{" "}
              <strong className="text-[#18372e]">{filteredDokumen.length}</strong>{" "}
              dokumen publikasi
            </p>
            {search || selectedKategori || selectedTahun ? (
              <Button onClick={resetFilters} size="small" variant="ghost">
                Reset filter
              </Button>
            ) : null}
          </div>

          {filteredDokumen.length ? (
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {filteredDokumen.map((item) => (
                <Card className="flex flex-col justify-between" key={item.id}>
                  <CardHeader className="space-y-2.5 border-b-0 pb-2">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <Badge
                        variant={
                          KATEGORI_BADGE_VARIANT[item.kategori] || "neutral"
                        }
                      >
                        {item.kategori}
                      </Badge>
                      <span className="text-xs font-medium text-[#64776f]">
                        {item.tahun}
                      </span>
                    </div>
                    <CardTitle className="text-base leading-6">
                      {item.judul}
                    </CardTitle>
                    <CardDescription className="m-0 text-xs">
                      {item.nomorDokumen} • {item.halaman} halaman
                    </CardDescription>
                  </CardHeader>

                  <CardContent className="flex flex-1 flex-col justify-between gap-4 pt-2">
                    <p className="m-0 text-sm leading-6 text-[#52665a]">
                      {item.ringkasan}
                    </p>

                    <div className="space-y-3 border-t border-[#e7ece8] pt-3">
                      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#64776f]">
                        <span className="inline-flex items-center gap-1.5">
                          <FileText aria-hidden="true" className="size-3.5" />
                          {item.ukuranBerkas}
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <Calendar aria-hidden="true" className="size-3.5" />
                          {formatTanggal(item.tanggalTerbit)}
                        </span>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        <Button
                          className="flex-1"
                          onClick={() => setPreviewDoc(item)}
                          size="small"
                          variant="secondary"
                        >
                          <BookOpen aria-hidden="true" className="size-3.5" />
                          Ringkasan
                        </Button>
                        <Button
                          className="flex-1"
                          onClick={() => handleUnduhSimulasi(item)}
                          size="small"
                          variant="primary"
                        >
                          <Download aria-hidden="true" className="size-3.5" />
                          Unduh
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <Card>
              <EmptyState
                action={
                  <Button onClick={resetFilters} variant="secondary">
                    Tampilkan Semua Dokumen
                  </Button>
                }
                description="Tidak ada dokumen yang cocok dengan pencarian atau kategori yang dipilih."
                title="Dokumen tidak ditemukan"
              />
            </Card>
          )}
        </section>
      </div>
    </main>
  );
}

