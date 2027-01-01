# YSNDESİGN

Dijital ürün tasarımı ve ön yüz mimarisi stüdyosu için Türkçe, çok sayfalı bir web sitesi.

## Özellikler

- Hizmetler, projeler, stüdyo ve kariyer sayfaları
- Duyarlı yerleşim, açık ve koyu tema, hareket azaltma tercihi
- Proje vakaları ve hizmet kapsamı etkileşimleri
- Doğrulamalı brif ve kariyer formları, yerel taslak, kopyalama ve e-posta bağlantısı
- Sayfa başlıkları, sosyal paylaşım metaverileri ve 404 sayfası

## Kurulum

Node.js 20.19+ veya 22.12+ ve npm gereklidir.

```sh
npm install
npm run dev
```

Terminalde gösterilen yerel adresi açın. Üretim dosyalarını oluşturmak ve önizlemek için

```sh
npm run build
npm run preview
```

Çıktı `dist/` dizinindedir. Formların e-posta adresini ve isteğe bağlı JSON uç noktasını `.env.example` dosyasını `.env` olarak kopyalayıp düzenleyerek yapılandırabilirsiniz. Uç nokta tanımlanmazsa form bir özet ve e-posta bağlantısı hazırlar.

## Dizinler

- `src/js/` etkileşimler ve proje verileri
- `src/styles/` tasarım değişkenleri ve sayfa stilleri
- `public/` simgeler ve paylaşım görseli
- Kök HTML dosyaları Vite çok sayfalı girişleri

## Lisans

MIT. Ayrıntılar için [LICENSE](LICENSE).
