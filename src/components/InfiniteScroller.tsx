import { useEffect, useRef, useState } from "react";

type Props = {
  images?: string[];
  initialSpeed?: number;
  height?: number;
  width?: number;
  pauseOnHover?: boolean;
};

export default function InfiniteScroller({
  images = [],
  initialSpeed = 0.6,
  height = 400,
  width = 300,
  pauseOnHover = true,
}: Props) {
  const [items, setItems] = useState<string[]>(
    images && images.length
      ? images
      : [
          "https://picsum.photos/id/1015/800/600.jpg",
          "https://picsum.photos/id/1016/800/600.jpg",
          "https://picsum.photos/id/1025/800/600.jpg",
          "https://picsum.photos/id/1033/800/600.jpg",
          "https://picsum.photos/id/1042/800/600.jpg",
        ]
  );

  useEffect(() => {
    if (images && images.length) setItems(images);
  }, [images]);

  const duplicated = [...items, ...items];

  const containerRef = useRef<HTMLDivElement | null>(null);
  const [isPaused, setIsPaused] = useState(false);
  const [speed, setSpeed] = useState<number>(initialSpeed);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    let rafId = 0;

    const step = () => {
      if (!el) return;
      if (!isPaused) {
        el.scrollLeft = el.scrollLeft + speed;

        if (el.scrollLeft >= el.scrollWidth / 2) {
          el.scrollLeft = el.scrollLeft - el.scrollWidth / 2;
        }
      }
      rafId = requestAnimationFrame(step);
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [isPaused, speed]);

  return (
    <div className="relative overflow-hidden image-container">
      <div
        ref={containerRef}
        className="flex gap-5 overflow-x-auto scroll-auto whitespace-nowrap hide-scrollbar"
        onMouseEnter={() => pauseOnHover && setIsPaused(true)}
        onMouseLeave={() => pauseOnHover && setIsPaused(false)}
      >
        {duplicated.map((image, index) => (
          <div key={index} className="shrink-0" style={{ width }}>
            <img
              className="object-cover h-full w-full"
              src={image}
              alt={`scroller-${index}`}
              style={{ height }}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
