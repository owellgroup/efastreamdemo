import CategoryPageLayout from '@/components/CategoryPageLayout';
import { getVideosByCategory, getVideosBySubcategory } from '@/data/demoData';
import heroImg from '@/assets/hero-health.jpg';

const Health = () => {
  const allVids = getVideosByCategory('health');
  const popular = [...allVids].sort((a, b) => {
    const p = (v: string) => { const n = parseFloat(v); return v.includes('K') ? n * 1000 : n; };
    return p(b.views) - p(a.views);
  }).slice(0, 10);

  return (
    <CategoryPageLayout
      heroSlides={[
        { image: heroImg, title: 'Health & Wellness', subtitle: 'Stay informed about HIV, mental health, nutrition, and disease prevention.', category: `${allVids.length} videos` },
      ]}
      sections={[
        { title: '🔥 Most Watched', videos: popular },
        { title: '🎗️ HIV Awareness', videos: getVideosBySubcategory('HIV Awareness') },
        { title: '🧠 Mental Health', videos: getVideosBySubcategory('Mental Health') },
        { title: '🥗 Nutrition & Fitness', videos: getVideosBySubcategory('Nutrition & Fitness') },
        { title: '🦠 Disease Prevention', videos: getVideosBySubcategory('Disease Prevention') },
        { title: '📣 Public Campaigns', videos: getVideosBySubcategory('Public Campaigns') },
      ]}
    />
  );
};

export default Health;
