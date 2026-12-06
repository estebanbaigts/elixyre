import { images, type ImageName } from '@/content/images';

type Props = {
  name: ImageName;
  alt: string;
  /** Attribut sizes, pour que le navigateur choisisse la bonne largeur. */
  sizes: string;
  className?: string;
  imgClassName?: string;
  /** Image visible au premier affichage : chargement immédiat et prioritaire. */
  priority?: boolean;
  style?: React.CSSProperties;
};

export function Picture({ name, alt, sizes, className, imgClassName, priority, style }: Props) {
  const spec = images[name];
  const srcSet = (ext: string) => spec.widths.map((w) => `/images/${name}-${w}.${ext} ${w}w`).join(', ');
  const fallback = `/images/${name}-${spec.widths[spec.widths.length - 1]}.webp`;
  return (
    <picture className={className}>
      <source type="image/avif" srcSet={srcSet('avif')} sizes={sizes} />
      <source type="image/webp" srcSet={srcSet('webp')} sizes={sizes} />
      <img
        src={fallback}
        alt={alt}
        width={spec.width}
        height={spec.height}
        loading={priority ? 'eager' : 'lazy'}
        fetchPriority={priority ? 'high' : undefined}
        decoding="async"
        className={imgClassName}
        style={style}
      />
    </picture>
  );
}
