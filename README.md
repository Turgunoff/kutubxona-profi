# Profi Kutubxona

Profi University elektron kutubxonasining frontend qismi — `kutubxona.profiuniversity.uz`.

**Stek:** Next.js 16 (App Router, Cache Components) · React 19 · TypeScript · Tailwind CSS v4 · Lucide Icons

## Skrinshotlar

### Bosh sahifa
![Bosh sahifa](docs/screenshots/01-home.png)
![Ommabop kitoblar va kategoriyalar](docs/screenshots/02-home-sections.png)

### Katalog — filtrlar va real-vaqt qidiruv
![Katalog](docs/screenshots/03-catalog.png)

### Kitob sahifasi
![Kitob sahifasi](docs/screenshots/04-book.png)

### Web Reader — sepia rejimi va mundarija
![Reader: sepia](docs/screenshots/05-reader-sepia.png)

### Web Reader — tungi rejim va sozlamalar
![Reader: tungi rejim](docs/screenshots/06-reader-dark-settings.png)

### Tungi rejim (Dark mode)
![Dark mode](docs/screenshots/07-dark-mode.png)

### Mobil ko'rinish

<p>
  <img src="docs/screenshots/08-mobile-home.png" width="260" alt="Mobil: bosh sahifa" />
  &nbsp;
  <img src="docs/screenshots/09-mobile-filters.png" width="260" alt="Mobil: filtrlar" />
  &nbsp;
  <img src="docs/screenshots/10-mobile-reader.png" width="260" alt="Mobil: Reader" />
</p>

## Ishga tushirish

```bash
npm install
npm run dev        # http://localhost:3000
```

Production:

```bash
npm run build
npm start
```

Talab: Node.js 20.9+.

## Sahifalar

| Yo'l            | Tavsif                                                                 |
| --------------- | ---------------------------------------------------------------------- |
| `/`             | Bosh sahifa: qidiruv, statistika, ommabop/yangi kitoblar, kategoriyalar |
| `/books`        | Katalog: filtrlar (kategoriya, til, yil, format), real-vaqt qidiruv, saralash |
| `/books/[slug]` | Kitob sahifasi: to'liq ma'lumot, "Saytda o'qish", "Yuklab olish", o'xshash kitoblar |
| `/read/[slug]`  | Web Reader: sahifalash, shrift o'lchami, oq/sepia/tungi rejim, mundarija, to'liq ekran |

Katalog filtrlari URL'da saqlanadi (`/books?category=iqtisodiyot&lang=uz&sort=popular`) —
havolani ulashish mumkin. Reader sozlamalari va qaysi sahifada to'xtaganingiz `localStorage`'da saqlanadi.

To'liq matnli demo kitoblar: `dasturlash-asoslari-python`, `iqtisodiyot-nazariyasiga-kirish`.
Qolgan kitoblar uchun Reader annotatsiya asosidagi tanishuv sahifalarini ko'rsatadi.

## Arxitektura

```
src/
  types/book.ts           # Domen turlari (Book, Category, BookContent, BookFilters ...)
  data/mockBooks.ts       # Mock: kategoriyalar, kitoblar, mualliflar
  data/mockBookContents.ts# Mock: Reader uchun to'liq matnlar
  services/bookService.ts # Ma'lumotlar qatlami — UI faqat shu yerdan o'qiydi
  lib/                    # filtrlash, sahifalash, hook'lar, yordamchilar
  components/             # layout, books, catalog, home, reader, ui
  app/
    (site)/               # Navbar + Footer bilan sahifalar
    read/[slug]/          # Reader (alohida, to'liq ekranli layout)
    api/books/[slug]/download/route.ts
```

### Backend ulash

Faqat `src/services/bookService.ts` ichidagi funksiyalarni almashtiring — imzolar
(`Promise<Book[]>`, `Promise<Book | null>` ...) o'zgarmasa, UI'ga tegish shart emas.
Masalan:

```ts
export async function getBookBySlug(slug: string) {
  const res = await fetch(`${process.env.API_URL}/books/${slug}`);
  if (res.status === 404) return null;
  return (await res.json()) as Book;
}
```

- Katalog hozir barcha kitoblarni olib, brauzerda filtrlaydi (`lib/filterBooks.ts`). Kitoblar soni
  ko'payganda `getBooks(filters)` ni server tomonda filtrlaydigan API'ga o'tkazing.
- Yuklab olish (`/api/books/[slug]/download`) hozir demo `.txt` qaytaradi — haqiqiy PDF/EPUB
  fayl manziliga redirect bilan almashtiriladi.
- Kitob muqovasi: `Book.coverUrl` berilsa rasm ko'rsatiladi (tashqi domen bo'lsa
  `next.config.ts` → `images.remotePatterns` ga qo'shing), aks holda muqova ranglardan generatsiya qilinadi.

## Eslatma

`src/data` dagi ma'lumotlar **namunaviy**: mualliflar (klassik adabiyotdan tashqari), nashriyotlar,
ISBN raqamlari, ko'rishlar soni va talabalar soni (`mockRegisteredStudents`) to'qilgan.
