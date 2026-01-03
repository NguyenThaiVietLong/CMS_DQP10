import Image from "next/image";
import Link from "next/link";
import { ReactNode } from "react";

interface CardProps {
  title: string;
  description?: string;
  image?: string;
  date?: string;
  category?: string;
  href?: string;
  variant?: "default" | "horizontal" | "minimal";
  children?: ReactNode;
}

export default function Card({
  title,
  description,
  image,
  date,
  category,
  href = "#",
  variant = "default",
  children,
}: CardProps) {
  const content = (
    <>
      {/* Image */}
      {image && variant !== "minimal" && (
        <div
          className={`${
            variant === "horizontal" ? "w-1/3" : "h-48"
          } rounded overflow-hidden mb-4 relative`}
        >
          <Image
            src={image}
            alt={title}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
          {date && variant === "default" && (
            <div className="absolute top-2 left-2 bg-primary text-white text-xs px-2 py-1 rounded">
              {date}
            </div>
          )}
        </div>
      )}

      {/* Content */}
      <div className="flex-1">
        {/* Meta */}
        {(date || category) && variant !== "default" && (
          <div className="flex items-center text-xs text-gray-500 dark:text-gray-400 mb-2 space-x-2">
            {date && (
              <span className="flex items-center">
                <span className="material-icons text-[14px] mr-1">
                  calendar_today
                </span>
                {date}
              </span>
            )}
            {date && category && <span>•</span>}
            {category && (
              <span className="text-primary dark:text-green-400 font-medium">
                {category}
              </span>
            )}
          </div>
        )}

        {/* Title */}
        <h4 className="font-bold text-lg mb-2 hover:text-primary dark:hover:text-secondary transition-colors leading-snug">
          {title}
        </h4>

        {/* Description */}
        {description && (
          <p className="text-sm text-gray-600 dark:text-gray-400 line-clamp-2">
            {description}
          </p>
        )}

        {/* Custom Children */}
        {children}
      </div>
    </>
  );

  return (
    <article
      className={`bg-surface-light dark:bg-surface-dark rounded-lg shadow-sm p-4 border border-gray-100 dark:border-gray-700 hover:border-primary/30 transition-colors ${
        variant === "horizontal" ? "flex flex-row gap-4" : "flex flex-col"
      }`}
    >
      {href ? (
        <Link href={href} className="flex flex-col flex-1">
          {content}
        </Link>
      ) : (
        content
      )}
    </article>
  );
}
