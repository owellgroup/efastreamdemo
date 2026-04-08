import cultureImg from '@/assets/culture.jpg';
import businessImg from '@/assets/namibian-business.jpg';
import sportImg from '@/assets/namibian-sport.jpg';
import presidentImg from '@/assets/president.jpg';

// Entertainment generated images
import entMovie1 from '@/assets/ent-movie1.jpg';
import entMovie2 from '@/assets/ent-movie2.jpg';
import entMovie3 from '@/assets/ent-movie3.jpg';
import entMovie4 from '@/assets/ent-movie4.jpg';
import entMovie5 from '@/assets/ent-movie5.jpg';
import entMovie6 from '@/assets/ent-movie6.jpg';
import entDrama1 from '@/assets/ent-drama1.jpg';
import entDrama2 from '@/assets/ent-drama2.jpg';
import entDrama3 from '@/assets/ent-drama3.jpg';
import entDrama4 from '@/assets/ent-drama4.jpg';
import entDrama5 from '@/assets/ent-drama5.jpg';
import entComedy1 from '@/assets/ent-comedy1.jpg';
import entComedy2 from '@/assets/ent-comedy2.jpg';
import entComedy3 from '@/assets/ent-comedy3.jpg';
import entComedy4 from '@/assets/ent-comedy4.jpg';
import entComedy5 from '@/assets/ent-comedy5.jpg';
import entMusic1 from '@/assets/ent-music1.jpg';
import entMusic2 from '@/assets/ent-music2.jpg';
import entMusic3 from '@/assets/ent-music3.jpg';
import entMusic4 from '@/assets/ent-music4.jpg';
import entMusic5 from '@/assets/ent-music5.jpg';
import entMusic6 from '@/assets/ent-music6.jpg';
import entMusic7b from '@/assets/ent-music7b.jpg';
import entReality1 from '@/assets/ent-reality1.jpg';
import entReality2 from '@/assets/ent-reality2.jpg';
import entReality3 from '@/assets/ent-reality3.jpg';
import entReality4 from '@/assets/ent-reality4.jpg';

// Culture generated images
import culCeremony3 from '@/assets/cul-ceremony3.jpg';
import culCeremony4 from '@/assets/cul-ceremony4.jpg';
import culDocu1 from '@/assets/cul-docu1.jpg';
import culDocu3 from '@/assets/cul-docu3.jpg';
import culTribal1 from '@/assets/cul-tribal1.jpg';
import culTribal3 from '@/assets/cul-tribal3.jpg';
import culStory1 from '@/assets/cul-story1.jpg';
import culTourism1 from '@/assets/cul-tourism1.jpg';
import culTourism4 from '@/assets/cul-tourism4.jpg';

// Business generated images
import bizStartup4 from '@/assets/biz-startup4.jpg';
import bizSme1 from '@/assets/biz-sme1.jpg';
import bizSme3 from '@/assets/biz-sme3.jpg';
import bizFinance1 from '@/assets/biz-finance1.jpg';
import bizJobs1 from '@/assets/biz-jobs1.jpg';
import bizJobs3 from '@/assets/biz-jobs3.jpg';

// Health generated images
import healthCovid from '@/assets/health-covid.jpg';
import healthMalaria from '@/assets/health-malaria.jpg';
import healthHepb from '@/assets/health-hepb.jpg';
import healthMaternal from '@/assets/health-maternal.jpg';
import healthTobacco from '@/assets/health-tobacco.jpg';

// Kids generated images
import kidsLion from '@/assets/kids-lion.jpg';
import kidsAbc from '@/assets/kids-abc.jpg';
import kidsAnimals from '@/assets/kids-animals.jpg';
import kidsTateNana from '@/assets/kids-tate-nana.jpg';
import kidsDesertExplorers from '@/assets/kids-desert-explorers.jpg';
import kidsNumbers from '@/assets/kids-numbers.jpg';
import kidsScience from '@/assets/kids-science.jpg';
import kidsHare from '@/assets/kids-hare.jpg';
import kidsTortoise from '@/assets/kids-tortoise.jpg';
import kidsMoonStars from '@/assets/kids-moon-stars.jpg';
import kidsOshiwambo from '@/assets/kids-oshiwambo.jpg';
import kidsAfrikaans from '@/assets/kids-afrikaans.jpg';
import kidsDamara from '@/assets/kids-damara.jpg';

// Education generated images
import eduNust from '@/assets/edu-nust.jpg';
import eduWelding from '@/assets/edu-welding.jpg';

// Business generated images (additional)
import bizCvWorkshop from '@/assets/biz-cv-workshop.jpg';
import bizNsx from '@/assets/biz-nsx.jpg';

// Culture generated images (additional)
import culBaster from '@/assets/cul-baster.jpg';
import culFireside from '@/assets/cul-fireside.jpg';
import culOldman from '@/assets/cul-oldman.jpg';

// Government generated images
import govHydrogen from '@/assets/gov-hydrogen.jpg';

// Sports generated images
import sptFootball4 from '@/assets/spt-football4.jpg';
import sptFootball5 from '@/assets/spt-football5.jpg';
import sptSchool1 from '@/assets/spt-school1.jpg';
import sptSchool3 from '@/assets/spt-school3.jpg';
import sptHighlights1 from '@/assets/spt-highlights1.jpg';
import sptHighlights3 from '@/assets/spt-highlights3.jpg';
import sptLive1 from '@/assets/spt-live1.jpg';
import sptLive2 from '@/assets/spt-live2.jpg';
import sptLive3 from '@/assets/spt-live3.jpg';

export interface Video {
  id: string;
  title: string;
  category: string;
  subcategory: string;
  duration: string;
  views: string;
  thumbnail: string;
  isLive?: boolean;
  uploadDate: string;
  status: 'approved' | 'pending' | 'rejected';
  uploader: string;
}

// Use Unsplash for relevant, high-quality thumbnails
const u = (query: string, id: number) =>
  `https://images.unsplash.com/photo-${query}?w=400&h=225&fit=crop&auto=format&q=80`;

