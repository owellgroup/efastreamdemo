import CategoryPageLayout from '@/components/CategoryPageLayout';
import { getVideosByCategory, getVideosBySubcategory } from '@/data/demoData';
import heroImg from '@/assets/president.jpg';

const Government = () => {
  const allVids = getVideosByCategory('government');
  const popular = [...allVids].sort((a, b) => {
    const p = (v: string) => { const n = parseFloat(v); return v.includes('K') ? n * 1000 : n; };
    return p(b.views) - p(a.views);
  }).slice(0, 10);

  return (
    <CategoryPageLayout
      heroSlides={[
        { image: heroImg, title: 'Government & Public Services', subtitle: 'Stay informed with presidential addresses, parliament sessions, and national updates.', category: `${allVids.length} videos` },
      ]}
      sections={[
        { title: '🔥 Most Viewed', videos: popular },
        { title: '🏛️ Presidential Addresses', videos: getVideosBySubcategory('Presidential Addresses') },
        { title: '🏛️ Parliament Sessions', videos: getVideosBySubcategory('Parliament Sessions') },
        { title: '📢 Public Announcements', videos: getVideosBySubcategory('Public Announcements') },
        { title: '📋 Policy Explainers', videos: getVideosBySubcategory('Policy Explainers') },
        { title: '🚀 National Development Updates', videos: getVideosBySubcategory('National Development Updates') },
      ]}
    />
  );
};

export default Government;
