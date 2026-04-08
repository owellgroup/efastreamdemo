import CategoryPageLayout from '@/components/CategoryPageLayout';
import { getVideosByCategory, getVideosBySubcategory } from '@/data/demoData';
import heroImg from '@/assets/hero-kids.jpg';

const Kids = () => {
  const allVids = getVideosByCategory('kids');
  const popular = [...allVids].sort((a, b) => {
    const p = (v: string) => { const n = parseFloat(v); return v.includes('K') ? n * 1000 : n; };
    return p(b.views) - p(a.views);
  }).slice(0, 10);

  return (
    <CategoryPageLayout
      heroSlides={[
        { image: heroImg, title: 'Kids & Family', subtitle: 'Fun, safe, and educational content for the little ones.', category: `${allVids.length} shows` },
      ]}
      sections={[
        { title: '⭐ Most Popular', videos: popular },
        { title: '🎨 Cartoons', videos: getVideosBySubcategory('Cartoons') },
        { title: '🔢 Educational Shows', videos: getVideosBySubcategory('Educational Shows') },
        { title: '📖 African Folktales', videos: getVideosBySubcategory('African Folktales') },
        { title: '🗣️ Language Learning', videos: getVideosBySubcategory('Language Learning') },
      ]}
    />
  );
};

export default Kids;