// Curated Unsplash photo IDs by topic
const img = {
  // Entertainment - Movies & Films (generated)
  movie1: entMovie1,
  movie2: entMovie2,
  movie3: entMovie3,
  movie4: entMovie4,
  movie5: entMovie5,
  movie6: entMovie6,
  // TV/Drama (generated)
  drama1: entDrama1,
  drama2: entDrama2,
  drama3: entDrama3,
  drama4: entDrama4,
  drama5: entDrama5,
  // Comedy (generated)
  comedy1: entComedy1,
  comedy2: entComedy2,
  comedy3: entComedy3,
  comedy4: entComedy4,
  comedy5: entComedy5,
  // Music (generated)
  music1: entMusic1,
  music2: entMusic2,
  music3: entMusic3,
  music4: entMusic4,
  music5: entMusic5,
  music6: entMusic6,
  music7: entMusic7b,
  // Reality (generated)
  reality1: entReality1,
  reality2: entReality2,
  reality3: entReality3,
  reality4: entReality4,
  // Education
  math1: u('1635070041078-e363dbe005cb', 1),
  math2: u('1509228468518-180dd4864904', 2),
  math3: u('1596495577886-d920f1fb7238', 3),
  science1: u('1532094349884-543bc11b234d', 1),
  science2: u('1628595351029-c2bf17511435', 2),
  science3: u('1507413245164-6160d8298b31', 3),
  exam1: u('1434030216411-0b793f4b4173', 1),
  exam2: u('1456513080510-7bf3a84b82f8', 2),
  exam3: u('1503676260728-1c00da094a0b', 3),
  uni1: u('1541339907198-e08756dedf3f', 1),
  uni2: eduNust,
  uni3: u('1562774053-701939374585', 3),
  uni4: u('1498243691581-b145c3f54a5a', 4),
  skills1: u('1461749280684-dccba630e2f6', 1),
  skills2: u('1581092918056-0c4c3acd3789', 2),
  skills3: u('1586281380349-632531db7ed4', 3),
  skills4: eduWelding,
  skills5: u('1542601906990-b4d3fb778b09', 5),
  // Government
  pres1: presidentImg,
  pres2: presidentImg,
  pres3: presidentImg,
  parl1: presidentImg,
  parl2: u('1541872703-74c5e44368f9', 2),
  parl3: u('1523995462485-3d171b5c8fa9', 3),
  announce1: presidentImg,
  announce2: u('1557804506-669a67965ba0', 2),
  policy1: presidentImg,
  policy2: govHydrogen,
  policy3: u('1486312338219-ce68d2c6f44d', 3),
  devt1: u('1504307651254-35680f356dfd', 1),
  devt2: u('1581094794329-c8112a89af12', 2),
  devt3: u('1503387762-592deb58ef4e', 3),
  // Kids
  cartoon1: kidsTateNana,
  cartoon2: kidsAnimals,
  cartoon3: kidsLion,
  cartoon4: kidsDesertExplorers,
  edkids1: kidsNumbers,
  edkids2: kidsScience,
  edkids3: kidsAbc,
  folktale1: kidsHare,
  folktale2: kidsTortoise,
  folktale3: kidsMoonStars,
  langkids1: kidsOshiwambo,
  langkids2: kidsAfrikaans,
  langkids3: kidsDamara,
  // Health
  hiv1: u('1559757175-5700dde675bc', 1),
  hiv2: u('1576091160399-112ba8d25d1d', 2),
  hiv3: u('1579684385127-1ef15d508118', 3),
  mental1: u('1506126613408-eca07ce68773', 1),
  mental2: u('1544367567-0f2fcb009e0b', 2),
  mental3: u('1571019613454-1cb2f99b2d8b', 3),
  nutrition1: u('1490645935967-10de6ba17061', 1),
  nutrition2: u('1517836357463-d25dfeac3438', 2),
  nutrition3: u('1498837167922-ddd27525d352', 3),
  nutrition4: u('1571019614242-c5c5dee9f50b', 4),
  disease1: healthMalaria,
  disease2: u('1583947215259-38e31be8751f', 2),
  disease3: u('1576765608535-5f04d1e3f289', 3),
  disease4: healthHepb,
  campaign1: healthCovid,
  campaign2: u('1576091160550-2173dba999ef', 2),
  campaign3: healthMaternal,
  campaign4: healthTobacco,
  // Culture
  ceremony1: cultureImg,
  ceremony2: cultureImg,
  ceremony3: culCeremony3,
  ceremony4: culCeremony4,
  docu1: culDocu1,
  docu2: u('1547471080-7cc2caa01a7e', 2),
  docu3: culDocu3,
  docu4: u('1504432842672-1a79f78e4084', 4),
  tribal1: culTribal1,
  tribal2: culBaster,
  tribal3: culTribal3,
  story1: culStory1,
  story2: culFireside,
  story3: culOldman,
  tourism1: culTourism1,
  tourism2: u('1547471080-7cc2caa01a7e', 2),
  tourism3: u('1504432842672-1a79f78e4084', 3),
  tourism4: culTourism4,
  tourism5: u('1523805009345-7448845a9e53', 5),
  // Business
  startup1: businessImg,
  startup2: businessImg,
  startup3: u('1559136555-9303baea8ebd', 3),
  startup4: bizStartup4,
  sme1: bizSme1,
  sme2: u('1517245386807-bb43f82c33c4', 2),
  sme3: bizSme3,
  finance1: bizFinance1,
  finance2: bizNsx,
  finance3: u('1526304640581-d334cdbbf45e', 3),
  farming1: u('1500595046743-cd271d694d30', 1),
  farming2: u('1574943320219-553eb213f72d', 2),
  farming3: u('1464226184884-fa280b87c399', 3),
  jobs1: bizJobs1,
  jobs2: bizCvWorkshop,
  jobs3: bizJobs3,
  // Sports
  football1: sportImg,
  football2: sportImg,
  football3: u('1574629810360-7efbbe195018', 3),
  football4: sptFootball4,
  football5: sptFootball5,
  school1: sptSchool1,
  school2: u('1571019613454-1cb2f99b2d8b', 2),
  school3: sptSchool3,
  highlights1: sptHighlights1,
  highlights2: u('1508098682722-e99c643e7f76', 2),
  highlights3: sptHighlights3,
  highlights4: u('1553778263-73a83bab9b0c', 4),
  live1: sptLive1,
  live2: sptLive2,
  live3: sptLive3,
};

