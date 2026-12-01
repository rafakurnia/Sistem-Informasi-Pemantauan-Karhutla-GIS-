import BeritaKonten from "./BeritaKonten";
import { BERITA_KARHUTLA } from "./beritaData";

export const metadata = {
  title: "Berita & Informasi Terkini | SIGAPI",
  description:
    "Informasi terbaru mengenai penanganan kebakaran hutan dan lahan, koordinasi tim lapangan, serta peringatan dini wilayah rawan.",
};

export default function BeritaPage() {
  return <BeritaKonten daftarBerita={BERITA_KARHUTLA} />;
}
