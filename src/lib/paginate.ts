import type { BookContent, ContentBlock, PaginatedBook, ReaderPage, TocItem } from "@/types/book";

/** Bir sahifaga sig'adigan taxminiy belgilar soni. */
const PAGE_BUDGET = 1500;

function blockWeight(block: ContentBlock): number {
  switch (block.type) {
    case "heading":
      return block.text.length + 120;
    case "code":
      // Kod monospace va qatorlarga bo'lingan — ko'proq joy egallaydi.
      return block.text.length * 1.3 + block.text.split("\n").length * 30;
    case "list":
      return block.items.reduce((sum, item) => sum + item.length + 40, 0);
    case "quote":
      return block.text.length + 140;
    default:
      return block.text.length + 40;
  }
}

/**
 * Kitob matnini mantiqiy sahifalarga bo'ladi (PDF'dagi kabi barqaror raqamlar).
 * Har bir bob yangi sahifadan boshlanadi. Shrift o'lchami o'zgarganda sahifa
 * raqamlari o'zgarmaydi — sahifa ichida skroll bo'ladi.
 */
export function paginateBook(content: BookContent): PaginatedBook {
  const pages: ReaderPage[] = [];
  const toc: TocItem[] = [];

  for (const chapter of content.chapters) {
    let current: ContentBlock[] = [];
    let weight = 120; // bob sarlavhasi uchun joy
    let isChapterStart = true;

    const flush = () => {
      if (current.length === 0) return;
      pages.push({
        number: pages.length + 1,
        chapterId: chapter.id,
        chapterTitle: chapter.title,
        isChapterStart,
        blocks: current,
      });
      current = [];
      weight = 0;
      isChapterStart = false;
    };

    toc.push({ chapterId: chapter.id, title: chapter.title, page: pages.length + 1 });

    chapter.blocks.forEach((block, i) => {
      const w = blockWeight(block);
      // Sarlavha sahifa oxirida yolg'iz qolmasin: keyingi blok bilan birga ko'chadi.
      const next = chapter.blocks[i + 1];
      const lookahead = block.type === "heading" && next ? blockWeight(next) : 0;

      if (current.length > 0 && weight + w + lookahead > PAGE_BUDGET) flush();
      current.push(block);
      weight += w;
    });

    flush();
  }

  return { slug: content.slug, isPreview: content.isPreview, pages, toc };
}

/** Yuklab olish uchun oddiy matn ko'rinishi. */
export function contentToPlainText(title: string, author: string, content: BookContent): string {
  const lines: string[] = [title.toUpperCase(), author, ""];
  for (const chapter of content.chapters) {
    lines.push("", chapter.title.toUpperCase(), "");
    for (const block of chapter.blocks) {
      switch (block.type) {
        case "list":
          block.items.forEach((item) => lines.push(`  • ${item}`));
          break;
        case "quote":
          lines.push(`  «${block.text}»${block.cite ? ` — ${block.cite}` : ""}`);
          break;
        case "code":
          block.text.split("\n").forEach((l) => lines.push(`    ${l}`));
          break;
        case "heading":
          lines.push("", block.text);
          break;
        default:
          lines.push(block.text);
      }
      lines.push("");
    }
  }
  return lines.join("\n");
}
