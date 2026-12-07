import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { Reader } from "@/components/reader/Reader";
import { getAllBookSlugs, getBookBySlug, getPaginatedBook } from "@/services/bookService";

export async function generateStaticParams() {
  const slugs = await getAllBookSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/read/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const book = await getBookBySlug(slug);
  return {
    title: book ? `O‘qish: ${book.title}` : "Kitob topilmadi",
    robots: { index: false },
  };
}

export default function ReadPage({ params }: PageProps<"/read/[slug]">) {
  return (
    <Suspense fallback={<ReaderSkeleton />}>
      <ReaderLoader params={params} />
    </Suspense>
  );
}

/** Reader ko'rinishiga yaqin skelet — yuklanishda maket "sakramaydi". */
function ReaderSkeleton() {
  return (
    <div className="fixed inset-0 flex flex-col bg-white dark:bg-[#101217]" aria-hidden>
      <div className="h-14 border-b border-black/[0.08] dark:border-white/[0.08]" />
      <div className="mx-auto w-full max-w-[68ch] flex-1 space-y-4 px-5 pt-12 sm:px-8">
        <div className="h-3 w-32 animate-pulse rounded bg-black/[0.06] dark:bg-white/[0.06]" />
        <div className="h-8 w-2/3 animate-pulse rounded bg-black/[0.06] dark:bg-white/[0.06]" />
        {Array.from({ length: 8 }, (_, i) => (
          <div key={i} className="h-4 animate-pulse rounded bg-black/[0.05] dark:bg-white/[0.05]" />
        ))}
      </div>
      <div className="h-16 border-t border-black/[0.08] dark:border-white/[0.08]" />
    </div>
  );
}

async function ReaderLoader({ params }: { params: PageProps<"/read/[slug]">["params"] }) {
  const { slug } = await params;
  const [book, data] = await Promise.all([getBookBySlug(slug), getPaginatedBook(slug)]);
  if (!book || !data || data.pages.length === 0) notFound();

  return (
    <Reader
      book={{ slug: book.slug, title: book.title, author: book.author, language: book.language }}
      data={data}
    />
  );
}
