import Image from "next/image";
import Icon from "./Icons";

/*
  An image slot for REAL photography.
  - If `src` is set (e.g. "/images/hero.jpg"), the photo is shown.
  - If `src` is "" the slot shows a styled placeholder that tells you
    which file to add. The layout looks intentional either way.
*/

type PhotoProps = {
  src: string;
  alt: string;
  label: string; // shown on the placeholder, e.g. "Hero photo"
  hint?: string; // suggested file path, shown on the placeholder
  className?: string;
  priority?: boolean; // true for the first big image on a page
  sizes?: string;
};

export default function Photo({
  src,
  alt,
  label,
  hint,
  className = "",
  priority = false,
  sizes = "100vw",
}: PhotoProps) {
  return (
    <div className={`photo ${className}`}>
      {src ? (
        <Image src={src} alt={alt} fill sizes={sizes} priority={priority} className="photo__img" />
      ) : (
        <div className="photo__placeholder" role="img" aria-label={`${label} (placeholder)`}>
          <span className="photo__badge">
            <Icon name="image" size={16} />
            {label}
          </span>
          {hint && <span className="photo__hint">{hint}</span>}
        </div>
      )}
    </div>
  );
}
