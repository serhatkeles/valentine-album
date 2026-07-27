import AlbumTab from "../tabs/AlbumTab";
import PhotobookTab from "../tabs/PhotobookTab";

// Sekme kayıt defteri — sitedeki tüm sekmeler buradan yönetilir.
// Yeni sekme eklemek için:
//   1. src/tabs/ altında bir component oluştur (ör. HikayeTab.jsx).
//   2. Aşağıdaki diziye { id, label, icon, Component } satırı ekle.
// icon: harici bağımlılık yok — küçük inline SVG (stroke="currentColor").

const HeartIcon = (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.6"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="h-5 w-5"
    aria-hidden="true"
  >
    <path d="M12 20.5C12 20.5 3.5 15 3.5 8.9A4.4 4.4 0 0 1 12 6.8a4.4 4.4 0 0 1 8.5 2.1C20.5 15 12 20.5 12 20.5Z" />
  </svg>
);

const BookIcon = (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.6"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="h-5 w-5"
    aria-hidden="true"
  >
    <path d="M12 6.5C10.5 5.3 8.5 4.7 4.5 4.7v12.6c4 0 6 0.6 7.5 1.8 1.5-1.2 3.5-1.8 7.5-1.8V4.7c-4 0-6 0.6-7.5 1.8Z" />
    <path d="M12 6.5v12.4" />
  </svg>
);

export const tabs = [
  {
    id: "album",
    label: "3. Ayımız",
    icon: HeartIcon,
    Component: AlbumTab,
  },
  {
    id: "photobook",
    label: "Kitap",
    icon: BookIcon,
    Component: PhotobookTab,
  },
];
