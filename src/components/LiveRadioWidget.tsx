import { Radio } from 'lucide-react';

const LiveRadioWidget = () => (
  <div className="fixed bottom-6 right-6 z-40 flex items-center gap-3 rounded-full bg-card/90 px-4 py-2 shadow-lg backdrop-blur-lg border border-border">
    <div className="relative flex items-center justify-center">
      <Radio className="h-5 w-5 text-primary" />
      <span className="live-pulse absolute -right-0.5 -top-0.5 h-2.5 w-2.5 rounded-full bg-live" />
    </div>
    <div>
      <p className="text-xs font-bold text-foreground">LIVE FM Radio</p>
      <p className="text-[10px] text-muted-foreground">Namibia FM • Now Playing</p>
    </div>
    <button className="rounded-full bg-primary p-1.5 text-primary-foreground">
      <svg className="h-3 w-3" viewBox="0 0 24 24" fill="currentColor"><polygon points="5 3 19 12 5 21 5 3"/></svg>
    </button>
  </div>
);

export default LiveRadioWidget;
