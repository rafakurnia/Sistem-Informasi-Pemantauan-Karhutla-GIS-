// File: src/app/peta/page.js
// Peta Geospasial Hotspot & Pelaporan Karhutla Terintegrasi (SiPongi KLHK Style)

import { ambilLaporanPublik, ambilLaporanSaya, ambilAntreanVerifikasi } from "@/queries/laporan";
import { ambilDaftarWilayah } from "@/queries/wilayah";
import { createClient } from "@/lib/supabase/server";
import { createPublicClient } from "@/lib/supabase/public";
import PetaSipongiView from "@/components/map/PetaSipongiView";

export const metadata = {
  title: "Peta Hotspot & Pelaporan Karhutla | SIGAPI",
  description:
    "Portal peta geospasial sebaran titik api, verifikasi, dan pelaporan kebakaran hutan dan lahan berbasis GIS interaktif ala SiPongi KLHK.",
};

export default async function PetaHotspotPage() {
  const supabase = await createClient();

  // 1. Ambil semua laporan yang layak tampil di peta publik
  //    termasuk menunggu_verifikasi agar titik kuning juga muncul untuk semua pengunjung
  const publicSupabase = createPublicClient();
  const [{ data: semuaLaporan }, daftarWilayah] = await Promise.all([
    publicSupabase
      .from("laporan")
      .select(`
        id,
        latitude,
        longitude,
        waktu_kejadian,
        deskripsi,
        status,
        catatan_petugas,
        created_at,
        wilayah:wilayah_id (
          id,
          nama_wilayah,
          kode_wilayah
        ),
        fotos:laporan_foto (
          id,
          foto_url
        ),
        tindak_lanjut (
          id,
          keterangan,
          created_at,
          bukti:bukti_penanganan (
            id,
            foto_url,
            deskripsi
          )
        )
      `)
      .in("status", ["menunggu_verifikasi", "terverifikasi", "ditangani", "selesai"])
      .not("latitude", "is", null)
      .not("longitude", "is", null)
      .order("waktu_kejadian", { ascending: false }),
    ambilDaftarWilayah(),
  ]);

  const laporanAwal = semuaLaporan || [];

  // 2. Cek Sesi & Profil Pengguna Aktif
  const {
    data: { user },
  } = await supabase.auth.getUser();

  let currentUser = null;
  let laporanSaya = [];
  let antreanVerifikasi = [];

  if (user) {
    const { data: profile } = await supabase
      .from("profiles")
      .select("id, nama, nomor_hp, role")
      .eq("id", user.id)
      .single();

    if (profile) {
      currentUser = profile;

      if (profile.role === "pelapor") {
        laporanSaya = await ambilLaporanSaya();
      } else if (profile.role === "petugas" || profile.role === "admin") {
        antreanVerifikasi = await ambilAntreanVerifikasi();
      }
    }
  }

  return (
    <main className="w-full h-[calc(100vh-70px)] relative overflow-hidden bg-[#0d2a20]">
      <PetaSipongiView
        laporanAwal={laporanAwal}
        daftarWilayah={daftarWilayah || []}
        currentUser={currentUser}
        laporanSaya={laporanSaya || []}
        antreanVerifikasi={antreanVerifikasi || []}
      />
    </main>
  );
}
