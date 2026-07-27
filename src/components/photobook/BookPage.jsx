import { forwardRef } from "react";
import PhotoFrame from "./PhotoFrame";

// İçerik sayfası. StPageFlip her sayfanın ref alabilmesini ister → forwardRef.
// Beyaz sayfa, iç beyaz margin, temiz ızgara kolaj + sayfa numarası.
const layouts = {
  full: (photos, caption) => (
    <PhotoFrame src={photos[0]} alt={caption} className="h-full w-full rounded-[2px]" />
  ),
  duo: (photos, caption) => (
    <div className="grid h-full w-full grid-rows-2 gap-2">
      <PhotoFrame src={photos[0]} alt={caption} className="h-full w-full rounded-[2px]" />
      <PhotoFrame src={photos[1]} alt={caption} className="h-full w-full rounded-[2px]" />
    </div>
  ),
  trio: (photos, caption) => (
    <div className="grid h-full w-full grid-cols-2 grid-rows-2 gap-2">
      <PhotoFrame
        src={photos[0]}
        alt={caption}
        className="col-span-2 h-full w-full rounded-[2px]"
      />
      <PhotoFrame src={photos[1]} alt={caption} className="h-full w-full rounded-[2px]" />
      <PhotoFrame src={photos[2]} alt={caption} className="h-full w-full rounded-[2px]" />
    </div>
  ),
};

const BookPage = forwardRef(function BookPage({ page, number }, ref) {
  const render = layouts[page.type] ?? layouts.full;

  return (
    <div ref={ref} className="h-full w-full bg-white">
      <div className="flex h-full w-full flex-col px-4 pb-4 pt-5">
        <div className="min-h-0 flex-1">{render(page.photos ?? [], page.caption)}</div>

        <div className="mt-3 flex shrink-0 items-center justify-between">
          <span className="font-body text-[0.78rem] italic text-[#8a8378]">
            {page.caption ?? ""}
          </span>
          <span className="text-[0.62rem] font-medium tracking-[0.24em] text-[#c1b8a9]">
            {number}
          </span>
        </div>
      </div>
    </div>
  );
});

export default BookPage;
