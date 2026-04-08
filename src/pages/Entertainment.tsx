import CategoryPageLayout from '@/components/CategoryPageLayout';
import { getVideosByCategory, getVideosBySubcategory } from '@/data/demoData';
import heroImg from '@/assets/hero-entertainment.jpg';

const Entertainment = () => {
  const allVids = getVideosByCategory('entertainment');
  const popular = [...allVids].sort((a, b) => {
    const p = (v: string) => { const n = parseFloat(v); return v.includes('K') ? n * 1000 : n; };
    return p(b.views) - p(a.views);
  }).slice(0, 10);

  return (
    <CategoryPageLayout
      heroSlides={[
        { image: heroImg, title: 'Entertainment', subtitle: 'Movies, music, comedy, and more from Namibia\'s finest creators.', category: `${allVids.length} titles` },
      ]}
      sections={[
        { title: '🔥 Most Popular', videos: popular },
        { title: '🎬 Movies & Short Films', videos: getVideosBySubcategory('Movies & Short Films') },
        { title: '📺 Local TV Series & Drama', videos: getVideosBySubcategory('Local TV Series & Drama') },
        { title: '😂 Stand-up Comedy', videos: getVideosBySubcategory('Stand-up Comedy') },
        { title: '🎵 Music Videos', videos: getVideosBySubcategory('Music Videos') },
        { title: '⭐ Reality Shows', videos: getVideosBySubcategory('Reality Shows') },
      ]}
    />
  );
};

export default Entertainment;
