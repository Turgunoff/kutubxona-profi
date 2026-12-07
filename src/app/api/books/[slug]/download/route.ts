import { getAllBookSlugs, getDownloadFile } from "@/services/bookService";

/**
 * Kitobni yuklab olish.
 * Demo: to'liq matn .txt ko'rinishida qaytariladi. Backend ulanganda bu yerda
 * fayl saqlash joyidagi (S3 va h.k.) PDF/EPUB'ga redirect qilinadi.
 */
export async function generateStaticParams() {
  const slugs = await getAllBookSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function GET(_request: Request, ctx: RouteContext<"/api/books/[slug]/download">) {
  const { slug } = await ctx.params;
  const file = await getDownloadFile(slug);

  if (!file) {
    return Response.json({ error: "Bu kitob uchun fayl mavjud emas" }, { status: 404 });
  }

  return new Response(file.body, {
    headers: {
      "Content-Type": file.mimeType,
      "Content-Disposition": `attachment; filename="${file.filename}"`,
    },
  });
}
