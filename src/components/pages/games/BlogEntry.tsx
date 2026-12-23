import moment from "moment";
import { useState } from "react";
import type { BlogEntryData } from "../../../types/BlogPost";
import Tag from "../../Tag";
import MediaViewer from "./MediaViewer";

interface Props {
  data: BlogEntryData;
  compact?: boolean;
  switchSides?: boolean;
}

export default function BlogEntry({ data, compact, switchSides }: Props) {
  const date = moment(data.date);
  const layout = compact
    ? "sm:grid-cols-[minmax(0,1fr)_minmax(0,3fr)] sm:items-center"
    : "md:grid-cols-2 md:gap-x-[16%]";

  return (
    <article
      className={`grid min-w-0 items-start gap-5 wrap-anywhere ${layout}`}
    >
      <div className="min-w-0 max-w-prose">
        <time
          dateTime={date.format("YYYY-MM-DD")}
          className="text-xs font-medium uppercase text-text-secondary dark:text-text-muted"
        >
          {date.format("DD MMMM YYYY")}
        </time>
        {data.title?.trim() && (
          <h3 className="mt-1 mb-0 text-xl leading-snug font-semibold lg:text-2xl">
            {data.title}
          </h3>
        )}
        <p className="mt-2 mb-0 text-base leading-relaxed whitespace-pre-line text-text-secondary dark:text-text-muted">
          {data.blogText}
        </p>
        {!!data.tags?.length && (
          <div className="mt-4 flex flex-wrap gap-2">
            {data.tags.map((tag, index) => (
              <Tag key={index}>{tag}</Tag>
            ))}
          </div>
        )}
      </div>
      <div
        className={
          compact
            ? "min-w-0 sm:order-first"
            : switchSides
              ? "min-w-0"
              : "min-w-0 md:order-first"
        }
      >
        <EntryImage image={data.image} imageAlt={data.imageAlt} />
      </div>
    </article>
  );
}

function EntryImage({
  image,
  imageAlt,
}: Pick<BlogEntryData, "image" | "imageAlt">) {
  const [failedImage, setFailedImage] = useState<string | null>(null);
  const [open, setOpen] = useState(false);

  if (!image?.trim() || failedImage === image) {
    return (
      <div className="flex flex-col items-center justify-center rounded-card border border-dashed border-border-light p-6 text-center text-text-secondary dark:border-border-dark dark:text-text-muted">
        <span className="font-bold">Image unavailable</span>
        <span className="mt-2 text-sm">{imageAlt}</span>
      </div>
    );
  }

  const src = "/" + image;
  const title = imageAlt || "Development screenshot";
  return (
    <>
      <button
        type="button"
        aria-label={"Enlarge " + title}
        onClick={() => setOpen(true)}
        className="relative block w-full cursor-zoom-in overflow-hidden rounded-card border border-solid border-border-light bg-artwork p-0 hover:border-arcade-pink dark:border-border-dark dark:hover:border-arcade-pink"
      >
        <img
          src={src}
          alt={title}
          loading="lazy"
          onError={() => setFailedImage(image)}
          className="block max-h-72 w-full object-contain"
        />
        <span
          aria-hidden="true"
          className="absolute right-2 bottom-2 rounded-sm bg-arcade-black/75 px-1.5 py-0.5 text-sm text-white"
        >
          ↗
        </span>
      </button>
      {open && (
        <MediaViewer
          title={title}
          images={[src]}
          index={0}
          onChange={() => {}}
          onClose={() => setOpen(false)}
        />
      )}
    </>
  );
}
