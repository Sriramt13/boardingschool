import fs from 'fs';
import path from 'path';
import sharp from 'sharp';

const BASE = 'https://res.cloudinary.com/dzpi2dpkl/image/upload';

const ASSETS = [
  // Brand
  { dest: 'brand/ecole-globale-logo.png', url: `${BASE}/v1782451714/payload-media/logo-1_1782451714869.png`, maxWidth: 480, format: 'png' },
  { dest: 'brand/ecole-globale-favicon.png', url: `${BASE}/v1784618652/payload-media/favicon_1784618652381.png`, maxWidth: 192, format: 'png' },

  // Campus
  { dest: 'campus/ecole-globale-campus-dehradun.webp', url: `${BASE}/v1782724493/payload-media/hero-slider_1782724491296.jpg`, maxWidth: 1600, quality: 78 },
  { dest: 'campus/ecole-globale-campus-aerial.webp', url: `${BASE}/v1793766135/payload-media/hero-slider-3_1793766133905.jpg`, maxWidth: 1400, quality: 78 },
  { dest: 'campus/ecole-globale-campus-grounds.webp', url: `${BASE}/v1782547303/payload-media/main-home-slide-1_1782547301950.jpg`, maxWidth: 1200, quality: 78 },
  { dest: 'campus/ecole-globale-campus-architecture.webp', url: `${BASE}/v1784620544/payload-media/ecole-globale-international-girls-school_1784620543935.jpg`, maxWidth: 1200, quality: 72 },
  { dest: 'campus/ecole-globale-campus-facilities.webp', url: `${BASE}/v1784006803/payload-media/campus-facilities_1784006803234.jpg`, maxWidth: 1200, quality: 78 },
  { dest: 'campus/ecole-globale-inner-campus.webp', url: `${BASE}/v1782460483/payload-media/inner-page-hero-img_1782460481628.jpg`, maxWidth: 1200, quality: 78 },

  // Academics
  { dest: 'academics/girls-boarding-school-classroom.webp', url: `${BASE}/v1784006791/payload-media/academic-excellence_1784006791746.jpg`, maxWidth: 1200, quality: 78 },
  { dest: 'academics/cbse-board-results-2026.webp', url: `${BASE}/v1784117579/payload-media/grade-xii-cbse-result_1784117579814.jpg`, maxWidth: 1000, quality: 78 },
  { dest: 'academics/cambridge-a-level-results.webp', url: `${BASE}/v1784116797/payload-media/a-level-result-cie-examination-series_1784116797831.webp`, maxWidth: 1000, quality: 78 },
  { dest: 'academics/cambridge-igcse-results.webp', url: `${BASE}/v1784092901/payload-media/igcse-level-result-cie-examination-series_1784092899151.jpg`, maxWidth: 1000, quality: 78 },
  { dest: 'academics/ecole-globale-convocation.webp', url: `${BASE}/v1787052900/payload-media/convocation-image-1_1787052898934.jpg`, maxWidth: 1000, quality: 78 },
  { dest: 'academics/alumnae-academic-success.webp', url: `${BASE}/v1787054496/payload-media/alumnae-1_1787054496186.jpg`, maxWidth: 1000, quality: 78 },
  { dest: 'academics/alumnae-university-pathways.webp', url: `${BASE}/v1787054197/payload-media/alumnae-2_1787054196539.jpg`, maxWidth: 1000, quality: 78 },

  // Boarding & Pastoral Care
  { dest: 'boarding/ecole-globale-boarding-house.webp', url: `${BASE}/v1784006815/payload-media/pastoral-care_1784006815568.jpg`, maxWidth: 1200, quality: 78 },
  { dest: 'boarding/ecole-globale-safety-wellbeing.webp', url: `${BASE}/v1784006768/payload-media/safety-wellbeing_1784006768853.jpg`, maxWidth: 1200, quality: 78 },
  { dest: 'boarding/ecole-globale-pastoral-care-mentors.webp', url: `${BASE}/v1785913157/payload-media/pastoral-care-1_1785913155747.png`, maxWidth: 1000, quality: 78 },
  { dest: 'boarding/ecole-globale-residential-living.webp', url: `${BASE}/v1785913173/payload-media/pastoral-care-2_1785913171675.png`, maxWidth: 1000, quality: 78 },
  { dest: 'boarding/ecole-globale-dining-hall.webp', url: `${BASE}/v1785916949/payload-media/pastoral-care-5_1785916947530.png`, maxWidth: 1000, quality: 78 },
  { dest: 'boarding/ecole-globale-infirmary-care.webp', url: `${BASE}/v1785916969/payload-media/pastoral-care-6_1785916967363.png`, maxWidth: 1000, quality: 78 },
  { dest: 'boarding/ecole-globale-student-life-morning.webp', url: `${BASE}/v1787054956/payload-media/life-at-ecole-1_1787054954785.jpg`, maxWidth: 1000, quality: 78 },
  { dest: 'boarding/ecole-globale-student-life-community.webp', url: `${BASE}/v1787054976/payload-media/life-at-ecole-2_1787054974510.jpg`, maxWidth: 1000, quality: 78 },
  { dest: 'boarding/life-at-ecole-portrait.webp', url: `${BASE}/v1782727049/payload-media/life-at-ecole-768x1024_1782727046672.png`, maxWidth: 768, quality: 78 },

  // Sports
  { dest: 'sports/ecole-globale-basketball.webp', url: `${BASE}/v1785911084/payload-media/basketball-1_1785911083119.png`, maxWidth: 1000, quality: 78 },
  { dest: 'sports/ecole-globale-swimming-pool.webp', url: `${BASE}/v1785911451/payload-media/ecole-globale-sports-1_1785911449582.png`, maxWidth: 1000, quality: 78 },
  { dest: 'sports/ecole-globale-sports-arena.webp', url: `${BASE}/v1785912373/payload-media/ecole-globale-sports-2_1785912371755.png`, maxWidth: 1000, quality: 78 },
  { dest: 'sports/ecole-globale-athletics-track.webp', url: `${BASE}/v1785912410/payload-media/ecole-globale-sports-3_1785912408685.png`, maxWidth: 1000, quality: 78 },
  { dest: 'sports/ecole-globale-shooting-range.webp', url: `${BASE}/v1785912424/payload-media/ecole-globale-sports-4_1785912422611.png`, maxWidth: 1000, quality: 78 },
  { dest: 'sports/ecole-globale-tennis-courts.webp', url: `${BASE}/v1785912440/payload-media/ecole-globale-sports-5_1785912438416.png`, maxWidth: 1000, quality: 78 },
  { dest: 'sports/ecole-globale-squash-badminton.webp', url: `${BASE}/v1785912454/payload-media/ecole-globale-sports-6_1785912452708.png`, maxWidth: 1000, quality: 78 },
  { dest: 'sports/ecole-globale-team-sports.webp', url: `${BASE}/v1785912467/payload-media/ecole-globale-sports-7_1785912465537.png`, maxWidth: 1000, quality: 78 },
  { dest: 'sports/ecole-globale-fitness-martial-arts.webp', url: `${BASE}/v1785912481/payload-media/ecole-globale-sports-8_1785912479761.png`, maxWidth: 1000, quality: 78 },
  { dest: 'sports/ecole-globale-athletic-excellence.webp', url: `${BASE}/v1786340777/payload-media/athletic-excellence-1_1786340777883.jpg`, maxWidth: 1000, quality: 78 },
  { dest: 'sports/ecole-globale-sports-champions.webp', url: `${BASE}/v1786340780/payload-media/athletic-excellence-2_1786340780287.jpg`, maxWidth: 1000, quality: 78 },
  { dest: 'sports/ecole-globale-horse-riding.webp', url: `${BASE}/v1787052540/payload-media/horse-riding_1787052538795.png`, maxWidth: 1000, quality: 78 },
  { dest: 'sports/ecole-globale-equestrian-glory.webp', url: `${BASE}/v1796475736/payload-media/equestrian-glory_1796475735321.jpg`, maxWidth: 1000, quality: 78 },

  // Leadership
  { dest: 'leadership/amarjeet-juneja.webp', url: `${BASE}/v1782822490/payload-media/amarjeet-juneja_1782822487970.jpg`, maxWidth: 800, quality: 80 },
  { dest: 'leadership/puja-pant.webp', url: `${BASE}/v1793692059/payload-media/puja-pant-2_1793692058644.jpg`, maxWidth: 800, quality: 80 },
  { dest: 'leadership/puja-pant-feature.webp', url: `${BASE}/v1793692211/payload-media/puja-pant_1793692210367.jpg`, maxWidth: 1000, quality: 80 },
  { dest: 'leadership/kanchan-khandke.webp', url: `${BASE}/v1784009064/payload-media/kanchan-khandke-1_1784009064286.png`, maxWidth: 800, quality: 80 },
  { dest: 'leadership/sohni-juneja.webp', url: `${BASE}/v1784009069/payload-media/sohni-juneja_1784009069196.jpg`, maxWidth: 800, quality: 80 },
  { dest: 'leadership/varun-kumar.webp', url: `${BASE}/v1784009074/payload-media/varun-kumar-1_1784009074746.png`, maxWidth: 800, quality: 80 },
  { dest: 'leadership/pooja-s-dixit.webp', url: `${BASE}/v1786688857/payload-media/pooja-s-dixit_1786688856833.jpg`, maxWidth: 800, quality: 80 },
  { dest: 'leadership/nidhi-singh.webp', url: `${BASE}/v1784009072/payload-media/ms-nidhi-singh_1784009071982.jpg`, maxWidth: 800, quality: 80 },
  { dest: 'leadership/toral-sharan.webp', url: `${BASE}/v1784009080/payload-media/toral-sahran_1784009080553.jpg`, maxWidth: 800, quality: 80 },
  { dest: 'leadership/richa-joshi.webp', url: `${BASE}/v1784009083/payload-media/mrs-richa-joshi-1_1784009083035.jpg`, maxWidth: 800, quality: 80 },
  { dest: 'leadership/shiv-lal-dogra.webp', url: `${BASE}/v1784009085/payload-media/shiv-lal-dogra_1784009085890.jpg`, maxWidth: 800, quality: 80 },
  { dest: 'leadership/virender-singh.webp', url: `${BASE}/v1784009078/payload-media/mr-virender-1_1784009078202.jpg`, maxWidth: 800, quality: 80 },

  // Events, Internationalism, Arts & Clubs
  { dest: 'events/internationalism-global-exposure.webp', url: `${BASE}/v1784007044/payload-media/internationalism_1784007044698.jpg`, maxWidth: 1000, quality: 78 },
  { dest: 'events/international-exchange-1.webp', url: `${BASE}/v1787055019/payload-media/internationalism-1_1787055017674.jpg`, maxWidth: 900, quality: 78 },
  { dest: 'events/international-exchange-2.webp', url: `${BASE}/v1787055040/payload-media/internationalism-2_1787055039141.jpg`, maxWidth: 900, quality: 78 },
  { dest: 'events/creative-pursuits-arts.webp', url: `${BASE}/v1783078711/payload-media/ecole-globale-art-and-culture_1783078707896.jpg`, maxWidth: 1000, quality: 78 },
  { dest: 'events/performing-arts-stage.webp', url: `${BASE}/v1786339546/payload-media/activities-clubs-4_1786339546690.jpg`, maxWidth: 1000, quality: 78 },
  { dest: 'events/culture-traditions.webp', url: `${BASE}/v1786339552/payload-media/activities-clubs-6_1786339552038.jpg`, maxWidth: 1000, quality: 78 },
  { dest: 'events/student-clubs-debate.webp', url: `${BASE}/v1786339560/payload-media/activities-clubs-1_1786339560171.jpg`, maxWidth: 900, quality: 78 },
  { dest: 'events/student-clubs-music.webp', url: `${BASE}/v1786339562/payload-media/activities-clubs-2_1786339562792.jpg`, maxWidth: 900, quality: 78 },
  { dest: 'events/student-clubs-pottery.webp', url: `${BASE}/v1786339543/payload-media/activities-clubs-3_1786339543824.jpg`, maxWidth: 900, quality: 78 },
  { dest: 'events/student-clubs-photography.webp', url: `${BASE}/v1786339549/payload-media/activities-clubs-5_1786339549266.jpg`, maxWidth: 900, quality: 78 },
  { dest: 'events/yale-mun-delegation.webp', url: `${BASE}/v1796476352/payload-media/ecole-delegation-at-yale-mun_1796476350999.jpg`, maxWidth: 1000, quality: 78 },
  { dest: 'events/dining-etiquette-finishing-school.webp', url: `${BASE}/v1796476997/payload-media/a-dash-of-etiquette-a-pinch-of-fun-dining-with-grace_1796476994779.jpg`, maxWidth: 1000, quality: 78 },

  // Blog
  { dest: 'blog/choosing-boarding-school-dehradun.webp', url: `${BASE}/v1789644551/payload-media/latest-updates-image-1_1789644549981.jpg`, maxWidth: 960, quality: 78 },
  { dest: 'blog/benefits-girls-boarding-school.webp', url: `${BASE}/v1789644644/payload-media/latest-updates-image-2_1789644643009.jpg`, maxWidth: 960, quality: 78 },
  { dest: 'blog/cbse-vs-cambridge-curriculum.webp', url: `${BASE}/v1789644707/payload-media/latest-updates-image-3_1789644706178.jpg`, maxWidth: 960, quality: 78 },
  { dest: 'blog/boarding-school-daily-life.webp', url: `${BASE}/v1789644772/payload-media/latest-updates-image-4_1789644771341.jpg`, maxWidth: 960, quality: 78 },
  { dest: 'blog/leadership-skills-boarding-school.webp', url: `${BASE}/v1789644894/payload-media/latest-updates-image-5_1789644892738.jpg`, maxWidth: 960, quality: 78 },
  { dest: 'blog/boarding-school-admissions-guide.webp', url: `${BASE}/v1789645019/payload-media/latest-updates-image-6_1789645018527.jpg`, maxWidth: 960, quality: 78 },
  { dest: 'blog/sports-holistic-education.webp', url: `${BASE}/v1789645077/payload-media/latest-updates-image-7_1789645077100.jpg`, maxWidth: 960, quality: 78 },
  { dest: 'blog/safety-pastoral-care-boarding.webp', url: `${BASE}/v1790327998/payload-media/how-ecole-is-developing-an-mun-culture_1790327995201.jpg`, maxWidth: 960, quality: 78 },
  { dest: 'blog/india-no-1-girls-boarding-school.webp', url: `${BASE}/v1793013899/payload-media/cole-globale-crowned-india-s-no-1-girls-boarding-school_1793013898582.jpg`, maxWidth: 960, quality: 78 },
  { dest: 'blog/experiential-learning-europe.webp', url: `${BASE}/v1787989638/payload-media/experiential-learning-in-europe-1_1787989637035.jpg`, maxWidth: 960, quality: 78 },

  // Testimonials
  { dest: 'testimonials/gunisha-arora.webp', url: `${BASE}/v1784007962/payload-media/gunisha-arora-testimonial_1784007962249.jpg`, maxWidth: 400, quality: 80 },
  { dest: 'testimonials/rajat-dang.webp', url: `${BASE}/v1784007634/payload-media/rajat-1_1784007634154.jpg`, maxWidth: 400, quality: 80 },
  { dest: 'testimonials/archana.webp', url: `${BASE}/v1784008083/payload-media/archana_1784008083804.jpg`, maxWidth: 400, quality: 80 },
  { dest: 'testimonials/sara-bari.webp', url: `${BASE}/v1784007704/payload-media/sara1-1_1784007703938.jpg`, maxWidth: 400, quality: 80 },
  { dest: 'testimonials/izariya-khan.webp', url: `${BASE}/v1784007732/payload-media/izariya-dasd_1784007731994.jpg`, maxWidth: 400, quality: 80 },
  { dest: 'testimonials/ananya-pande.webp', url: `${BASE}/v1784007830/payload-media/ananya-pande_1784007830071.jpg`, maxWidth: 400, quality: 80 },
];

