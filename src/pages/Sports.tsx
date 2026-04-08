import CategoryPageLayout from '@/components/CategoryPageLayout';
import { getVideosByCategory, getVideosBySubcategory } from '@/data/demoData';
import heroImg from '@/assets/namibian-sport.jpg';

const Sports = () => {
  const allVids = getVideosByCategory('sports');
  const popular = [...allVids].sort((a, b) => {
    const p = (v: string) => { const n = parseFloat(v); return v.includes('K') ? n * 1000 : n; };
    return p(b.views) - p(a.views);
  }).slice(0, 10);

  return (
    <CategoryPageLayout
      heroSlides={[
        { image: heroImg, title: 'Sports', subtitle: 'Live football, school sports, match highlights, and analysis.', category: `${allVids.length} events` },
      ]}
      sections={[
        { title: '🔥 Most Watched', videos: popular },
        { title: '⚽ Local Football Leagues', videos: getVideosBySubcategory('Local Football Leagues') },
        { title: '🏫 School Sports', videos: getVideosBySubcategory('School Sports') },
        { title: '📊 Highlights & Analysis', videos: getVideosBySubcategory('Highlights & Analysis') },
        { title: '🔴 Live Events', videos: getVideosBySubcategory('Live Events') },
      ]}
    />
  );
};

export default Sports;
