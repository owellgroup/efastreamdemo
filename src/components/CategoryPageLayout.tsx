import { ReactNode } from 'react';
import HeroSlider from '@/components/HeroSlider';
import ContentSlider from '@/components/ContentSlider';
import type { Video } from '@/data/demoData';

interface CategoryPageLayoutProps {
  heroSlides: { image: string; title: string; subtitle: string; category: string }[];
  sections: { title: string; videos: Video[] }[];
  children?: ReactNode;
}

const CategoryPageLayout = ({ heroSlides, sections }: CategoryPageLayoutProps) => (
  <div className="min-h-screen">
    <HeroSlider slides={heroSlides} />
    <div className="mx-auto max-w-7xl space-y-2 px-4 py-8">
      {sections.map((s) => (
        <ContentSlider key={s.title} title={s.title} videos={s.videos} />
      ))}
    </div>
  </div>
);

export default CategoryPageLayout;
