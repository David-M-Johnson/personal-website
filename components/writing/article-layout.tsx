import Link from "next/link";
import type { WritingDoc } from "../../lib/content";
import type { WritingImage } from "../../lib/writing-images";

const ARTICLE_MARKDOWN_CLASS =
  "news-prose prose prose-lg max-w-none text-text prose-headings:text-text prose-headings:scroll-mt-24 prose-a:text-text prose-a:underline prose-a:decoration-accent prose-strong:text-text prose-blockquote:border-l-accent-2 prose-blockquote:bg-surface-2 prose-blockquote:px-4 prose-blockquote:py-2 prose-code:rounded prose-code:bg-surface-2 prose-code:px-1 prose-code:py-0.5 prose-code:text-text prose-pre:rounded-lg prose-pre:border prose-pre:border-border prose-pre:bg-surface-2 prose-hr:border-border";

function formatArticleDate(value: string | null): string | null {
  if (!value) return null;
  const parsed = new Date(value);
  if (Number.isNaN(parsed.getTime())) return null;

  return new Intl.DateTimeFormat("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric"
  }).format(parsed);
}

type ArticleLayoutProps = {
  post: WritingDoc;
  moreWriting: WritingDoc[];
  heroImage: WritingImage | null;
};

export function ArticleLayout({ post, moreWriting, heroImage }: ArticleLayoutProps) {
  const { leadContent, bodyContent } = post;
  const sidebarItems = moreWriting.slice(0, 5);
  const publishedLabel = formatArticleDate(post.publishedAt);

  return (
    <section className="page-shell news-paper mx-auto w-full max-w-[68rem] px-5 py-6 md:px-8 md:py-10">
      <article className="news-article-flow relative z-10">
        <div className="mb-8 flex flex-wrap items-center gap-3 border-b border-border/70 pb-4">
          <p className="field-note-label">{post.sectionLabel}</p>
          {publishedLabel ? (
            <>
              <span className="field-note-rule hidden md:block" />
              <p className="field-note-text">{publishedLabel}</p>
            </>
          ) : null}
        </div>

        {leadContent ? (
          <div className={ARTICLE_MARKDOWN_CLASS} dangerouslySetInnerHTML={{ __html: leadContent }} />
        ) : null}

        {heroImage ? (
          <figure className="news-article-image my-8">
            <img
              src={heroImage.src}
              alt={heroImage.alt}
              className="block w-auto h-auto"
            />
          </figure>
        ) : null}

        {sidebarItems.length ? (
          <aside className="news-article-sidebar news-article-sidebar-desktop news-rail hidden lg:block">
            <section>
              <p className="field-note-label">More Writing</p>
              <ul className="mt-3 space-y-3">
                {sidebarItems.map((item) => (
                  <li key={item.writingSlug}>
                    <Link
                      href={`/writing/${item.writingSlug}`}
                      className="block pb-2 text-sm font-semibold leading-6 text-text transition hover:text-accent-ink"
                    >
                      {item.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          </aside>
        ) : null}

        {bodyContent ? (
          <div className={leadContent ? `${ARTICLE_MARKDOWN_CLASS} mt-8` : ARTICLE_MARKDOWN_CLASS} dangerouslySetInnerHTML={{ __html: bodyContent }} />
        ) : null}

        {sidebarItems.length ? (
          <aside className="news-article-sidebar news-article-sidebar-mobile news-rail lg:hidden">
            <section>
              <p className="field-note-label">More Writing</p>
              <ul className="mt-3 space-y-3">
                {sidebarItems.map((item) => (
                  <li key={item.writingSlug}>
                    <Link
                      href={`/writing/${item.writingSlug}`}
                      className="block min-h-11 py-2 text-base font-semibold leading-7 text-text transition hover:text-accent-ink"
                    >
                      {item.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          </aside>
        ) : null}
      </article>
    </section>
  );
}
