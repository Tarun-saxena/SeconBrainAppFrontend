import { type ReactNode } from "react";
import { DeleteIcon } from "../icons/delete";

interface cardProps {
  title: string;
  description: string;
  date: Date;
  icon: ReactNode;
  onDelete?: () => void;
}

function isYouTubeLink(text: string) {
  return /(?:youtube\.com\/watch\?v=|youtu\.be\/)/.test(text);
}

function getYouTubeId(url: string) {
  const match = url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/)([^&\n?#]+)/);
  return match ? match[1] : null;
}

function isTweetLink(text: string) {
  return /(?:twitter\.com|x\.com)\/[\w]+\/status\/\d+/.test(text);
}

function isLink(text: string) {
  return /^https?:\/\//.test(text);
}

export function Card(props: cardProps) {
  const { description, title, date, icon, onDelete } = props;
  const youtubeId = isYouTubeLink(description)
    ? getYouTubeId(description)
    : null;
  const isTweet = isTweetLink(description);
  const isLinkUrl = isLink(description);

  return (
    <div className="group relative bg-neutral-900/50 border border-neutral-800 rounded-2xl p-5 space-y-4 hover:border-neutral-700 hover:bg-neutral-900/70 transition-all duration-200">
      {/* Header with icon, title, and delete button */}
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3 flex-1 min-w-0">
          <div className="shrink-0 p-2 rounded-lg bg-neutral-800 text-neutral-300 [&_svg]:text-neutral-300">
            {icon}
          </div>
          <h3 className="font-semibold text-base text-white truncate">
            {title}
          </h3>
        </div>
        {onDelete && (
          <button
            onClick={onDelete}
            className="opacity-0 group-hover:opacity-100 shrink-0 p-1.5 rounded-lg text-neutral-400 hover:text-red-400 hover:bg-red-400/10 transition"
            aria-label="Delete"
          >
            <DeleteIcon size="sm" />
          </button>
        )}
      </div>

      {/* Content */}
      <div className="space-y-3">
        {youtubeId && (
          <div className="rounded-xl overflow-hidden bg-neutral-950">
            <iframe
              className="w-full aspect-video"
              src={`https://www.youtube.com/embed/${youtubeId}`}
              title="YouTube video"
              allowFullScreen
            />
          </div>
        )}

        {!youtubeId && isTweet && (
          <div className="rounded-xl bg-neutral-950 p-4 border border-neutral-800">
            <blockquote className="twitter-tweet">
              <a href={props.description.replace("x.com", "twitter.com")}></a>
            </blockquote>
          </div>
        )}

        {!youtubeId && !isTweet && isLinkUrl && (
          <a
            href={description}
            target="_blank"
            rel="noopener noreferrer"
            className="block p-4 rounded-xl bg-neutral-950 border border-neutral-800 hover:border-neutral-700 transition group/link"
          >
            <p className="text-sm text-neutral-300 group-hover/link:text-white transition break-all">
              {description}
            </p>
          </a>
        )}

        {!youtubeId && !isTweet && !isLinkUrl && (
          <p className="text-sm text-neutral-300 leading-relaxed line-clamp-4">
            {description}
          </p>
        )}
      </div>

      {/* Footer with date */}
      <div className="flex items-center justify-between pt-2 border-t border-neutral-800">
        <span className="text-xs text-neutral-500">
          {date.toDateString()}
        </span>
      </div>
    </div>
  );
}