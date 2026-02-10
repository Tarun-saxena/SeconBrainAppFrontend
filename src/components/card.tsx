import { type ReactNode } from "react";
import { DeleteIcon } from "../icons/delete";

interface CardProps {
  title: string;
  description: string;
  date: Date;
  icon?: ReactNode;
  type: string;
  link?: string;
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

export function Card(props: CardProps) {
  const { description, title, date, icon, onDelete, link } = props;

  const content = link && link.trim().length > 0 ? link : description;
  const youtubeId = isYouTubeLink(content) ? getYouTubeId(content) : null;
  const isTweet = isTweetLink(content);
  const isLinkUrl = isLink(content);

  return (
    <div className="group relative bg-white border border-neutral-200 rounded-xl p-4 space-y-3 hover:border-neutral-300 transition">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3 flex-1 min-w-0">
          <div className="shrink-0 p-2 rounded-lg bg-neutral-100 text-neutral-600 [&_svg]:text-neutral-600">
            {icon}
          </div>
          <h3 className="font-semibold text-base text-neutral-900 truncate">
            {title}
          </h3>
        </div>
        {onDelete && (
          <button
            onClick={onDelete}
            className="shrink-0 p-1.5 rounded-lg text-neutral-400 hover:text-red-500 hover:bg-red-50 transition"
            aria-label="Delete"
          >
            <DeleteIcon size="sm" />
          </button>
        )}
      </div>

      <div className="space-y-3">
        {youtubeId && (
          <div className="rounded-lg overflow-hidden bg-neutral-100">
            <iframe
              className="w-full aspect-video"
              src={`https://www.youtube.com/embed/${youtubeId}`}
              title="YouTube video"
              allowFullScreen
            />
          </div>
        )}

        {!youtubeId && isTweet && (
          <div className="rounded-lg bg-neutral-100 p-3 border border-neutral-200">
            <blockquote className="twitter-tweet">
              <a href={content.replace("x.com", "twitter.com")}></a>
            </blockquote>
          </div>
        )}

        {!youtubeId && !isTweet && isLinkUrl && (
          <a
            href={content}
            target="_blank"
            rel="noopener noreferrer"
            className="block p-3 rounded-lg bg-neutral-50 border border-neutral-200 hover:border-neutral-300 transition"
          >
            <p className="text-sm text-neutral-700 break-all">{content}</p>
          </a>
        )}

        {!youtubeId && !isTweet && !isLinkUrl && (
          <p className="text-sm text-neutral-700 leading-relaxed line-clamp-4">
            {description}
          </p>
        )}
      </div>

      <div className="flex items-center justify-between pt-2 border-t border-neutral-200">
        <span className="text-xs text-neutral-500">
          {date.toDateString()}
        </span>
      </div>
    </div>
  );
}