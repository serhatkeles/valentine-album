// Photobook içeriği — tek yerden yönetilir (slides.js gibi).
// Mevcut 14 fotoğraf (/public/images/photo1..14.jpg) temiz kolaj sayfalarına
// dağıtıldı. Sayfa tipleri: cover | full | duo | trio | back.
//   - full: tek fotoğraf (dikey doldurur)
//   - duo:  iki fotoğraf (üst/alt istif)
//   - trio: üç fotoğraflı ızgara (bir büyük + iki küçük)
// caption: opsiyonel, sayfanın altında ince bir not.
export const photobookPages = [
  {
    type: "cover",
    title: "Bizim Kitabımız",
    subtitle: "3. ayımıza dair",
    photo: "/images/photo1.jpg",
  },
  {
    type: "full",
    photos: ["/images/photo2.jpg"],
    caption: "birlikte ilk sevgililer günümüz",
  },
  {
    type: "duo",
    photos: ["/images/photo3.jpg", "/images/photo11.jpg"],
    caption: "en sevdiğim karelerden",
  },
  {
    type: "trio",
    photos: ["/images/photo4.jpg", "/images/photo7.jpg", "/images/photo5.jpg"],
    caption: "birlikte bir şehir",
  },
  {
    type: "full",
    photos: ["/images/photo12.jpg"],
    caption: "2. ayımız",
  },
  {
    type: "duo",
    photos: ["/images/photo13.jpg", "/images/photo14.jpg"],
    caption: "parkta ilk yürüyüşümüz",
  },
  {
    type: "trio",
    photos: ["/images/photo8.jpg", "/images/photo9.jpg", "/images/photo6.jpg"],
    caption: "küçük bir kolaj",
  },
  {
    type: "full",
    photos: ["/images/photo10.jpg"],
    caption: "daha nice anılara",
  },
  {
    type: "back",
    title: "Seni seviyorum",
  },
];
