"use client";

import { useMemo, useState } from "react";
import {
  ArrowRight,
  Calendar,
  MapPin,
  Search,
  UserRound,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import EmptyState from "@/components/feedback/EmptyState";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import { buttonVariants } from "@/components/ui/Button";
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

const KATEGORI_VARIANT = {
  "Penanganan Lapangan": "danger",
  "Peringatan Dini": "warning",
};

function cocokDenganFilter(berita, kataKunci, kategori) {
  const konten = [
    berita.judul,
    berita.ringkasan,
    berita.wilayah,
    berita.kategori,
    berita.sumber,
    ...berita.isi,
  ]
    .join(" ")
    .toLowerCase();

  return (
    (!kataKunci || konten.includes(kataKunci)) &&
    (!kategori || berita.kategori === kategori)
  );
}

export default function BeritaKonten({ daftarBerita = [] }) {
  const [search, setSearch] = useState("");
  const [selectedKategori, setSelectedKategori] = useState("");

  const kategoriList = useMemo(
    () => [...new Set(daftarBerita.map((item) => item.kategori))],
    [daftarBerita],
  );

  const beritaUtama = useMemo(
    () => daftarBerita.find((item) => item.unggulan) || daftarBerita[0],
    [daftarBerita],
  );

  const kataKunci = search.trim().toLowerCase();
  const filterAktif = Boolean(kataKunci || selectedKategori);
  const sorotanCocokDenganFilter =
    beritaUtama &&
    cocokDenganFilter(beritaUtama, kataKunci, selectedKategori);
  const tampilkanSorotan =
    Boolean(beritaUtama) && (!filterAktif || sorotanCocokDenganFilter);

  const filteredBerita = useMemo(() => {
    return daftarBerita.filter((item) => {
      if (tampilkanSorotan && item.slug === beritaUtama?.slug) return false;
      return cocokDenganFilter(item, kataKunci, selectedKategori);
    });
  }, [
    daftarBerita,
    beritaUtama,
    kataKunci,
    selectedKategori,
    tampilkanSorotan,
  ]);

  function resetFilters() {
    setSearch("");
    setSelectedKategori("");
  }

  return (
    <main className="flex-1 bg-[#f3f6f2] px-4 py-8 text-[#18372e] sm:px-6 sm:py-10">
      <div className="mx-auto w-full max-w-6xl space-y-8">
        <header className="space-y-2 border-b border-[#dce5dd] pb-6">
          <p className="m-0 text-xs font-semibold uppercase tracking-wider text-[#174a3a]">
            Kabar Lapangan &amp; Informasi
          </p>
          <h1 className="m-0 text-2xl font-bold tracking-tight text-[#18372e] sm:text-3xl">
            Berita &amp; Informasi Terkini Penanganan Karhutla
          </h1>
          <p className="m-0 max-w-2xl text-sm leading-6 text-[#64776f]">
            Baca laporan terverifikasi dari media dan instansi terkait, lengkap
            dengan tautan sumber agar informasi dapat diperiksa kembali.
          </p>
        </header>

        {tampilkanSorotan ? (
          <Card className="border-[#bfd1c3] bg-white">
            <CardContent className="grid gap-5 p-5 sm:p-6 lg:grid-cols-12 lg:items-center">
              <div className="space-y-3 lg:col-span-8">
                <div className="flex flex-wrap items-center gap-2">
                  <Badge variant={KATEGORI_VARIANT[beritaUtama.kategori] || "neutral"}>
                    {beritaUtama.kategori}
                  </Badge>
                  <Badge variant="neutral">Sorotan Utama</Badge>
                </div>
                <h2 className="m-0 text-xl font-bold leading-snug text-[#18372e] sm:text-2xl">
                  {beritaUtama.judul}
                </h2>
                <p className="m-0 text-sm leading-6 text-[#52665a]">
                  {beritaUtama.ringkasan}
                </p>
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-[#64776f]">
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin aria-hidden="true" className="size-3.5" />
                    {beritaUtama.wilayah}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar aria-hidden="true" className="size-3.5" />
                    {beritaUtama.tanggalLabel ||
                      formatTanggal(beritaUtama.tanggalTerbit)}
                  </span>
                </div>
              </div>

              <div className="relative aspect-[16/9] overflow-hidden rounded-sm border border-[#e7ece8] bg-[#e8eee8] lg:col-span-4">
                <Image
                  alt={`Foto dokumentasi: ${beritaUtama.judul}`}
                  className="object-cover"
                  fill
                  loading="eager"
                  sizes="(max-width: 1024px) 100vw, 33vw"
                  src={beritaUtama.gambar}
                  style={
                    beritaUtama.gambarFit
                      ? { objectFit: beritaUtama.gambarFit }
                      : undefined
                  }
                />
              </div>
              <div className="flex flex-col justify-between gap-4 rounded-sm border border-[#e7ece8] bg-[#f9fbf8] p-4 lg:col-span-12 lg:flex-row lg:items-center">
                <div className="space-y-1">
                  <p className="m-0 text-xs font-semibold uppercase tracking-wide text-[#64776f]">
                    Sumber Informasi
                  </p>
                  <p className="m-0 flex items-center gap-2 text-sm font-semibold text-[#18372e]">
                    <UserRound aria-hidden="true" className="size-4 text-[#174a3a]" />
                    {beritaUtama.sumber}
                  </p>
                </div>
                <div className="flex flex-wrap gap-2">
                  <a
                    className={buttonVariants({ variant: "secondary" })}
                    href={beritaUtama.sumberUrl}
                    rel="noopener noreferrer"
                    target="_blank"
                  >
                    Baca Sumber Asli ↗
                  </a>
                  <Link
                    className={buttonVariants({ variant: "primary" })}
                    href={`/berita/${beritaUtama.slug}`}
                    prefetch={false}
                  >
                    Baca Berita Lengkap
                    <ArrowRight aria-hidden="true" className="size-4" />
                  </Link>
                </div>
              </div>
            </CardContent>
          </Card>
        ) : null}

        <Card>
          <CardContent className="grid gap-3 p-4 sm:grid-cols-12">
            <label className="relative block sm:col-span-7">
              <span className="mb-1.5 block text-xs font-medium text-[#52665a]">
                Cari berita atau wilayah
              </span>
              <Search
                aria-hidden="true"
                className="pointer-events-none absolute left-3 top-[calc(50%+10px)] size-4 -translate-y-1/2 text-[#75877f]"
              />
              <Input
                className="pl-9"
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Cari judul berita, wilayah, atau topik..."
                type="search"
                value={search}
              />
            </label>

            <label className="block sm:col-span-5">
              <span className="mb-1.5 block text-xs font-medium text-[#52665a]">
                Filter kategori berita
              </span>
              <Select
                onChange={(event) => setSelectedKategori(event.target.value)}
                value={selectedKategori}
              >
                <option value="">Semua Kategori</option>
                {kategoriList.map((kategori) => (
                  <option key={kategori} value={kategori}>
                    {kategori}
                  </option>
                ))}
              </Select>
            </label>
          </CardContent>
        </Card>

        <section aria-label="Daftar berita terkini" className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p aria-live="polite" className="m-0 text-sm text-[#52665a]">
              Menampilkan{" "}
              <strong className="text-[#18372e]">{filteredBerita.length}</strong>{" "}
              {tampilkanSorotan ? "berita lainnya" : "berita"}
            </p>
            {search || selectedKategori ? (
              <Button onClick={resetFilters} size="small" variant="ghost">
                Reset filter
              </Button>
            ) : null}
          </div>

          {filteredBerita.length ? (
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {filteredBerita.map((item) => (
                <Card className="flex flex-col justify-between" key={item.id}>
                  <div className="relative aspect-[16/9] overflow-hidden bg-[#e8eee8]">
                    <Image
                      alt={`Foto dokumentasi: ${item.judul}`}
                      className="object-cover transition-transform duration-300 hover:scale-[1.03]"
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      src={item.gambar}
                      style={
                        item.gambarFit
                          ? { objectFit: item.gambarFit }
                          : undefined
                      }
                    />
                  </div>
                  <CardHeader className="space-y-2.5 border-b-0 pb-2">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <Badge
                        variant={KATEGORI_VARIANT[item.kategori] || "neutral"}
                      >
                        {item.kategori}
                      </Badge>
                    </div>
                    <CardTitle className="text-base leading-6">
                      {item.judul}
                    </CardTitle>
                    <CardDescription className="m-0 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs">
                      <span className="inline-flex items-center gap-1">
                        <MapPin aria-hidden="true" className="size-3.5" />
                        {item.wilayah}
                      </span>
                    </CardDescription>
                  </CardHeader>

                  <CardContent className="flex flex-1 flex-col justify-between gap-4 pt-2">
                    <p className="m-0 text-sm leading-6 text-[#52665a]">
                      {item.ringkasan}
                    </p>

                    <div className="space-y-3 border-t border-[#e7ece8] pt-3">
                      <p className="m-0 flex items-center gap-1.5 text-xs text-[#64776f]">
                        <Calendar aria-hidden="true" className="size-3.5" />
                        {item.tanggalLabel || formatTanggal(item.tanggalTerbit)}
                      </p>
                      <p className="m-0 text-xs text-[#64776f]">
                        Sumber: {item.sumber}
                      </p>
                      <a
                        className="inline-flex min-h-9 items-center text-sm font-semibold text-[#174a3a] underline-offset-4 hover:underline"
                        href={item.sumberUrl}
                        rel="noopener noreferrer"
                        target="_blank"
                      >
                        Baca Sumber Asli ↗
                      </a>
                      <Link
                        className={buttonVariants({
                          className: "w-full",
                          size: "small",
                          variant: "secondary",
                        })}
                        href={`/berita/${item.slug}`}
                        prefetch={false}
                      >
                        Baca Selengkapnya
                        <ArrowRight aria-hidden="true" className="size-3.5" />
                      </Link>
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
                    Tampilkan Semua Berita
                  </Button>
                }
                description={
                  tampilkanSorotan && filterAktif
                    ? "Sorotan Utama yang sesuai dengan filter Anda tersedia di bagian atas. Tidak ada berita lain yang cocok."
                    : "Belum ada berita yang sesuai dengan kata kunci atau kategori tersebut."
                }
                title={
                  tampilkanSorotan && filterAktif
                    ? "Tidak ada berita lainnya"
                    : "Berita tidak ditemukan"
                }
              />
            </Card>
          )}
        </section>
      </div>
    </main>
  );
}

