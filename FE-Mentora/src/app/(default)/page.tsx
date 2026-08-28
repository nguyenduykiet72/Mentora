import Banner from '@/components/Banner/Banner';
import HeaderInfo from '@/components/Header/HeaderInfo';
import BecomeTutorBanner from '@/components/Home-Courses/BecomeTutorBanner';
import HomeCourse from '@/components/Home-Courses/HomeCourse';
import TrendingNow from '@/components/Home-Courses/TrendingNow';

export default function Home() {
  return (
    <div className="overflow-hidden">
      <div className="relative">
        <div className="persona-shell mt-6">
          <HeaderInfo />
        </div>
        <Banner />
        <div className="persona-shell mt-10">
          <HomeCourse />
        </div>
      </div>
      <TrendingNow />
      <BecomeTutorBanner />
    </div>
  );
}