export const videos: Video[] = [
  // ─── ENTERTAINMENT ────────────────────────────────────
  // Movies & Short Films
  { id: 'e1', title: 'Windhoek Street Stories', category: 'entertainment', subcategory: 'Movies & Short Films', duration: '1:42:00', views: '124K', thumbnail: img.movie1, uploadDate: '2026-04-01', status: 'approved', uploader: 'partner@efastream.com' },
  { id: 'e2', title: 'Desert Love - A Namibian Romance', category: 'entertainment', subcategory: 'Movies & Short Films', duration: '1:55:00', views: '89K', thumbnail: img.movie2, uploadDate: '2026-03-28', status: 'approved', uploader: 'partner@efastream.com' },
  { id: 'e2b', title: 'Sand Dune Secrets', category: 'entertainment', subcategory: 'Movies & Short Films', duration: '1:38:00', views: '76K', thumbnail: img.movie3, uploadDate: '2026-03-22', status: 'approved', uploader: 'partner@efastream.com' },
  { id: 'e2c', title: 'The Last Sunrise', category: 'entertainment', subcategory: 'Movies & Short Films', duration: '1:28:00', views: '102K', thumbnail: img.movie4, uploadDate: '2026-03-15', status: 'approved', uploader: 'partner@efastream.com' },
  { id: 'e2d', title: 'Omaheke Dreams', category: 'entertainment', subcategory: 'Movies & Short Films', duration: '2:05:00', views: '58K', thumbnail: img.movie5, uploadDate: '2026-03-10', status: 'approved', uploader: 'partner@efastream.com' },
  { id: 'e2e', title: 'Namibian Noir: Shadows of Windhoek', category: 'entertainment', subcategory: 'Movies & Short Films', duration: '1:50:00', views: '143K', thumbnail: img.movie6, uploadDate: '2026-04-05', status: 'approved', uploader: 'partner@efastream.com' },

  // Local TV Series & Drama
  { id: 'e3', title: 'The Katutura Chronicles', category: 'entertainment', subcategory: 'Local TV Series & Drama', duration: '45:00', views: '201K', thumbnail: img.drama1, uploadDate: '2026-04-03', status: 'approved', uploader: 'partner@efastream.com' },
  { id: 'e4', title: 'Oshana Nights S2 E5', category: 'entertainment', subcategory: 'Local TV Series & Drama', duration: '52:00', views: '156K', thumbnail: img.drama2, uploadDate: '2026-04-02', status: 'approved', uploader: 'partner@efastream.com' },
  { id: 'e4b', title: 'Township Tales S1 E1', category: 'entertainment', subcategory: 'Local TV Series & Drama', duration: '48:00', views: '134K', thumbnail: img.drama3, uploadDate: '2026-03-30', status: 'approved', uploader: 'partner@efastream.com' },
  { id: 'e4c', title: 'Love in Swakopmund', category: 'entertainment', subcategory: 'Local TV Series & Drama', duration: '44:00', views: '167K', thumbnail: img.drama4, uploadDate: '2026-03-26', status: 'approved', uploader: 'partner@efastream.com' },
  { id: 'e4d', title: 'Rundu River Stories S3', category: 'entertainment', subcategory: 'Local TV Series & Drama', duration: '50:00', views: '112K', thumbnail: img.drama5, uploadDate: '2026-03-20', status: 'approved', uploader: 'partner@efastream.com' },

  // Stand-up Comedy
  { id: 'e5', title: 'Laugh Out Loud Windhoek', category: 'entertainment', subcategory: 'Stand-up Comedy', duration: '1:10:00', views: '67K', thumbnail: img.comedy1, uploadDate: '2026-03-25', status: 'approved', uploader: 'partner@efastream.com' },
  { id: 'e6', title: 'Namibian Comedy Night Live', category: 'entertainment', subcategory: 'Stand-up Comedy', duration: '58:00', views: '45K', thumbnail: img.comedy2, uploadDate: '2026-03-20', status: 'approved', uploader: 'partner@efastream.com' },
  { id: 'e6b', title: 'The Namibian Joker Tour', category: 'entertainment', subcategory: 'Stand-up Comedy', duration: '1:05:00', views: '88K', thumbnail: img.comedy3, uploadDate: '2026-03-18', status: 'approved', uploader: 'partner@efastream.com' },
  { id: 'e6c', title: 'Etosha Comedy Fest', category: 'entertainment', subcategory: 'Stand-up Comedy', duration: '55:00', views: '72K', thumbnail: img.comedy4, uploadDate: '2026-03-12', status: 'approved', uploader: 'partner@efastream.com' },
  { id: 'e6d', title: 'Stand Up Namibia S2', category: 'entertainment', subcategory: 'Stand-up Comedy', duration: '1:02:00', views: '53K', thumbnail: img.comedy5, uploadDate: '2026-03-08', status: 'approved', uploader: 'partner@efastream.com' },

  // Music Videos
  { id: 'e7', title: 'Afrobeats Namibia Vol. 3', category: 'entertainment', subcategory: 'Music Videos', duration: '4:30', views: '312K', thumbnail: img.music1, uploadDate: '2026-04-05', status: 'approved', uploader: 'partner@efastream.com' },
  { id: 'e8', title: 'Gospel Praise Windhoek', category: 'entertainment', subcategory: 'Music Videos', duration: '5:12', views: '98K', thumbnail: img.music2, uploadDate: '2026-04-04', status: 'approved', uploader: 'partner@efastream.com' },
  { id: 'e9', title: 'Kwaito Legends Mix', category: 'entertainment', subcategory: 'Music Videos', duration: '3:45', views: '220K', thumbnail: img.music3, uploadDate: '2026-03-30', status: 'approved', uploader: 'partner@efastream.com' },
  { id: 'e9b', title: 'Namibian Hip Hop Cypher', category: 'entertainment', subcategory: 'Music Videos', duration: '6:15', views: '187K', thumbnail: img.music4, uploadDate: '2026-03-28', status: 'approved', uploader: 'partner@efastream.com' },
  { id: 'e9c', title: 'Damara Punch - Desert Fire', category: 'entertainment', subcategory: 'Music Videos', duration: '4:02', views: '256K', thumbnail: img.music5, uploadDate: '2026-03-24', status: 'approved', uploader: 'partner@efastream.com' },
  { id: 'e9d', title: 'Sunday Worship Anthem', category: 'entertainment', subcategory: 'Music Videos', duration: '5:45', views: '134K', thumbnail: img.music6, uploadDate: '2026-03-20', status: 'approved', uploader: 'partner@efastream.com' },
  { id: 'e9e', title: 'Afro-Pop Summer Vibes', category: 'entertainment', subcategory: 'Music Videos', duration: '3:58', views: '298K', thumbnail: img.music7, uploadDate: '2026-03-16', status: 'approved', uploader: 'partner@efastream.com' },

  // Reality Shows
  { id: 'e10', title: "Namibia's Got Talent S3", category: 'entertainment', subcategory: 'Reality Shows', duration: '1:05:00', views: '178K', thumbnail: img.reality1, uploadDate: '2026-04-06', status: 'approved', uploader: 'admin@efastream.com' },
  { id: 'e10b', title: 'Namibian Bachelor S1', category: 'entertainment', subcategory: 'Reality Shows', duration: '58:00', views: '145K', thumbnail: img.reality2, uploadDate: '2026-04-01', status: 'approved', uploader: 'partner@efastream.com' },
  { id: 'e10c', title: 'Desert Survivor Challenge', category: 'entertainment', subcategory: 'Reality Shows', duration: '1:12:00', views: '198K', thumbnail: img.reality3, uploadDate: '2026-03-28', status: 'approved', uploader: 'partner@efastream.com' },
  { id: 'e10d', title: 'Cook Namibia S2 E8', category: 'entertainment', subcategory: 'Reality Shows', duration: '48:00', views: '112K', thumbnail: img.reality4, uploadDate: '2026-03-22', status: 'approved', uploader: 'partner@efastream.com' },

  // ─── EDUCATION ─────────────────────────────────────────
  // Grade 1-12 Lessons
  { id: 'ed1', title: 'Grade 10 Mathematics - Algebra', category: 'education', subcategory: 'Grade 1-12 Lessons', duration: '35:00', views: '45K', thumbnail: img.math1, uploadDate: '2026-04-01', status: 'approved', uploader: 'partner@efastream.com' },
  { id: 'ed6', title: 'Oshiwambo Learning Basics', category: 'education', subcategory: 'Grade 1-12 Lessons', duration: '28:00', views: '34K', thumbnail: img.math2, uploadDate: '2026-04-04', status: 'approved', uploader: 'partner@efastream.com' },
  { id: 'ed1b', title: 'Grade 8 English Literature', category: 'education', subcategory: 'Grade 1-12 Lessons', duration: '40:00', views: '38K', thumbnail: img.math3, uploadDate: '2026-03-30', status: 'approved', uploader: 'partner@efastream.com' },
  { id: 'ed1c', title: 'Grade 5 Natural Science', category: 'education', subcategory: 'Grade 1-12 Lessons', duration: '32:00', views: '29K', thumbnail: img.science1, uploadDate: '2026-03-28', status: 'approved', uploader: 'partner@efastream.com' },
  { id: 'ed1d', title: 'Grade 11 Biology - Genetics', category: 'education', subcategory: 'Grade 1-12 Lessons', duration: '45:00', views: '52K', thumbnail: img.science2, uploadDate: '2026-03-25', status: 'approved', uploader: 'partner@efastream.com' },
  { id: 'ed1e', title: 'Grade 3 Basic Mathematics', category: 'education', subcategory: 'Grade 1-12 Lessons', duration: '25:00', views: '41K', thumbnail: img.science3, uploadDate: '2026-03-22', status: 'approved', uploader: 'partner@efastream.com' },

  // Exam Revision
  { id: 'ed3', title: 'NSSC Exam Prep - English', category: 'education', subcategory: 'Exam Revision', duration: '55:00', views: '62K', thumbnail: img.exam1, uploadDate: '2026-04-02', status: 'approved', uploader: 'partner@efastream.com' },
  { id: 'ed3b', title: 'NSSC Math Paper 1 Walkthrough', category: 'education', subcategory: 'Exam Revision', duration: '1:05:00', views: '78K', thumbnail: img.exam2, uploadDate: '2026-03-29', status: 'approved', uploader: 'partner@efastream.com' },
  { id: 'ed3c', title: 'Physical Science Exam Tips', category: 'education', subcategory: 'Exam Revision', duration: '48:00', views: '55K', thumbnail: img.exam3, uploadDate: '2026-03-25', status: 'approved', uploader: 'partner@efastream.com' },
  { id: 'ed3d', title: 'Grade 12 Geography Revision', category: 'education', subcategory: 'Exam Revision', duration: '42:00', views: '33K', thumbnail: img.math1, uploadDate: '2026-03-20', status: 'approved', uploader: 'partner@efastream.com' },
  { id: 'ed3e', title: 'History Paper 2 Key Topics', category: 'education', subcategory: 'Exam Revision', duration: '50:00', views: '44K', thumbnail: img.math2, uploadDate: '2026-03-18', status: 'approved', uploader: 'partner@efastream.com' },

  // University Lectures
  { id: 'ed4', title: 'UNAM Computer Science Lecture', category: 'education', subcategory: 'University Lectures', duration: '1:20:00', views: '23K', thumbnail: img.uni1, uploadDate: '2026-03-27', status: 'approved', uploader: 'partner@efastream.com' },
  { id: 'ed5', title: 'NUST Engineering Basics', category: 'education', subcategory: 'University Lectures', duration: '1:15:00', views: '19K', thumbnail: img.uni2, uploadDate: '2026-03-25', status: 'approved', uploader: 'admin@efastream.com' },
  { id: 'ed4b', title: 'UNAM Law Faculty - Constitutional Law', category: 'education', subcategory: 'University Lectures', duration: '1:30:00', views: '17K', thumbnail: img.uni3, uploadDate: '2026-03-22', status: 'approved', uploader: 'partner@efastream.com' },
  { id: 'ed4c', title: 'IUM Business Management 101', category: 'education', subcategory: 'University Lectures', duration: '1:10:00', views: '21K', thumbnail: img.uni4, uploadDate: '2026-03-19', status: 'approved', uploader: 'partner@efastream.com' },
  { id: 'ed4d', title: 'NUST Architecture Design', category: 'education', subcategory: 'University Lectures', duration: '1:25:00', views: '14K', thumbnail: img.uni1, uploadDate: '2026-03-15', status: 'approved', uploader: 'partner@efastream.com' },

  // Skills Training
  { id: 'ed7', title: 'Intro to Python Coding', category: 'education', subcategory: 'Skills Training', duration: '45:00', views: '51K', thumbnail: img.skills1, uploadDate: '2026-04-03', status: 'approved', uploader: 'partner@efastream.com' },
  { id: 'ed8', title: 'Agriculture in Namibia', category: 'education', subcategory: 'Skills Training', duration: '38:00', views: '28K', thumbnail: img.skills2, uploadDate: '2026-03-26', status: 'approved', uploader: 'partner@efastream.com' },
  { id: 'ed7b', title: 'Web Development for Beginners', category: 'education', subcategory: 'Skills Training', duration: '55:00', views: '63K', thumbnail: img.skills3, uploadDate: '2026-03-28', status: 'approved', uploader: 'partner@efastream.com' },
  { id: 'ed7c', title: 'Welding & Metalwork Training', category: 'education', subcategory: 'Skills Training', duration: '42:00', views: '22K', thumbnail: img.skills4, uploadDate: '2026-03-22', status: 'approved', uploader: 'partner@efastream.com' },
  { id: 'ed7d', title: 'Digital Marketing Masterclass', category: 'education', subcategory: 'Skills Training', duration: '1:00:00', views: '47K', thumbnail: img.skills5, uploadDate: '2026-03-18', status: 'approved', uploader: 'partner@efastream.com' },
  { id: 'ed2', title: 'Grade 12 Physical Science', category: 'education', subcategory: 'Grade 1-12 Lessons', duration: '42:00', views: '38K', thumbnail: img.science1, uploadDate: '2026-03-29', status: 'approved', uploader: 'partner@efastream.com' },

  // ─── GOVERNMENT ────────────────────────────────────────
  { id: 'g1', title: 'Presidential Address 2026', category: 'government', subcategory: 'Presidential Addresses', duration: '45:00', views: '340K', thumbnail: img.pres1, uploadDate: '2026-04-05', status: 'approved', uploader: 'admin@efastream.com' },
  { id: 'g1b', title: 'State of the Nation Address', category: 'government', subcategory: 'Presidential Addresses', duration: '1:15:00', views: '289K', thumbnail: img.pres2, uploadDate: '2026-03-15', status: 'approved', uploader: 'admin@efastream.com' },
  { id: 'g1c', title: 'Independence Day Presidential Speech', category: 'government', subcategory: 'Presidential Addresses', duration: '35:00', views: '456K', thumbnail: img.pres3, uploadDate: '2026-03-21', status: 'approved', uploader: 'admin@efastream.com' },
  { id: 'g1d', title: 'Presidential Visit to Oshakati', category: 'government', subcategory: 'Presidential Addresses', duration: '28:00', views: '178K', thumbnail: img.pres1, uploadDate: '2026-03-10', status: 'approved', uploader: 'admin@efastream.com' },

  { id: 'g2', title: 'Parliament Budget Session', category: 'government', subcategory: 'Parliament Sessions', duration: '2:30:00', views: '89K', thumbnail: img.parl1, uploadDate: '2026-04-03', status: 'approved', uploader: 'admin@efastream.com' },
  { id: 'g3', title: 'Namibia Parliament Live', category: 'government', subcategory: 'Parliament Sessions', duration: 'LIVE', views: '12K', thumbnail: img.parl2, isLive: true, uploadDate: '2026-04-07', status: 'approved', uploader: 'admin@efastream.com' },
  { id: 'g2b', title: 'National Assembly Debate - Education', category: 'government', subcategory: 'Parliament Sessions', duration: '1:45:00', views: '67K', thumbnail: img.parl3, uploadDate: '2026-03-28', status: 'approved', uploader: 'admin@efastream.com' },
  { id: 'g2c', title: 'Senate Committee - Land Reform', category: 'government', subcategory: 'Parliament Sessions', duration: '2:10:00', views: '54K', thumbnail: img.parl1, uploadDate: '2026-03-22', status: 'approved', uploader: 'admin@efastream.com' },

  { id: 'g5', title: 'Water Crisis Update', category: 'government', subcategory: 'Public Announcements', duration: '15:00', views: '145K', thumbnail: img.announce1, uploadDate: '2026-04-06', status: 'approved', uploader: 'admin@efastream.com' },
  { id: 'g5b', title: 'Drought Emergency Declaration', category: 'government', subcategory: 'Public Announcements', duration: '20:00', views: '234K', thumbnail: img.announce2, uploadDate: '2026-03-30', status: 'approved', uploader: 'admin@efastream.com' },
  { id: 'g5c', title: 'COVID-19 Guidelines Update', category: 'government', subcategory: 'Public Announcements', duration: '12:00', views: '198K', thumbnail: img.announce1, uploadDate: '2026-03-25', status: 'approved', uploader: 'admin@efastream.com' },
  { id: 'g5d', title: 'Election Date Announcement', category: 'government', subcategory: 'Public Announcements', duration: '10:00', views: '312K', thumbnail: img.announce2, uploadDate: '2026-03-20', status: 'approved', uploader: 'admin@efastream.com' },

  { id: 'g4', title: 'NDP6 Development Plan', category: 'government', subcategory: 'Policy Explainers', duration: '22:00', views: '56K', thumbnail: img.policy1, uploadDate: '2026-03-28', status: 'approved', uploader: 'admin@efastream.com' },
  { id: 'g4b', title: 'Green Hydrogen Strategy Explained', category: 'government', subcategory: 'Policy Explainers', duration: '30:00', views: '78K', thumbnail: img.policy2, uploadDate: '2026-03-22', status: 'approved', uploader: 'admin@efastream.com' },
  { id: 'g4c', title: 'Land Reform Policy Breakdown', category: 'government', subcategory: 'Policy Explainers', duration: '25:00', views: '45K', thumbnail: img.policy3, uploadDate: '2026-03-18', status: 'approved', uploader: 'admin@efastream.com' },
  { id: 'g4d', title: 'Youth Employment Strategy', category: 'government', subcategory: 'Policy Explainers', duration: '28:00', views: '67K', thumbnail: img.policy1, uploadDate: '2026-03-14', status: 'approved', uploader: 'admin@efastream.com' },

  { id: 'g6', title: 'National Infrastructure Progress', category: 'government', subcategory: 'National Development Updates', duration: '30:00', views: '67K', thumbnail: img.devt1, uploadDate: '2026-04-01', status: 'approved', uploader: 'admin@efastream.com' },
  { id: 'g6b', title: 'Walvis Bay Port Expansion', category: 'government', subcategory: 'National Development Updates', duration: '35:00', views: '89K', thumbnail: img.devt2, uploadDate: '2026-03-28', status: 'approved', uploader: 'admin@efastream.com' },
  { id: 'g6c', title: 'Trans-Caprivi Highway Update', category: 'government', subcategory: 'National Development Updates', duration: '22:00', views: '45K', thumbnail: img.devt3, uploadDate: '2026-03-22', status: 'approved', uploader: 'admin@efastream.com' },
  { id: 'g6d', title: 'Solar Power Plant Inauguration', category: 'government', subcategory: 'National Development Updates', duration: '18:00', views: '98K', thumbnail: img.devt1, uploadDate: '2026-03-16', status: 'approved', uploader: 'admin@efastream.com' },

  // ─── KIDS & FAMILY ─────────────────────────────────────
  { id: 'k1', title: 'Adventures of Tate & Nana', category: 'kids', subcategory: 'Cartoons', duration: '22:00', views: '89K', thumbnail: img.cartoon1, uploadDate: '2026-04-05', status: 'approved', uploader: 'partner@efastream.com' },
  { id: 'k2', title: 'Namibian Animal Friends', category: 'kids', subcategory: 'Cartoons', duration: '18:00', views: '112K', thumbnail: img.cartoon2, uploadDate: '2026-04-03', status: 'approved', uploader: 'partner@efastream.com' },
  { id: 'k1b', title: 'Little Lion of Etosha', category: 'kids', subcategory: 'Cartoons', duration: '20:00', views: '145K', thumbnail: img.cartoon3, uploadDate: '2026-03-30', status: 'approved', uploader: 'partner@efastream.com' },
  { id: 'k1c', title: 'Desert Explorers Club', category: 'kids', subcategory: 'Cartoons', duration: '15:00', views: '98K', thumbnail: img.cartoon4, uploadDate: '2026-03-28', status: 'approved', uploader: 'partner@efastream.com' },
  { id: 'k1d', title: 'Oryx & Friends S2', category: 'kids', subcategory: 'Cartoons', duration: '24:00', views: '76K', thumbnail: img.cartoon1, uploadDate: '2026-03-24', status: 'approved', uploader: 'partner@efastream.com' },

  { id: 'k3', title: 'Learn Numbers with Mama', category: 'kids', subcategory: 'Educational Shows', duration: '15:00', views: '76K', thumbnail: img.edkids1, uploadDate: '2026-04-02', status: 'approved', uploader: 'partner@efastream.com' },
  { id: 'k3b', title: 'Science Fun for Kids', category: 'kids', subcategory: 'Educational Shows', duration: '18:00', views: '65K', thumbnail: img.edkids2, uploadDate: '2026-03-29', status: 'approved', uploader: 'partner@efastream.com' },
  { id: 'k3c', title: 'ABC Sing Along', category: 'kids', subcategory: 'Educational Shows', duration: '12:00', views: '134K', thumbnail: img.edkids3, uploadDate: '2026-03-26', status: 'approved', uploader: 'partner@efastream.com' },
  { id: 'k3d', title: 'Geography Adventures', category: 'kids', subcategory: 'Educational Shows', duration: '20:00', views: '54K', thumbnail: img.edkids1, uploadDate: '2026-03-22', status: 'approved', uploader: 'partner@efastream.com' },
  { id: 'k3e', title: 'Art & Craft with Tate', category: 'kids', subcategory: 'Educational Shows', duration: '25:00', views: '43K', thumbnail: img.edkids2, uploadDate: '2026-03-18', status: 'approved', uploader: 'partner@efastream.com' },

  { id: 'k4', title: 'The Clever Hare - Folktale', category: 'kids', subcategory: 'African Folktales', duration: '12:00', views: '134K', thumbnail: img.folktale1, uploadDate: '2026-04-04', status: 'approved', uploader: 'partner@efastream.com' },
  { id: 'k4b', title: 'Why the Tortoise Has a Shell', category: 'kids', subcategory: 'African Folktales', duration: '10:00', views: '98K', thumbnail: img.folktale2, uploadDate: '2026-03-30', status: 'approved', uploader: 'partner@efastream.com' },
  { id: 'k4c', title: 'The Moon and the Stars', category: 'kids', subcategory: 'African Folktales', duration: '14:00', views: '112K', thumbnail: img.folktale3, uploadDate: '2026-03-25', status: 'approved', uploader: 'partner@efastream.com' },
  { id: 'k4d', title: 'The Elephant\'s Journey', category: 'kids', subcategory: 'African Folktales', duration: '16:00', views: '87K', thumbnail: img.folktale1, uploadDate: '2026-03-20', status: 'approved', uploader: 'partner@efastream.com' },

  { id: 'k5', title: 'Oshiwambo for Kids', category: 'kids', subcategory: 'Language Learning', duration: '20:00', views: '58K', thumbnail: img.langkids1, uploadDate: '2026-04-01', status: 'approved', uploader: 'partner@efastream.com' },
  { id: 'k6', title: 'Afrikaans Fun Time', category: 'kids', subcategory: 'Language Learning', duration: '18:00', views: '43K', thumbnail: img.langkids2, uploadDate: '2026-03-30', status: 'approved', uploader: 'partner@efastream.com' },
  { id: 'k5b', title: 'Learn Damara Click Sounds', category: 'kids', subcategory: 'Language Learning', duration: '15:00', views: '67K', thumbnail: img.langkids3, uploadDate: '2026-03-26', status: 'approved', uploader: 'partner@efastream.com' },
  { id: 'k5c', title: 'English for Little Ones', category: 'kids', subcategory: 'Language Learning', duration: '22:00', views: '89K', thumbnail: img.langkids1, uploadDate: '2026-03-22', status: 'approved', uploader: 'partner@efastream.com' },
  { id: 'k5d', title: 'Herero Language Basics', category: 'kids', subcategory: 'Language Learning', duration: '20:00', views: '34K', thumbnail: img.langkids2, uploadDate: '2026-03-18', status: 'approved', uploader: 'partner@efastream.com' },

  // ─── HEALTH ────────────────────────────────────────────
  { id: 'h1', title: 'HIV Prevention in Namibia', category: 'health', subcategory: 'HIV Awareness', duration: '25:00', views: '198K', thumbnail: img.hiv1, uploadDate: '2026-04-05', status: 'approved', uploader: 'admin@efastream.com' },
  { id: 'h1b', title: 'Living with HIV - Real Stories', category: 'health', subcategory: 'HIV Awareness', duration: '35:00', views: '156K', thumbnail: img.hiv2, uploadDate: '2026-03-30', status: 'approved', uploader: 'partner@efastream.com' },
  { id: 'h1c', title: 'HIV Testing - Know Your Status', category: 'health', subcategory: 'HIV Awareness', duration: '18:00', views: '234K', thumbnail: img.hiv3, uploadDate: '2026-03-25', status: 'approved', uploader: 'admin@efastream.com' },
  { id: 'h1d', title: 'PMTCT Program Explained', category: 'health', subcategory: 'HIV Awareness', duration: '22:00', views: '89K', thumbnail: img.hiv1, uploadDate: '2026-03-20', status: 'approved', uploader: 'admin@efastream.com' },

  { id: 'h2', title: 'Mental Health Matters', category: 'health', subcategory: 'Mental Health', duration: '30:00', views: '87K', thumbnail: img.mental1, uploadDate: '2026-04-02', status: 'approved', uploader: 'partner@efastream.com' },
  { id: 'h2b', title: 'Youth Depression Awareness', category: 'health', subcategory: 'Mental Health', duration: '28:00', views: '67K', thumbnail: img.mental2, uploadDate: '2026-03-28', status: 'approved', uploader: 'partner@efastream.com' },
  { id: 'h2c', title: 'Stress Management Workshop', category: 'health', subcategory: 'Mental Health', duration: '35:00', views: '54K', thumbnail: img.mental3, uploadDate: '2026-03-22', status: 'approved', uploader: 'partner@efastream.com' },
  { id: 'h2d', title: 'Therapy & Counselling in Namibia', category: 'health', subcategory: 'Mental Health', duration: '40:00', views: '43K', thumbnail: img.mental1, uploadDate: '2026-03-18', status: 'approved', uploader: 'partner@efastream.com' },

  { id: 'h3', title: 'Healthy Eating Namibia', category: 'health', subcategory: 'Nutrition & Fitness', duration: '22:00', views: '56K', thumbnail: img.nutrition1, uploadDate: '2026-04-01', status: 'approved', uploader: 'partner@efastream.com' },
  { id: 'h3b', title: 'Home Workout for Beginners', category: 'health', subcategory: 'Nutrition & Fitness', duration: '30:00', views: '78K', thumbnail: img.nutrition2, uploadDate: '2026-03-28', status: 'approved', uploader: 'partner@efastream.com' },
  { id: 'h3c', title: 'Traditional Namibian Superfoods', category: 'health', subcategory: 'Nutrition & Fitness', duration: '25:00', views: '45K', thumbnail: img.nutrition3, uploadDate: '2026-03-24', status: 'approved', uploader: 'partner@efastream.com' },
  { id: 'h3d', title: 'Marathon Training Guide', category: 'health', subcategory: 'Nutrition & Fitness', duration: '35:00', views: '34K', thumbnail: img.nutrition4, uploadDate: '2026-03-20', status: 'approved', uploader: 'partner@efastream.com' },

  { id: 'h4', title: 'Malaria Prevention Guide', category: 'health', subcategory: 'Disease Prevention', duration: '18:00', views: '134K', thumbnail: img.disease1, uploadDate: '2026-03-28', status: 'approved', uploader: 'admin@efastream.com' },
  { id: 'h4b', title: 'Tuberculosis Awareness', category: 'health', subcategory: 'Disease Prevention', duration: '20:00', views: '98K', thumbnail: img.disease2, uploadDate: '2026-03-24', status: 'approved', uploader: 'admin@efastream.com' },
  { id: 'h4c', title: 'Cholera Prevention Tips', category: 'health', subcategory: 'Disease Prevention', duration: '15:00', views: '112K', thumbnail: img.disease3, uploadDate: '2026-03-20', status: 'approved', uploader: 'admin@efastream.com' },
  { id: 'h4d', title: 'Hepatitis B Vaccination Drive', category: 'health', subcategory: 'Disease Prevention', duration: '12:00', views: '67K', thumbnail: img.disease4, uploadDate: '2026-03-16', status: 'approved', uploader: 'admin@efastream.com' },

  { id: 'h5', title: 'COVID-19 Booster Campaign', category: 'health', subcategory: 'Public Campaigns', duration: '12:00', views: '245K', thumbnail: img.campaign1, uploadDate: '2026-03-25', status: 'approved', uploader: 'admin@efastream.com' },
  { id: 'h5b', title: 'Clean Water Initiative', category: 'health', subcategory: 'Public Campaigns', duration: '20:00', views: '156K', thumbnail: img.campaign2, uploadDate: '2026-03-22', status: 'approved', uploader: 'admin@efastream.com' },
  { id: 'h5c', title: 'Maternal Health Campaign', category: 'health', subcategory: 'Public Campaigns', duration: '18:00', views: '134K', thumbnail: img.campaign3, uploadDate: '2026-03-18', status: 'approved', uploader: 'admin@efastream.com' },
  { id: 'h5d', title: 'Tobacco-Free Namibia', category: 'health', subcategory: 'Public Campaigns', duration: '15:00', views: '87K', thumbnail: img.campaign4, uploadDate: '2026-03-14', status: 'approved', uploader: 'admin@efastream.com' },

  // ─── CULTURE ───────────────────────────────────────────
  { id: 'c1', title: 'Himba People - Sacred Traditions', category: 'culture', subcategory: 'Traditional Ceremonies', duration: '48:00', views: '167K', thumbnail: img.ceremony1, uploadDate: '2026-04-05', status: 'approved', uploader: 'partner@efastream.com' },
  { id: 'c1b', title: 'Herero Women\'s Day Festival', category: 'culture', subcategory: 'Traditional Ceremonies', duration: '55:00', views: '134K', thumbnail: img.ceremony2, uploadDate: '2026-03-30', status: 'approved', uploader: 'partner@efastream.com' },
  { id: 'c1c', title: 'Damara /Ae//Gams Arts Festival', category: 'culture', subcategory: 'Traditional Ceremonies', duration: '42:00', views: '98K', thumbnail: img.ceremony3, uploadDate: '2026-03-25', status: 'approved', uploader: 'partner@efastream.com' },
  { id: 'c1d', title: 'Owambo Harvest Ceremony', category: 'culture', subcategory: 'Traditional Ceremonies', duration: '38:00', views: '112K', thumbnail: img.ceremony4, uploadDate: '2026-03-20', status: 'approved', uploader: 'partner@efastream.com' },
  { id: 'c1e', title: 'Caprivian Traditional Wedding', category: 'culture', subcategory: 'Traditional Ceremonies', duration: '1:05:00', views: '87K', thumbnail: img.ceremony1, uploadDate: '2026-03-16', status: 'approved', uploader: 'partner@efastream.com' },

  { id: 'c2', title: 'Namibian Heritage Documentary', category: 'culture', subcategory: 'Cultural Documentaries', duration: '1:15:00', views: '98K', thumbnail: img.docu1, uploadDate: '2026-04-03', status: 'approved', uploader: 'partner@efastream.com' },
  { id: 'c2b', title: 'The Tribes of the Kalahari', category: 'culture', subcategory: 'Cultural Documentaries', duration: '1:30:00', views: '145K', thumbnail: img.docu2, uploadDate: '2026-03-28', status: 'approved', uploader: 'partner@efastream.com' },
  { id: 'c2c', title: 'Namibia\'s Independence Journey', category: 'culture', subcategory: 'Cultural Documentaries', duration: '1:45:00', views: '210K', thumbnail: img.docu3, uploadDate: '2026-03-22', status: 'approved', uploader: 'partner@efastream.com' },
  { id: 'c2d', title: 'Music of the Khoisan', category: 'culture', subcategory: 'Cultural Documentaries', duration: '58:00', views: '76K', thumbnail: img.docu4, uploadDate: '2026-03-18', status: 'approved', uploader: 'partner@efastream.com' },

  { id: 'c3', title: 'San Bushmen Stories', category: 'culture', subcategory: 'Tribal Histories', duration: '55:00', views: '145K', thumbnail: img.tribal1, uploadDate: '2026-04-01', status: 'approved', uploader: 'partner@efastream.com' },
  { id: 'c3b', title: 'Baster Heritage & History', category: 'culture', subcategory: 'Tribal Histories', duration: '48:00', views: '67K', thumbnail: img.tribal2, uploadDate: '2026-03-26', status: 'approved', uploader: 'partner@efastream.com' },
  { id: 'c3c', title: 'Nama People - A Legacy of Resilience', category: 'culture', subcategory: 'Tribal Histories', duration: '1:00:00', views: '123K', thumbnail: img.tribal3, uploadDate: '2026-03-22', status: 'approved', uploader: 'partner@efastream.com' },
  { id: 'c3d', title: 'Kavango Kingdom Origins', category: 'culture', subcategory: 'Tribal Histories', duration: '45:00', views: '89K', thumbnail: img.tribal1, uploadDate: '2026-03-18', status: 'approved', uploader: 'partner@efastream.com' },

  { id: 'c4', title: 'Oshiwambo Storytelling Night', category: 'culture', subcategory: 'Storytelling', duration: '35:00', views: '78K', thumbnail: img.story1, uploadDate: '2026-03-30', status: 'approved', uploader: 'partner@efastream.com' },
  { id: 'c4b', title: 'Fireside Tales with Grandma', category: 'culture', subcategory: 'Storytelling', duration: '28:00', views: '98K', thumbnail: img.story2, uploadDate: '2026-03-25', status: 'approved', uploader: 'partner@efastream.com' },
  { id: 'c4c', title: 'The Old Man\'s Wisdom', category: 'culture', subcategory: 'Storytelling', duration: '32:00', views: '67K', thumbnail: img.story3, uploadDate: '2026-03-20', status: 'approved', uploader: 'partner@efastream.com' },
  { id: 'c4d', title: 'Moonlight Stories Collection', category: 'culture', subcategory: 'Storytelling', duration: '40:00', views: '54K', thumbnail: img.story1, uploadDate: '2026-03-16', status: 'approved', uploader: 'partner@efastream.com' },

  { id: 'c5', title: 'Visit Etosha - Tourism Guide', category: 'culture', subcategory: 'Tourism', duration: '40:00', views: '210K', thumbnail: img.tourism1, uploadDate: '2026-04-04', status: 'approved', uploader: 'partner@efastream.com' },
  { id: 'c6', title: 'Sossusvlei Adventure', category: 'culture', subcategory: 'Tourism', duration: '32:00', views: '189K', thumbnail: img.tourism2, uploadDate: '2026-03-27', status: 'approved', uploader: 'partner@efastream.com' },
  { id: 'c5b', title: 'Skeleton Coast Expedition', category: 'culture', subcategory: 'Tourism', duration: '45:00', views: '167K', thumbnail: img.tourism3, uploadDate: '2026-03-24', status: 'approved', uploader: 'partner@efastream.com' },
  { id: 'c5c', title: 'Fish River Canyon Trail', category: 'culture', subcategory: 'Tourism', duration: '38:00', views: '134K', thumbnail: img.tourism4, uploadDate: '2026-03-20', status: 'approved', uploader: 'partner@efastream.com' },
  { id: 'c5d', title: 'Caprivi Strip Safari Guide', category: 'culture', subcategory: 'Tourism', duration: '42:00', views: '145K', thumbnail: img.tourism5, uploadDate: '2026-03-16', status: 'approved', uploader: 'partner@efastream.com' },

  // ─── BUSINESS ──────────────────────────────────────────
  { id: 'b1', title: 'Namibian Startup Success Story', category: 'business', subcategory: 'Startup Stories', duration: '28:00', views: '45K', thumbnail: img.startup1, uploadDate: '2026-04-05', status: 'approved', uploader: 'partner@efastream.com' },
  { id: 'b1b', title: 'From Katutura to Silicon Valley', category: 'business', subcategory: 'Startup Stories', duration: '35:00', views: '78K', thumbnail: img.startup2, uploadDate: '2026-03-30', status: 'approved', uploader: 'partner@efastream.com' },
  { id: 'b1c', title: 'Tech Entrepreneurs of Windhoek', category: 'business', subcategory: 'Startup Stories', duration: '42:00', views: '56K', thumbnail: img.startup3, uploadDate: '2026-03-25', status: 'approved', uploader: 'partner@efastream.com' },
  { id: 'b1d', title: 'She Builds - Women in Business', category: 'business', subcategory: 'Startup Stories', duration: '38:00', views: '89K', thumbnail: img.startup4, uploadDate: '2026-03-20', status: 'approved', uploader: 'partner@efastream.com' },
  { id: 'b1e', title: 'AgriTech Innovation Hub', category: 'business', subcategory: 'Startup Stories', duration: '30:00', views: '34K', thumbnail: img.startup1, uploadDate: '2026-03-16', status: 'approved', uploader: 'partner@efastream.com' },

  { id: 'b2', title: 'SME Toolkit Namibia', category: 'business', subcategory: 'SME Training', duration: '40:00', views: '34K', thumbnail: img.sme1, uploadDate: '2026-04-02', status: 'approved', uploader: 'partner@efastream.com' },
  { id: 'b2b', title: 'How to Register a Business in Namibia', category: 'business', subcategory: 'SME Training', duration: '25:00', views: '67K', thumbnail: img.sme2, uploadDate: '2026-03-28', status: 'approved', uploader: 'partner@efastream.com' },
  { id: 'b2c', title: 'Tax Compliance for SMEs', category: 'business', subcategory: 'SME Training', duration: '35:00', views: '45K', thumbnail: img.sme3, uploadDate: '2026-03-24', status: 'approved', uploader: 'partner@efastream.com' },
  { id: 'b2d', title: 'Export Opportunities for SMEs', category: 'business', subcategory: 'SME Training', duration: '30:00', views: '23K', thumbnail: img.sme1, uploadDate: '2026-03-20', status: 'approved', uploader: 'partner@efastream.com' },

  { id: 'b3', title: 'Financial Literacy 101', category: 'business', subcategory: 'Financial Literacy', duration: '35:00', views: '67K', thumbnail: img.finance1, uploadDate: '2026-04-01', status: 'approved', uploader: 'partner@efastream.com' },
  { id: 'b3b', title: 'Investing in the NSX', category: 'business', subcategory: 'Financial Literacy', duration: '28:00', views: '54K', thumbnail: img.finance2, uploadDate: '2026-03-26', status: 'approved', uploader: 'partner@efastream.com' },
  { id: 'b3c', title: 'Saving & Budgeting Guide', category: 'business', subcategory: 'Financial Literacy', duration: '30:00', views: '78K', thumbnail: img.finance3, uploadDate: '2026-03-22', status: 'approved', uploader: 'partner@efastream.com' },
  { id: 'b3d', title: 'Understanding Insurance', category: 'business', subcategory: 'Financial Literacy', duration: '25:00', views: '34K', thumbnail: img.finance1, uploadDate: '2026-03-18', status: 'approved', uploader: 'partner@efastream.com' },

  { id: 'b4', title: 'Farming the Namibian Way', category: 'business', subcategory: 'Farming Training', duration: '45:00', views: '29K', thumbnail: img.farming1, uploadDate: '2026-03-28', status: 'approved', uploader: 'partner@efastream.com' },
  { id: 'b4b', title: 'Goat Farming Masterclass', category: 'business', subcategory: 'Farming Training', duration: '38:00', views: '45K', thumbnail: img.farming2, uploadDate: '2026-03-24', status: 'approved', uploader: 'partner@efastream.com' },
  { id: 'b4c', title: 'Irrigation Techniques for Dry Land', category: 'business', subcategory: 'Farming Training', duration: '30:00', views: '56K', thumbnail: img.farming3, uploadDate: '2026-03-20', status: 'approved', uploader: 'partner@efastream.com' },
  { id: 'b4d', title: 'Organic Farming in the Kavango', category: 'business', subcategory: 'Farming Training', duration: '42:00', views: '23K', thumbnail: img.farming1, uploadDate: '2026-03-16', status: 'approved', uploader: 'partner@efastream.com' },

  { id: 'b5', title: 'Job Interview Skills', category: 'business', subcategory: 'Job Skills', duration: '22:00', views: '78K', thumbnail: img.jobs1, uploadDate: '2026-04-04', status: 'approved', uploader: 'partner@efastream.com' },
  { id: 'b5b', title: 'CV Writing Workshop', category: 'business', subcategory: 'Job Skills', duration: '25:00', views: '89K', thumbnail: img.jobs2, uploadDate: '2026-03-30', status: 'approved', uploader: 'partner@efastream.com' },
  { id: 'b5c', title: 'Workplace Communication', category: 'business', subcategory: 'Job Skills', duration: '30:00', views: '56K', thumbnail: img.jobs3, uploadDate: '2026-03-26', status: 'approved', uploader: 'partner@efastream.com' },
  { id: 'b5d', title: 'Leadership Skills for Young Professionals', category: 'business', subcategory: 'Job Skills', duration: '35:00', views: '67K', thumbnail: img.jobs1, uploadDate: '2026-03-22', status: 'approved', uploader: 'partner@efastream.com' },

  // ─── SPORTS ────────────────────────────────────────────
  { id: 's1', title: 'Local Football Highlights', category: 'sports', subcategory: 'Local Football Leagues', duration: '15:00', views: '234K', thumbnail: img.football1, uploadDate: '2026-04-06', status: 'approved', uploader: 'partner@efastream.com' },
  { id: 's2', title: 'Namibian Premier League R12', category: 'sports', subcategory: 'Local Football Leagues', duration: '1:45:00', views: '156K', thumbnail: img.football2, uploadDate: '2026-04-05', status: 'approved', uploader: 'admin@efastream.com' },
  { id: 's1b', title: 'NPL Round 13 Highlights', category: 'sports', subcategory: 'Local Football Leagues', duration: '20:00', views: '178K', thumbnail: img.football3, uploadDate: '2026-04-03', status: 'approved', uploader: 'partner@efastream.com' },
  { id: 's1c', title: 'African Stars vs Black Africa', category: 'sports', subcategory: 'Local Football Leagues', duration: '1:50:00', views: '145K', thumbnail: img.football4, uploadDate: '2026-03-30', status: 'approved', uploader: 'partner@efastream.com' },
  { id: 's1d', title: 'Brave Warriors Qualifiers', category: 'sports', subcategory: 'Local Football Leagues', duration: '1:55:00', views: '267K', thumbnail: img.football5, uploadDate: '2026-03-26', status: 'approved', uploader: 'admin@efastream.com' },
  { id: 's1e', title: 'Blue Waters FC Match Day', category: 'sports', subcategory: 'Local Football Leagues', duration: '1:42:00', views: '89K', thumbnail: img.football1, uploadDate: '2026-03-22', status: 'approved', uploader: 'partner@efastream.com' },

  { id: 's3', title: 'School Athletics Championships', category: 'sports', subcategory: 'School Sports', duration: '2:00:00', views: '45K', thumbnail: img.school1, uploadDate: '2026-04-03', status: 'approved', uploader: 'partner@efastream.com' },
  { id: 's3b', title: 'Inter-School Rugby Finals', category: 'sports', subcategory: 'School Sports', duration: '1:30:00', views: '67K', thumbnail: img.school2, uploadDate: '2026-03-28', status: 'approved', uploader: 'partner@efastream.com' },
  { id: 's3c', title: 'NSSF School Netball Tournament', category: 'sports', subcategory: 'School Sports', duration: '1:45:00', views: '34K', thumbnail: img.school3, uploadDate: '2026-03-24', status: 'approved', uploader: 'partner@efastream.com' },
  { id: 's3d', title: 'School Swimming Nationals', category: 'sports', subcategory: 'School Sports', duration: '2:15:00', views: '23K', thumbnail: img.school1, uploadDate: '2026-03-20', status: 'approved', uploader: 'partner@efastream.com' },
  { id: 's3e', title: 'Windhoek Schools Cricket Cup', category: 'sports', subcategory: 'School Sports', duration: '1:55:00', views: '28K', thumbnail: img.school2, uploadDate: '2026-03-16', status: 'approved', uploader: 'partner@efastream.com' },

  { id: 's4', title: 'Weekend Match Analysis', category: 'sports', subcategory: 'Highlights & Analysis', duration: '25:00', views: '89K', thumbnail: img.highlights1, uploadDate: '2026-04-04', status: 'approved', uploader: 'partner@efastream.com' },
  { id: 's6', title: 'Rugby Namibia Highlights', category: 'sports', subcategory: 'Highlights & Analysis', duration: '18:00', views: '67K', thumbnail: img.highlights2, uploadDate: '2026-04-02', status: 'approved', uploader: 'partner@efastream.com' },
  { id: 's4b', title: 'Boxing Championship Recap', category: 'sports', subcategory: 'Highlights & Analysis', duration: '22:00', views: '78K', thumbnail: img.highlights3, uploadDate: '2026-03-30', status: 'approved', uploader: 'partner@efastream.com' },
  { id: 's4c', title: 'Cricket Namibia Season Review', category: 'sports', subcategory: 'Highlights & Analysis', duration: '30:00', views: '45K', thumbnail: img.highlights4, uploadDate: '2026-03-26', status: 'approved', uploader: 'partner@efastream.com' },
  { id: 's4d', title: 'Marathon Windhoek Highlights', category: 'sports', subcategory: 'Highlights & Analysis', duration: '20:00', views: '56K', thumbnail: img.highlights1, uploadDate: '2026-03-22', status: 'approved', uploader: 'partner@efastream.com' },

  { id: 's5', title: 'Brave Warriors vs Bafana LIVE', category: 'sports', subcategory: 'Live Events', duration: 'LIVE', views: '45K', thumbnail: img.live1, isLive: true, uploadDate: '2026-04-07', status: 'approved', uploader: 'admin@efastream.com' },
  { id: 's5b', title: 'NPL Live: Tigers vs Citizens', category: 'sports', subcategory: 'Live Events', duration: 'LIVE', views: '23K', thumbnail: img.live2, isLive: true, uploadDate: '2026-04-07', status: 'approved', uploader: 'admin@efastream.com' },
  { id: 's5c', title: 'Namibia Rugby Test Match', category: 'sports', subcategory: 'Live Events', duration: 'LIVE', views: '34K', thumbnail: img.live3, isLive: true, uploadDate: '2026-04-07', status: 'approved', uploader: 'admin@efastream.com' },

  // ─── PENDING / REJECTED ────────────────────────────────
  { id: 'p1', title: 'New Music Video Upload', category: 'entertainment', subcategory: 'Music Videos', duration: '4:00', views: '0', thumbnail: img.music1, uploadDate: '2026-04-07', status: 'pending', uploader: 'partner@efastream.com' },
  { id: 'p2', title: 'Community Health Talk', category: 'health', subcategory: 'Public Campaigns', duration: '30:00', views: '0', thumbnail: img.campaign1, uploadDate: '2026-04-06', status: 'pending', uploader: 'partner@efastream.com' },
  { id: 'p3', title: 'Unreleased Comedy Special', category: 'entertainment', subcategory: 'Stand-up Comedy', duration: '1:00:00', views: '0', thumbnail: img.comedy1, uploadDate: '2026-04-07', status: 'pending', uploader: 'partner@efastream.com' },
  { id: 'r1', title: 'Low Quality Upload Test', category: 'entertainment', subcategory: 'Movies & Short Films', duration: '10:00', views: '0', thumbnail: img.movie1, uploadDate: '2026-04-05', status: 'rejected', uploader: 'partner@efastream.com' },
];

