import CategoryPageLayout from '@/components/CategoryPageLayout';
import { getVideosByCategory, getVideosBySubcategory } from '@/data/demoData';
import heroImg from '@/assets/culture.jpg';

const Culture = () => {
  const allVids = getVideosByCategory('culture');
  const popular = [...allVids].sort((a, b) => {
    const p = (v: string) => { const n = parseFloat(v); return v.includes('K') ? n * 1000 : n; };
    return p(b.views) - p(a.views);
  }).slice(0, 10);

  return (
    <CategoryPageLayout
      heroSlides={[
        { image: heroImg, title: 'Culture & Heritage', subtitle: 'Celebrate Namibia\'s rich traditions, tribal histories, and cultural diversity.', category: `${allVids.length} videos` },
      ]}
      sections={[
        { title: '🔥 Most Popular', videos: popular },
        { title: '🎭 Traditional Ceremonies', videos: getVideosBySubcategory('Traditional Ceremonies') },
        { title: '🎥 Cultural Documentaries', videos: getVideosBySubcategory('Cultural Documentaries') },
        { title: '📜 Tribal Histories', videos: getVideosBySubcategory('Tribal Histories') },
        { title: '📖 Storytelling', videos: getVideosBySubcategory('Storytelling') },
        { title: '🌍 Tourism', videos: getVideosBySubcategory('Tourism') },
      ]}
    />
  );
};

export default Culture;
