import { useEffect, useRef, type ImgHTMLAttributes, type SyntheticEvent } from "react";

type PortableImageProps = ImgHTMLAttributes<HTMLImageElement> & {
  fallbackSrc: string;
};

export function PortableImage({ fallbackSrc, onError, ...props }: PortableImageProps) {
  const imageRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const image = imageRef.current;
    if (image?.complete && image.naturalWidth === 0 && !image.src.endsWith(fallbackSrc)) {
      image.src = fallbackSrc;
    }
  }, [fallbackSrc, props.src]);

  function handleError(event: SyntheticEvent<HTMLImageElement, Event>) {
    onError?.(event);
    const image = event.currentTarget;
    if (!image.src.endsWith(fallbackSrc)) image.src = fallbackSrc;
  }

  return <img ref={imageRef} {...props} onError={handleError} />;
}
