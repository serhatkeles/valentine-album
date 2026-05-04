# 3. Ayımız

Mobil öncelikli, tek sayfalık romantik anı sitesi. React + Vite + Tailwind CSS + Framer Motion ile hazırlandı. Masaüstünde de açılabilir ama içerik telefon genişliğinde ortalanmış görünür.

## Kurulum

```bash
npm install
```

## Geliştirme

```bash
npm run dev
```

Varsayılan olarak Vite yerelde bir geliştirme adresi açar.

## Build Alma

```bash
npm run build
```

Build çıktısı `dist/` klasörüne yazılır.

## Fotoğraflar Nereye Konur?

Fotoğrafları şu klasöre yerleştir:

`/public/images/`

Beklenen dosya isimleri:

- `photo1.jpg`
- `photo2.jpg`
- `photo3.jpg`
- `photo4.jpg`
- `photo5.jpg`
- `photo6.jpg`

Fotoğraf yüklenmezse arayüz kırılmaz; polaroid kart içinde yumuşak bir placeholder görünür.

## Yazılar Nereden Değiştirilir?

Tüm slayt içerikleri tek dosyadan yönetilir:

[`src/data/slides.js`](/Users/serhatkeles/Desktop/personal%20projects/valentine-album/src/data/slides.js)

Buradan:

- başlıkları
- metinleri
- görsel yollarını
- polaroid rotasyonlarını
- kolaj görsellerini
- final davetiye metnini

kolayca değiştirebilirsin.

## Proje Yapısı

- `src/App.jsx`: genel akış, intro/slayt durumu, mobil kapsül görünümü
- `src/components/`: tüm ekran component’leri
- `src/data/slides.js`: slayt verileri
- `src/index.css`: fontlar, tema ve global stiller

## Deploy

### Vercel

1. Repo’yu GitHub’a yükle.
2. Vercel’de projeyi import et.
3. Framework olarak `Vite` algılanır.
4. Build command: `npm run build`
5. Output directory: `dist`

### Netlify

1. Repo’yu bağla.
2. Build command: `npm run build`
3. Publish directory: `dist`

### GitHub Pages

GitHub Pages için iki yaklaşım var:

1. Vercel/Netlify kadar kolay bir akış istersen onları tercih et.
2. GitHub Pages kullanacaksan `vite.config.js` içine gerekirse `base: "/repo-adi/"` ekle ve `dist/` çıktısını Pages’e yayınla.

## Notlar

- Mobil öncelikli tasarlandı.
- iPhone Safari için `viewport-fit=cover` ve safe-area padding kullanıldı.
- Yatay scroll oluşmaması için taşmalar sınırlandı.
- Slaytlar dokunarak, swipe ile veya `Devam` butonuyla ilerletilebilir.
- Finalde `Evet` butonlarından sonra paylaşılabilir bir cevap görseli üretilir; destekleyen cihazlarda paylaşma, indirme ve panoya kopyalama seçenekleri görünür.