export const getVideosByCategory = (cat: string) => videos.filter(v => v.category === cat && v.status === 'approved');
export const getVideosBySubcategory = (sub: string) => videos.filter(v => v.subcategory === sub && v.status === 'approved');
export const getTrending = () => videos.filter(v => v.status === 'approved').sort((a, b) => {
  const parseViews = (v: string) => { const n = parseFloat(v); return v.includes('K') ? n * 1000 : n; };
  return parseViews(b.views) - parseViews(a.views);
}).slice(0, 12);
export const getLive = () => videos.filter(v => v.isLive && v.status === 'approved');
export const getNewReleases = () => videos.filter(v => v.status === 'approved').sort((a, b) => b.uploadDate.localeCompare(a.uploadDate)).slice(0, 12);

export const demoAnalytics = {
  totalUsers: 24_350,
  totalViews: 1_245_000,
  totalUploads: videos.length,
  approvedContent: videos.filter(v => v.status === 'approved').length,
  pendingContent: videos.filter(v => v.status === 'pending').length,
  rejectedContent: videos.filter(v => v.status === 'rejected').length,
  topCategories: [
    { name: 'Entertainment', views: 412000 },
    { name: 'Sports', views: 298000 },
    { name: 'Government', views: 201000 },
    { name: 'Culture', views: 187000 },
    { name: 'Education', views: 156000 },
    { name: 'Health', views: 120000 },
    { name: 'Kids & Family', views: 98000 },
    { name: 'Business', views: 73000 },
  ],
  monthlyViews: [
    { month: 'Jan', views: 85000 },
    { month: 'Feb', views: 102000 },
    { month: 'Mar', views: 134000 },
    { month: 'Apr', views: 178000 },
  ],
};
