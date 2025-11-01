import { useEffect, useState } from "react";
import InfiniteScroller from "../components/InfiniteScroller";

export default function Home() {
  const [images, setImages] = useState<string[]>([]);

  useEffect(() => {
    fetch("https://picsum.photos/v2/list?page=2&limit=6")
      .then((r) => r.json())
      .then((data) => {
        if (Array.isArray(data)) {
          const urls = data.map(
            (d: any) => `https://picsum.photos/id/${d.id}/800/600.jpg`
          );
          setImages(urls);
        }
      })
      .catch(() => {
        setImages([
          "https://picsum.photos/id/1015/800/600.jpg",
          "https://picsum.photos/id/1016/800/600.jpg",
          "https://picsum.photos/id/1025/800/600.jpg",
          "https://picsum.photos/id/1033/800/600.jpg",
          "https://picsum.photos/id/1042/800/600.jpg",
        ]);
      });
  }, []);

  return (
    <div>
      <main>
        <div className="py-6">
          <InfiniteScroller
            images={images}
            initialSpeed={0.5}
            height={400}
            width={300}
          />
        </div>
      </main>
    </div>
  );
}
