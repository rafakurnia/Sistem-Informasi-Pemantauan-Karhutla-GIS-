"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import {
  CircleCheck,
  ClipboardList,
  Flame,
  Info,
  MapPin,
  ShieldCheck,
} from "lucide-react";
import ErrorState from "@/components/feedback/ErrorState";
import MetricCard from "@/components/admin/MetricCard";
import DataTable from "@/components/data-table/DataTable";
import Badge from "@/components/ui/Badge";
import { buttonVariants } from "@/components/ui/Button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/Card";
import StatistikHotspotCharts from "@/components/data/StatistikHotspotCharts";
import { STATUS_LAPORAN, STATUS_LAPORAN_LABEL } from "@/lib/constants/status";
import { formatAngka, formatTanggal } from "@/lib/utils";

const STATUS_BADGE_VARIANT = {
  [STATUS_LAPORAN.TERVERIFIKASI]: "danger",
  [STATUS_LAPORAN.DITANGANI]: "warning",
  [STATUS_LAPORAN.SELESAI]: "success",
};

export default function DataRekapKonten({ data, error = null }) {
  const [filterValue, setFilterValue] = useState("");
  const [columnFilters, setColumnFilters] = useState({});
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(5);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadingTimeout = setTimeout(() => setLoading(false), 350);
    return () => clearTimeout(loadingTimeout);
  }, []);

  const wilayahOptions = useMemo(
    () =>
      [...new Set(data.daftarKejadian.map((item) => item.wilayah))].sort((a, b) =>
        a.localeCompare(b, "id"),
      ),
    [data.daftarKejadian],
  );

  const statusData = useMemo(
    () => [
      {
        label: STATUS_LAPORAN_LABEL[STATUS_LAPORAN.TERVERIFIKASI],
        jumlah: data.ringkasan.terverifikasi,
        warna: "#dc2626",
      },
      {
        label: STATUS_LAPORAN_LABEL[STATUS_LAPORAN.DITANGANI],
        jumlah: data.ringkasan.dalamPenanganan,
        warna: "#d97706",
      },
      {
        label: STATUS_LAPORAN_LABEL[STATUS_LAPORAN.SELESAI],
        jumlah: data.ringkasan.selesaiDitangani,
        warna: "#16a34a",
      },
    ],
    [data.ringkasan],
  );

  const filteredRows = useMemo(() => {
    const keyword = filterValue.trim().toLowerCase();
    const wilayah = columnFilters.wilayah || "";
    const status = columnFilters.status || "";

    return data.daftarKejadian.filter((item) => {
      const matchesKeyword =
        !keyword ||
        item.wilayah.toLowerCase().includes(keyword) ||
        item.koordinat.toLowerCase().includes(keyword) ||
        STATUS_LAPORAN_LABEL[item.status].toLowerCase().includes(keyword);
      const matchesWilayah = !wilayah || item.wilayah === wilayah;
      const matchesStatus = !status || item.status === status;
      return matchesKeyword && matchesWilayah && matchesStatus;
    });
  }, [columnFilters.status, columnFilters.wilayah, data.daftarKejadian, filterValue]);

  const pageCount = Math.max(1, Math.ceil(filteredRows.length / pageSize));
  const safePage = Math.min(page, pageCount);
  const paginatedRows = useMemo(() => {
    const start = (safePage - 1) * pageSize;
    return filteredRows.slice(start, start + pageSize);
  }, [filteredRows, pageSize, safePage]);

  const columns = useMemo(
    () => [
      {
        key: "tanggal",
        header: "Tanggal",
        render: (value) => formatTanggal(value),
      },
      {
        key: "wilayah",
        header: "Wilayah",
        filter: {
          type: "select",
          label: "Filter wilayah",
          options: wilayahOptions,
        },
      },
      {
        key: "koordinat",
        header: "Koordinat",
        render: (value) => (
          <span className="whitespace-nowrap font-mono text-xs">{value}</span>
        ),
      },
      {
        key: "luasHa",
        header: "Luas Terdampak",
        render: (value) => `${formatAngka(value, 1)} ha`,
      },
      {
        key: "status",
        header: "Status Penanganan",
        filter: {
          type: "select",
          label: "Filter status",
          options: [
            {
              value: STATUS_LAPORAN.TERVERIFIKASI,
              label: STATUS_LAPORAN_LABEL[STATUS_LAPORAN.TERVERIFIKASI],
            },
            {
              value: STATUS_LAPORAN.DITANGANI,
              label: STATUS_LAPORAN_LABEL[STATUS_LAPORAN.DITANGANI],
            },
            {
              value: STATUS_LAPORAN.SELESAI,
              label: STATUS_LAPORAN_LABEL[STATUS_LAPORAN.SELESAI],
            },
          ],
        },
        render: (value) => (
          <Badge variant={STATUS_BADGE_VARIANT[value] || "neutral"}>
            {STATUS_LAPORAN_LABEL[value] || value}
          </Badge>
        ),
      },
    ],
    [wilayahOptions],
  );

  const hotspotConfidence = [
    {
      label: "Kepercayaan Tinggi",
      value: data.hotspotAktif.tingkatKepercayaan.tinggi,
      detail: "sinyal dengan confidence tinggi",
      variant: "danger",
    },
    {
      label: "Kepercayaan Sedang",
      value: data.hotspotAktif.tingkatKepercayaan.sedang,
      detail: "perlu pemantauan lanjutan",
      variant: "warning",
    },
    {
      label: "Kepercayaan Rendah",
      value: data.hotspotAktif.tingkatKepercayaan.rendah,
      detail: "indikasi awal untuk ditinjau",
      variant: "neutral",
    },
  ];
  const hotspotWilayahMaksimum = Math.max(
    1,
    ...data.hotspotPerWilayah.map((item) => item.jumlah),
  );

  return (
    <main className="flex-1 bg-[#f3f6f2] px-4 py-8 text-[#18372e] sm:px-6 sm:py-10">
      <div className="mx-auto w-full max-w-6xl space-y-8">
        <header className="flex flex-col gap-4 border-b border-[#dce5dd] pb-6 md:flex-row md:items-end md:justify-between">
          <div className="space-y-2">
            <p className="m-0 text-xs font-semibold uppercase tracking-wider text-[#174a3a]">
              Data &amp; Statistik Terbuka
            </p>
            <h1 className="m-0 text-2xl font-bold tracking-tight text-[#18372e] sm:text-3xl">
              Rekapitulasi &amp; Statistik Data Karhutla
            </h1>
            <p className="m-0 max-w-2xl text-sm leading-6 text-[#64776f]">
              Ringkasan agregat kejadian kebakaran hutan dan lahan yang telah
              diverifikasi petugas. Laporan yang ditolak tidak dihitung sebagai
              kejadian valid.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <Link className={buttonVariants({ variant: "primary" })} href="/">
              <MapPin aria-hidden="true" className="size-4" />
              Lihat Peta Sebaran
            </Link>
            <Link
              className={buttonVariants({ variant: "secondary" })}
              href="/publikasi"
            >
              Unduh Laporan Tahunan
            </Link>
          </div>
        </header>

        <section
          aria-label="Ringkasan statistik karhutla"
          className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4"
        >
          <MetricCard
            detail={`${data.ringkasan.jumlahWilayahTerdampak} wilayah pemantauan aktif`}
            icon={Flame}
            label="Total Laporan Terverifikasi"
            value={formatAngka(data.ringkasan.totalKejadian, 0)}
          />
          <MetricCard
            detail="Tim lapangan sedang melakukan pemadaman"
            icon={ClipboardList}
            label="Sedang Ditangani"
            value={formatAngka(data.ringkasan.dalamPenanganan, 0)}
          />
          <MetricCard
            detail="Telah selesai dengan bukti penanganan"
            icon={CircleCheck}
            label="Selesai Ditangani"
            value={formatAngka(data.ringkasan.selesaiDitangani, 0)}
          />
          <MetricCard
            detail={`Pembaruan: ${formatTanggal(data.terakhirDiperbarui)}`}
            icon={MapPin}
            label="Luas Area Terdampak"
            value={`${formatAngka(data.ringkasan.totalLuasHa, 1)} ha`}
          />
        </section>

        <section
          aria-labelledby="statistik-hotspot-heading"
          className="scroll-mt-24 space-y-5"
          id="statistik-hotspot"
        >
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="m-0 text-xs font-semibold uppercase tracking-wider text-[#174a3a]">
                Data simulasi
              </p>
              <h2
                className="m-0 mt-1 text-xl font-bold text-[#18372e]"
                id="statistik-hotspot-heading"
              >
                Statistik Hotspot
              </h2>
              <p className="m-0 mt-1 text-sm text-[#64776f]">
                Ringkasan titik panas aktif menurut tingkat kepercayaan dan
                wilayah pemantauan.
              </p>
            </div>
            <Badge variant="warning">
              {formatAngka(data.hotspotAktif.total, 0)} hotspot aktif
            </Badge>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
            {hotspotConfidence.map((item) => (
              <Card key={item.label}>
                <CardContent className="flex min-h-28 items-start justify-between gap-4 p-5">
                  <div className="min-w-0">
                    <p className="m-0 text-sm font-medium text-[#64776f]">
                      {item.label}
                    </p>
                    <p className="mb-0 mt-2 text-3xl font-semibold leading-none text-[#18372e]">
                      {formatAngka(item.value, 0)}
                    </p>
                    <p className="m-0 mt-2 text-xs text-[#64776f]">
                      {item.detail}
                    </p>
                  </div>
                  <Badge variant={item.variant}>Aktif</Badge>
                </CardContent>
              </Card>
            ))}
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Sebaran Hotspot per Wilayah</CardTitle>
              <CardDescription>
                Perbandingan jumlah titik aktif di kabupaten/kota simulasi.
              </CardDescription>
            </CardHeader>
            <CardContent className="grid gap-x-8 gap-y-5 sm:grid-cols-2">
              {data.hotspotPerWilayah.map((item) => (
                <div className="space-y-2" key={item.id}>
                  <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
                    <p className="m-0 text-sm font-semibold text-[#18372e]">
                      {item.wilayah}
                    </p>
                    <span className="text-xs text-[#64776f]">
                      {item.provinsi} · {formatAngka(item.jumlah, 0)} titik
                    </span>
                  </div>
                  <div
                    aria-label={`${item.jumlah} hotspot di ${item.wilayah}`}
                    aria-valuemax={hotspotWilayahMaksimum}
                    aria-valuemin={0}
                    aria-valuenow={item.jumlah}
                    className="h-2 overflow-hidden rounded-full bg-[#e8eee8]"
                    role="meter"
                  >
                    <div
                      className="h-full rounded-full bg-[#ef7045]"
                      style={{
                        width: `${(item.jumlah / hotspotWilayahMaksimum) * 100}%`,
                      }}
                    />
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </section>

        <section aria-labelledby="visualisasi-heading" className="space-y-3">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div className="space-y-1">
              <p className="m-0 text-xs font-semibold uppercase tracking-wider text-[#174a3a]">
                Tren &amp; komposisi
              </p>
              <h2
                className="m-0 text-xl font-bold text-[#18372e]"
                id="visualisasi-heading"
              >
                Visualisasi Data Karhutla
              </h2>
            </div>
          </div>
          <StatistikHotspotCharts
            statusData={statusData}
            trendData={data.trenHotspotBulanan}
          />
        </section>

        <section aria-labelledby="rekap-kejadian-heading" className="space-y-4">
          <div>
            <h2
              className="m-0 text-xl font-bold text-[#18372e]"
              id="rekap-kejadian-heading"
            >
              Daftar Kejadian Terverifikasi
            </h2>
            <p className="m-0 mt-1 text-sm text-[#64776f]">
              Cari koordinat atau wilayah, lalu gunakan filter untuk menelusuri
              status penanganan kejadian publik.
            </p>
          </div>

          {error ? (
            <Card>
              <ErrorState
                description={
                  typeof error === "string" ? error : error.message
                }
                title="Data kejadian gagal dimuat"
              />
            </Card>
          ) : (
            <DataTable
              columnFilters={columnFilters}
              columns={columns}
              emptyDescription="Coba ubah kata kunci atau filter wilayah dan status."
              emptyTitle="Kejadian tidak ditemukan"
              filterPlaceholder="Cari wilayah, koordinat, atau status..."
              filterValue={filterValue}
              loading={loading}
              onColumnFiltersChange={(nextFilters) => {
                setColumnFilters(nextFilters);
                setPage(1);
              }}
              onFilterChange={(value) => {
                setFilterValue(value);
                setPage(1);
              }}
              onPageChange={setPage}
              onPageSizeChange={(nextSize) => {
                setPageSize(nextSize);
                setPage(1);
              }}
              page={safePage}
              pageCount={pageCount}
              pageSize={pageSize}
              pageSizeOptions={[5, 8, 10]}
              rows={paginatedRows}
              totalRows={filteredRows.length}
            />
          )}
        </section>

        <Card className="bg-[#f9fbf8]">
          <CardContent className="flex flex-col gap-3 p-4 sm:flex-row sm:items-start sm:p-5">
            <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-sm bg-[#e8eee8] text-[#174a3a]">
              <ShieldCheck aria-hidden="true" className="size-5" />
            </span>
            <div className="space-y-1 text-xs leading-5 text-[#52665a] sm:text-sm sm:leading-6">
              <p className="m-0 flex items-center gap-1.5 font-semibold text-[#18372e]">
                <Info aria-hidden="true" className="size-4 text-[#174a3a]" />
                Catatan Sumber &amp; Privasi Data Publik
              </p>
              <p className="m-0">
                Halaman ini hanya menampilkan agregat statistik dari laporan
                berstatus terverifikasi, ditangani, dan selesai. Identitas
                maupun kontak pelapor tidak dipublikasikan. Angka saat ini
                merupakan data tiruan sementara sebelum terhubung penuh ke
                basis data Supabase.
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </main>
  );
}

