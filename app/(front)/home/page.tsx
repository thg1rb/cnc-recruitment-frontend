import Image from 'next/image';
import logo from '@/public/image/cnclogo.png';
import pic from '@/public/image/pics.png';
import { about } from '@/data/about';
import AboutInfo from '@/app/(front)/about-info/page';
import ProfessorsSection from '@/components/professors-section';
import AboutActivityHistory from '@/components/about-activity-history';
import Contact from '@/components/contact';
import Footer from '@/components/layout/footer';
import Link from 'next/link';
export default function AboutPage() {
  return (
    <main className='min-h-screen relative overflow-x-hidden pt-[5.8rem] scroll-smooth'>
      <div className='flex flex-col justify-center justify-items-center items-center text-center gap-5 z-10 snap-start relative h-screen xl:mx-auto mx-10'>
        <Image
          src={logo}
          width={254}
          height={130}
          alt='logo'
        />
        <div className='flex flex-col gap-[50px] '>
          <div className=''>
            <h1 className='font-[500]'>
              <span className='text-sky-500'>C</span>
              ommunications, i
              <span className='text-sky-500'>N</span>tegrated
              Systems{' '}
            </h1>
            <h1 className='font-[500]'>
              and <span className='text-sky-500'>C</span>loud
              Research Laboratory{' '}
            </h1>
          </div>
          <p className='text-balance  leading-relaxed md:leading-loose space-y-1'>
            ห้องปฏิบัติการที่มุ่งเน้นพัฒนาความรู้ และทักษะด้านเครือข่ายคอมพิวเตอร์ (Network) การพัฒนาซอฟต์แวร์ <br />
            DevOps, การประมวลผลบนคลาวด์ (Cloud) และวิทยาการข้อมูล (Data Science)
          </p>
        </div>
        <button className='bg-gray-400 text-white rounded-full py-[11px] px-[22px] cursor-default'>
          ติดตามการรับสมัครเร็ว ๆ นี้
        </button>
      </div>
      <div className='h-screen relative bg-[radial-gradient(ellipse_at_center,_rgba(0,163,247,0.2)_0%,_rgba(0,163,247,0.08)_40%,_transparent_80%)]'>
        <Image src={"/image/activity-more/cloud.png"} alt="Cloud" width={500} height={269} className="z-0 absolute -left-[150px] top-[307px] animate-floatX" />
        <Image src={"/image/activity-more/cloud.png"} alt="Cloud" width={288} height={155} className="z-0 absolute left-[173px] top-[62px] animate-floatX" />
        <Image src={"/image/activity-more/cloud.png"} alt="Cloud" width={560} height={253} className="z-0 absolute -right-[173px] top-[45px] animate-floatX" />
        <Image src={"/image/activity-more/cloud.png"} alt="Cloud" width={383} height={173} className="z-0 absolute right-[510px] top-[518px] animate-floatX" />
        <Image src={"/image/activity-more/cloud.png"} alt="Cloud" width={383} height={173} className="z-0 absolute right-[310px] top-[818px] animate-floatX" />
      </div>
      <div className='max-w-[1208px] xl:mx-auto mx-10 flex flex-col ' >
        <div className='mt-[300px]'>
          <AboutInfo />
        </div>
        <div className='relative bg-[radial-gradient(ellipse_at_center,_rgba(0,163,247,0.2)_0%,_rgba(0,163,247,0.08)_40%,_transparent_80%)] mt-[300px]'>
          <AboutActivityHistory />
          <Image src={"/image/activity-more/cloud.png"} alt="Cloud" width={500} height={269} className="-z-10 absolute -left-[150px] top-[307px] animate-floatX" />
          <Image src={"/image/activity-more/cloud.png"} alt="Cloud" width={288} height={155} className="-z-10 absolute left-[173px] top-[62px] animate-floatX" />
          <Image src={"/image/activity-more/cloud.png"} alt="Cloud" width={560} height={253} className="-z-10 absolute -right-[173px] top-[45px] animate-floatX" />
          <Image src={"/image/activity-more/cloud.png"} alt="Cloud" width={383} height={173} className="-z-10 absolute right-[510px] top-[518px] animate-floatX" />
          <Image src={"/image/activity-more/cloud.png"} alt="Cloud" width={383} height={173} className="-z-10 absolute right-[310px] top-[818px] animate-floatX" />
        </div>
        <div className='mt-[300px]'>
          <ProfessorsSection />
        </div>
        <div className='mt-[300px] mb-[200px]' id='contact'>
          <Contact />
        </div>
      </div>
      <Image src={"/image/activity-more/cloud.png"} alt="Cloud" width={500} height={269} className="z-0 absolute -left-[150px] top-[307px] animate-floatX" />
      <Image src={"/image/activity-more/cloud.png"} alt="Cloud" width={288} height={155} className="z-0 absolute left-[173px] top-[62px] animate-floatX" />
      <Image src={"/image/activity-more/cloud.png"} alt="Cloud" width={560} height={253} className="z-0 absolute -right-[173px] top-[45px] animate-floatX" />
      <Image src={"/image/activity-more/cloud.png"} alt="Cloud" width={383} height={173} className="z-0 absolute right-[510px] top-[518px] animate-floatX" />
      <Image src={"/image/activity-more/cloud.png"} alt="Cloud" width={383} height={173} className="z-0 absolute right-[310px] top-[818px] animate-floatX" />
    </main >
  );
}
