import { CircleAlert } from "lucide-react";

export default function ErrorState({
  title = "Data gagal dimuat",
  description = "Terjadi kendala saat mengambil data. Silakan coba kembali nanti.",
  className = "",
}) {
  return (
    <div
      aria-live="assertive"
      className={`flex min-h-52 flex-col items-center justify-center px-5 py-10 text-center ${className}`}
      role="alert"
    >
      <CircleAlert aria-hidden="true" className="mb-4 size-8 text-[#a83f32]" />
      <h2 className="m-0 text-base font-semibold text-[#18372e]">{title}</h2>
      <p className="mb-0 mt-2 max-w-md text-sm leading-6 text-[#64776f]">
        {description}
      </p>
    </div>
  );
}
