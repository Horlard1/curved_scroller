import { useState } from "react";
import InfiniteScroller from "../components/InfiniteScroller";

export default function Home() {
  const [images, setImages] = useState<string[]>([
    "https://picsum.photos/id/1015/800/600.jpg",
    "https://picsum.photos/id/1016/800/600.jpg",
    "https://picsum.photos/id/1025/800/600.jpg",
    "https://picsum.photos/id/1033/800/600.jpg",
    "https://picsum.photos/id/1042/800/600.jpg",
  ]);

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
