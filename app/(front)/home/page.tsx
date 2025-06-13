import Image from 'next/image';
import logo from '@/public/image/cnclogo.png';
import pic from '@/public/image/pics.png';
import { about } from '@/data/about';
import AboutInfo from '@/app/(front)/about-info/page';
import ProfessorsSection from '@/components/professors-section';
export default function AboutPage() {
  return (
    <main className='min-h-screen relative overflow-x-hidden overflow-y-scroll snap-y snap-mandatory h-screen scroll-smooth'>
      <div className='flex flex-col justify-center justify-items-center items-center text-center gap-5 z-10 h-screen snap-start relative'>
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
          <p className='text-balance '>
            ห้องปฏิบัติการที่มุ่งเน้นพัฒนาความรู้ และทักษะด้านเครือข่ายคอมพิวเตอร์ (Network) การพัฒนาซอฟต์แวร์ <br />
            DevOps, การประมวลผลบนคลาวด์ (Cloud) และวิทยาการข้อมูล (Data Science)
          </p>
        </div>
        <button className='bg-[#00A3F7] text-white rounded-full py-[11px] px-[22px]'>
          เข้าร่วมกับเรา
        </button>
      </div>
      {/* <section className="h-screen bg-red-200 flex items-center justify-center snap-start">
        <h1 className="text-4xl font-bold">Section 1</h1>
      </section>
      <section className="h-screen bg-blue-200 flex items-center justify-center snap-start">
        <h1 className="text-4xl font-bold">Section 2</h1>
      </section>
      <section className="h-screen bg-green-200 flex items-center justify-center snap-start">
        <h1 className="text-4xl font-bold">Section 3</h1>
      </section> */}
      <div className='h-screen relative bg-[radial-gradient(ellipse_at_center,_rgba(0,163,247,0.2)_0%,_rgba(0,163,247,0.08)_40%,_transparent_80%)]'>
        <Image src={"/image/activity-more/cloud.png"} alt="Cloud" width={500} height={269} className="z-0 absolute -left-[150px] top-[307px] animate-floatX" />
        <Image src={"/image/activity-more/cloud.png"} alt="Cloud" width={288} height={155} className="z-0 absolute left-[173px] top-[62px] animate-floatX" />
        <Image src={"/image/activity-more/cloud.png"} alt="Cloud" width={560} height={253} className="z-0 absolute -right-[173px] top-[45px] animate-floatX" />
        <Image src={"/image/activity-more/cloud.png"} alt="Cloud" width={383} height={173} className="z-0 absolute right-[510px] top-[518px] animate-floatX" />
        <Image src={"/image/activity-more/cloud.png"} alt="Cloud" width={383} height={173} className="z-0 absolute right-[310px] top-[818px] animate-floatX" />
      </div>
      <div className=' h-screen snap-start pt-40 pb-40 flex flex-col' id='test'>
        <AboutInfo/>
        <div className='sm:m-20'>
          <ProfessorsSection />
        </div>
      </div>
      <Image src={"/image/activity-more/cloud.png"} alt="Cloud" width={500} height={269} className="z-0 absolute -left-[150px] top-[307px] animate-floatX" />
      <Image src={"/image/activity-more/cloud.png"} alt="Cloud" width={288} height={155} className="z-0 absolute left-[173px] top-[62px] animate-floatX" />
      <Image src={"/image/activity-more/cloud.png"} alt="Cloud" width={560} height={253} className="z-0 absolute -right-[173px] top-[45px] animate-floatX" />
      <Image src={"/image/activity-more/cloud.png"} alt="Cloud" width={383} height={173} className="z-0 absolute right-[510px] top-[518px] animate-floatX" />
      <Image src={"/image/activity-more/cloud.png"} alt="Cloud" width={383} height={173} className="z-0 absolute right-[310px] top-[818px] animate-floatX" />
    </main>
  );
}
