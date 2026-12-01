import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Calendar, MapPin, UserRound } from "lucide-react";
import { notFound } from "next/navigation";
import Badge from "@/components/ui/Badge";
import { buttonVariants } from "@/components/ui/Button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
} from "@/components/ui/Card";
import { formatTanggal } from "@/lib/utils";
import { BERITA_KARHUTLA } from "../beritaData";

export async function generateStaticParams() {
  return BERITA_KARHUTLA.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const berita = BERITA_KARHUTLA.find((item) => item.slug === slug);

  if (!berita) {
    return { title: "Berita tidak ditemukan | SIGAPI" };
  }

  return {
    title: `${berita.judul} | SIGAPI`,
    description: berita.ringkasan,
  };
}

export default async function BeritaDetailPage({ params }) {
  const { slug } = await params;
  const berita = BERITA_KARHUTLA.find((item) => item.slug === slug);

  if (!berita) {
    notFound();
  }

  return (
    <main className="flex-1 bg-[#f3f6f2] px-4 py-8 text-[#18372e] sm:px-6 sm:py-10">
      <article className="mx-auto w-full max-w-4xl space-y-6">
        <Link
          className={buttonVariants({ variant: "ghost", size: "small" })}
          href="/berita"
        >
          <ArrowLeft aria-hidden="true" className="size-4" />
          Kembali ke Berita
        </Link>

        <Card className="overflow-hidden">
          <div className="relative aspect-[16/8] bg-[#e8eee8]">
            <Image
              alt={`Foto dokumentasi: ${berita.judul}`}
              className="object-cover"
              fill
              loading="eager"
              sizes="(max-width: 896px) 100vw, 896px"
              src={berita.gambar}
              style={
                berita.gambarFit
                  ? { objectFit: berita.gambarFit }
                  : undefined
              }
            />
          </div>

          <CardHeader className="space-y-4 border-b-0 px-5 pb-2 pt-6 sm:px-8 sm:pt-8">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant={KATEGORI_VARIANT[berita.kategori] || "neutral"}>
                {berita.kategori}
              </Badge>
              <span className="inline-flex items-center gap-1.5 text-xs text-[#64776f]">
                <MapPin aria-hidden="true" className="size-3.5" />
                {berita.wilayah}
              </span>
            </div>
            <h1 className="m-0 text-2xl font-bold leading-tight text-[#18372e] sm:text-3xl">
              {berita.judul}
            </h1>
            <CardDescription className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
              <span className="inline-flex items-center gap-1.5">
                <Calendar aria-hidden="true" className="size-4" />
                {berita.tanggalLabel || formatTanggal(berita.tanggalTerbit)}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <UserRound aria-hidden="true" className="size-4" />
                Sumber: {berita.sumber}
              </span>
            </CardDescription>
          </CardHeader>

          <CardContent className="space-y-5 px-5 pb-7 sm:px-8 sm:pb-9">
            <p className="m-0 border-l-2 border-[#8ecf91] pl-4 text-base font-medium leading-7 text-[#40574d]">
              {berita.ringkasan}
            </p>
            <a
              className={buttonVariants({
                className: "w-fit",
                variant: "secondary",
              })}
              href={berita.sumberUrl}
              rel="noopener noreferrer"
              target="_blank"
            >
              Baca Sumber Asli ↗
            </a>
            <div className="space-y-4">
              {berita.isi.map((paragraf, index) => (
                <p
                  className="m-0 text-sm leading-7 text-[#52665a] sm:text-base"
                  key={`${berita.id}-paragraf-${index}`}
                >
                  {paragraf}
                </p>
              ))}
            </div>
          </CardContent>
        </Card>

        <section aria-labelledby="berita-lain-heading" className="space-y-3">
          <h2
            className="m-0 text-lg font-semibold text-[#18372e]"
            id="berita-lain-heading"
          >
            Informasi terkait
          </h2>
          <div className="flex flex-wrap gap-3">
            <Link
              className={buttonVariants({ variant: "secondary" })}
              href="/berita"
            >
              Berita lainnya
            </Link>
            <Link
              className={buttonVariants({ variant: "secondary" })}
              href="/data"
            >
              Lihat rekap data
            </Link>
          </div>
        </section>
      </article>
    </main>
  );
}

const KATEGORI_VARIANT = {
  "Penanganan Lapangan": "danger",
  "Peringatan Dini": "warning",
  "Edukasi & Pencegahan": "success",
  "Koordinasi Lintas Instansi": "info",
};
