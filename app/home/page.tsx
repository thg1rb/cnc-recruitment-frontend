import Image from 'next/image';
import logo from '@/public/image/cnclogo.png';
import pic from '@/public/image/pics.png';
import { about } from '@/data/about';
import Activity from '@/components/activity-card';

export default function AboutPage() {
  return (
    <main className='flex flex-col justify-center items-center gap-20'>
      <div className='flex flex-col justify-center justify-items-center items-center text-center gap-5'>
        <Image
          src={logo}
          width={266}
          alt='logo'
        />
        <h1>
          <span className='text-sky-500'>C</span>
          ommunications, i
          <span className='text-sky-500'>N</span>ntegrated
          Systems{' '}
        </h1>
        <h1>
          and <span className='text-sky-500'>C</span>loud
          Research Laboratory{' '}
        </h1>
        <p className='text-balance '>
          ห้องปฏิบัติการและวิจัย CNC
          สังกัดภาควิชาวิทยาการคอมพิวเตอร์ <br />
          คณะวิทยาศาสตร์ มหาวิทยาลัยเกษตรศาสตร์ บางเขน
        </p>
      </div>
      <div className='w-4/5'>
        {/* <div >  */}
        <p className='text-sky-600 pb-5 '>
          กิจกรรมและงานวิจัย
        </p>
        <div className='flex  flex-col-reverse justify-between justify-items-center  md:flex-row '>
          <div className='flex flex-col gap-2 w-3/5 '>
            <h1>Activities & Research</h1>
            <p>
              Communication Networks, Data Science, Web
              Technology, Software engineer and
              Applications, IoT, Deep Learning เป็นต้น
            </p>
            <li>C With ต้องสู้</li>
            <li>Fun(d) Com</li>
            <li>Python Clinic</li>
          </div>
          <div>
            <Image
              src={pic}
              alt='logo'
              width={470}
            />
          </div>
          {/* </div> */}
        </div>
      </div>
    </main>
  );
}
