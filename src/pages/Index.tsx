import HeroSlider from '@/components/HeroSlider';
import ContentSlider from '@/components/ContentSlider';
import LiveRadioWidget from '@/components/LiveRadioWidget';
import { getTrending, getNewReleases, getLive, videos, getVideosByCategory, getVideosBySubcategory } from '@/data/demoData';
import heroEntertainment from '@/assets/hero-entertainment.jpg';
import heroEducation from '@/assets/hero-education.jpg';
import heroKids from '@/assets/hero-kids.jpg';

const heroSlides = [
  { image: heroEntertainment, title: 'Windhoek Street Stories', subtitle: 'A gripping tale of life, love, and dreams in Namibia\'s capital city.', category: 'New Movie' },
  { image: heroEducation, title: 'Learn & Grow with Efa', subtitle: 'Grade 1–12 lessons, university lectures, and skills training — all in one place.', category: 'Education' },
  { image: heroKids, title: 'Fun for the Whole Family', subtitle: 'Cartoons, folktales, and language learning for kids of all ages.', category: 'Kids & Family' },
];

const recommended = videos.filter(v => v.status === 'approved' && ['entertainment', 'culture', 'sports'].includes(v.category)).slice(0, 12);
const editorPicks = videos.filter(v => v.status === 'approved' && ['culture', 'education', 'health'].includes(v.category)).sort(() => 0.5 - Math.random()).slice(0, 10);
const topMovies = getVideosBySubcategory('Movies & Short Films');
const topMusic = getVideosBySubcategory('Music Videos');
const kidsContent = getVideosByCategory('kids').slice(0, 8);
const govContent = getVideosByCategory('government').slice(0, 8);

const Index = () => (
  <div className="min-h-screen">
    <HeroSlider slides={heroSlides} />
    <div className="mx-auto max-w-7xl space-y-2 px-4 py-8">
      <ContentSlider title="🔥 Trending Now" videos={getTrending()} size="large" />
      <ContentSlider title="🆕 New Releases" videos={getNewReleases()} />
      {getLive().length > 0 && <ContentSlider title="🔴 Live Now" videos={getLive()} size="large" />}
      <ContentSlider title="🎬 Top Movies & Films" videos={topMovies} />
      <ContentSlider title="✨ Recommended for You" videos={recommended} size="large" />
      <ContentSlider title="🎵 Music Videos" videos={topMusic} />
      <ContentSlider title="⭐ Editor's Picks" videos={editorPicks} />
      <ContentSlider title="👶 Kids & Family" videos={kidsContent} />
      <ContentSlider title="🏛️ Government & Public" videos={govContent} />
    </div>
    <LiveRadioWidget />
  </div>
);

export default Index;
