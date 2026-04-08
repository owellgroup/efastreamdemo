import CategoryPageLayout from '@/components/CategoryPageLayout';
import { getVideosByCategory, getVideosBySubcategory } from '@/data/demoData';
import heroImg from '@/assets/hero-education.jpg';

const Education = () => {
  const allVids = getVideosByCategory('education');
  const popular = [...allVids].sort((a, b) => {
    const p = (v: string) => { const n = parseFloat(v); return v.includes('K') ? n * 1000 : n; };
    return p(b.views) - p(a.views);
  }).slice(0, 10);

  return (
    <CategoryPageLayout
      heroSlides={[
        { image: heroImg, title: 'Education Hub', subtitle: 'From Grade 1 to university — learn anytime, anywhere in Namibia.', category: `${allVids.length} lessons` },
      ]}
      sections={[
        { title: '🔥 Most Popular Lessons', videos: popular },
        { title: '📚 Grade 1–12 Lessons', videos: getVideosBySubcategory('Grade 1-12 Lessons') },
        { title: '📝 Exam Revision', videos: getVideosBySubcategory('Exam Revision') },
        { title: '🎓 University Lectures (UNAM, NUST)', videos: getVideosBySubcategory('University Lectures') },
        { title: '💻 Skills Training', videos: getVideosBySubcategory('Skills Training') },
      ]}
    />
  );
};

export default Education;
