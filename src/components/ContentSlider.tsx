import { useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import VideoCard from './VideoCard';
import type { Video } from '@/data/demoData';

interface ContentSliderProps {
  title: string;
  videos: Video[];
  size?: 'default' | 'large';
}

const ContentSlider = ({ title, videos, size = 'default' }: ContentSliderProps) => {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (dir: 'left' | 'right') => {
    if (!scrollRef.current) return;
    const amount = dir === 'left' ? -600 : 600;
    scrollRef.current.scrollBy({ left: amount, behavior: 'smooth' });
  };

  if (!videos.length) return null;

  return (
    <section className="relative py-4">
      <h2 className="mb-4 font-heading text-xl font-bold text-foreground">{title}</h2>
      <div className="group/slider relative">
        <button
          onClick={() => scroll('left')}
          className="absolute -left-2 top-1/2 z-10 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-card/90 text-foreground shadow-lg transition-all hover:bg-primary hover:text-primary-foreground group-hover/slider:flex"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>
        <div ref={scrollRef} className="scrollbar-hide flex gap-4 overflow-x-auto pb-2">
          {videos.map((video) => (
            <VideoCard key={video.id} video={video} size={size} />
          ))}
        </div>
        <button
          onClick={() => scroll('right')}
          className="absolute -right-2 top-1/2 z-10 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-card/90 text-foreground shadow-lg transition-all hover:bg-primary hover:text-primary-foreground group-hover/slider:flex"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>
    </section>
  );
};

export default ContentSlider;