const outRoot = path.join(process.cwd(), 'public', 'images');
const manifest = {};

for (const item of ASSETS) {
  const outPath = path.join(outRoot, item.dest);
  fs.mkdirSync(path.dirname(outPath), { recursive: true });

  const res = await fetch(item.url);
  if (!res.ok) {
    console.error(`FAILED ${res.status}: ${item.url}`);
    continue;
  }
  const buf = Buffer.from(await res.arrayBuffer());
  const pipeline = sharp(buf).rotate().resize({ width: item.maxWidth, withoutEnlargement: true });

  if (item.format === 'png') {
    await pipeline.png({ compressionLevel: 9 }).toFile(outPath);
  } else {
    await pipeline.webp({ quality: item.quality || 78, effort: 5 }).toFile(outPath);
  }

  const meta = await sharp(outPath).metadata();
  const stat = fs.statSync(outPath);
  manifest[`/images/${item.dest}`] = {
    path: `/images/${item.dest}`,
    width: meta.width,
    height: meta.height,
    sizeKb: Math.round((stat.size / 1024) * 10) / 10,
    sourceUrl: item.url,
  };
  console.log(`OK ${item.dest} -> ${meta.width}x${meta.height} (${manifest[`/images/${item.dest}`].sizeKb} KB)`);
}

fs.mkdirSync(path.join(process.cwd(), 'data'), { recursive: true });
fs.writeFileSync(path.join(process.cwd(), 'data', 'image-manifest.json'), JSON.stringify(manifest, null, 2));
console.log(`\nSaved ${Object.keys(manifest).length} optimized images & manifest.`);
