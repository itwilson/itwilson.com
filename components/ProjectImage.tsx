import Image from "next/image";
import type { Project } from "@/lib/projects";

/** A project's picture, or a labelled empty slot until there is one. */
export function ProjectImage({
  project: { title, image },
  className,
  sizes,
  preload,
}: {
  project: Project;
  className: string;
  sizes: string;
  preload?: boolean;
}) {
  return (
    <div
      className={`relative grid w-full place-items-center border-2 border-night-3 bg-night-deep p-md text-center font-outlier text-sm leading-[1.2] font-medium text-night-muted ${className}`}
    >
      {image ? (
        <Image
          src={image.src}
          alt={image.alt}
          fill
          sizes={sizes}
          preload={preload}
          className="object-cover"
        />
      ) : (
        `${title}, a screen or photo`
      )}
    </div>
  );
}
