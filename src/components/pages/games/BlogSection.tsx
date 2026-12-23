import type { BlogEntryData } from "../../../types/BlogPost";
import BlogEntry from "./BlogEntry";

export default function BlogSection({ entries }: { entries: BlogEntryData[] }) {
  if (!entries.length) return null;
  const compact = entries.length === 1;

  return (
    <section className="mt-8 border-0 border-t border-solid border-border-light pt-5 dark:border-border-dark">
      <h2 className="m-0 mb-6 flex items-center gap-5 text-2xl font-bold sm:text-3xl">
        Development log
        <span className="h-px flex-1 bg-arcade-pink/60" />
      </h2>
      <div className="relative">
        {!compact && (
          <span
            aria-hidden="true"
            className="absolute bottom-0 left-2 top-2 w-px -translate-x-1/2 bg-arcade-pink/60 after:absolute after:bottom-0 after:left-1/2 after:size-1.5 after:-translate-x-1/2 after:rounded-full after:bg-arcade-pink md:left-1/2"
          />
        )}
        <ol className="m-0 grid list-none gap-10 p-0 md:gap-12">
          {entries.map((entry, index) => (
            <li
              key={entry.id}
              className={compact ? "" : "relative pl-8 md:pl-0"}
            >
              {!compact && (
                <span
                  aria-hidden="true"
                  className="absolute top-2 left-2 size-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-arcade-pink ring-1 ring-arcade-pink ring-offset-2 ring-offset-background-light md:left-1/2 dark:ring-offset-background-dark"
                />
              )}
              <BlogEntry
                data={entry}
                compact={compact}
                switchSides={index % 2 === 1}
              />
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
