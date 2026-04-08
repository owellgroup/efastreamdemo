import { Play } from 'lucide-react';
import type { Video } from '@/data/demoData';

interface VideoCardProps {
  video: Video;
  size?: 'default' | 'large';
  onPlay?: () => void;
}

const VideoCard = ({ video, size = 'default', onPlay }: VideoCardProps) => {
  const isLarge = size === 'large';

  return (
    <div
      onClick={onPlay}
      className={`group relative flex-shrink-0 cursor-pointer overflow-hidden rounded-lg transition-all duration-300 hover:scale-105 hover:shadow-[var(--shadow-gold)] ${
        isLarge ? 'w-[320px]' : 'w-[240px]'
      }`}
    >
      <div className={`relative ${isLarge ? 'h-[180px]' : 'h-[135px]'} overflow-hidden`}>
        <img
          src={video.thumbnail}
          alt={video.title}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
        <div className="absolute inset-0 flex items-center justify-center opacity-0 transition-opacity duration-300 group-hover:opacity-100">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary">
            <Play className="h-5 w-5 fill-primary-foreground text-primary-foreground" />
          </div>
        </div>
        {video.isLive && (
          <div className="absolute left-2 top-2 flex items-center gap-1 rounded bg-live px-2 py-0.5 text-xs font-bold text-foreground">
            <span className="live-pulse inline-block h-2 w-2 rounded-full bg-foreground" />
            LIVE
          </div>
        )}
        <span className="absolute bottom-2 right-2 rounded bg-background/80 px-1.5 py-0.5 text-xs font-medium text-foreground">
          {video.duration}
        </span>
      </div>
      <div className="bg-card p-3">
        <h3 className="line-clamp-2 text-sm font-medium text-foreground">{video.title}</h3>
        <p className="mt-1 text-xs text-muted-foreground">{video.views} views</p>
      </div>
    </div>
  );
};

export default VideoCard;
