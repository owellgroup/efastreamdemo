import CategoryPageLayout from '@/components/CategoryPageLayout';
import { getVideosByCategory, getVideosBySubcategory } from '@/data/demoData';
import heroImg from '@/assets/namibian-business.jpg';

const Business = () => {
  const allVids = getVideosByCategory('business');
  const popular = [...allVids].sort((a, b) => {
    const p = (v: string) => { const n = parseFloat(v); return v.includes('K') ? n * 1000 : n; };
    return p(b.views) - p(a.views);
  }).slice(0, 10);

  return (
    <CategoryPageLayout
      heroSlides={[
        { image: heroImg, title: 'Business & Entrepreneurship', subtitle: 'Startup stories, financial literacy, and SME training for Namibian entrepreneurs.', category: `${allVids.length} videos` },
      ]}
      sections={[
        { title: '🔥 Most Popular', videos: popular },
        { title: '🚀 Startup Stories', videos: getVideosBySubcategory('Startup Stories') },
        { title: '📊 SME Training', videos: getVideosBySubcategory('SME Training') },
        { title: '💰 Financial Literacy', videos: getVideosBySubcategory('Financial Literacy') },
        { title: '🌾 Farming Training', videos: getVideosBySubcategory('Farming Training') },
        { title: '💼 Job Skills', videos: getVideosBySubcategory('Job Skills') },
      ]}
    />
  );
};

export default Business;
