import Image from 'next/image';
import researchIcon from '@/public/assets/images/researchIcon.png';
import conferenceIcon from '@/public/assets/images/conferenceIcon.png';
import productIcon from '@/public/assets/images/productIcon.png';
import aboutImage from '@/public/image/aboutImage.png';
import { Card, CardBody, CardHeader } from '@nextui-org/react';
const AboutCard = () => {
  const cardData = [
    {
      id: 1,
      title: 'Research',
      description:
        'ส่งเสริมให้นิสิตเข้าร่วม และสร้างงานวิจัย โดยนำข้อมูลที่ได้มาวิเคราะห์ สรุปผลด้วยเทคนิค AI และวิทยาการข้อมูล',
      image: researchIcon,
    },
    {
      id: 2,
      title: 'Conference',
      description:
        'พัฒนาทักษะการจัดการระบบและการพัฒนาซอฟต์แวร์ ผ่านการฝึกปฏิบัติจริงและเครื่องมือสมัยใหม่',
      image: conferenceIcon,
    },
    {
      id: 3,
      title: 'Product',
      description:
        'เรียนรู้การประมวลผลบนคลาวด์ การจัดการโครงสร้างพื้นฐาน และบริการคลาวด์ต่างๆ',
      image: productIcon,
    },
  ];

  return (
    <>
      <div className='grid sm:grid-cols-3 grid-cols-1 sm:flex-row gap-[24px] w-full justify-center'>
        {cardData.map((card) => (
          <div>
            <Card
              key={card.id}
              className='py-[32px] px-[24px] rounded-xl h-full'
              style={{
                backgroundColor: '#E5F6FF',
              }}
            >
              <CardHeader className=' pb-0 pt-2 px-4  justify-center items-center'>
                <div className='flex w-1/2'>
                  <Image
                    alt={card.title}
                    src={card.image}
                  />
                </div>
              </CardHeader>
              <CardBody
                className='overflow-visible py-2 justify-start items-start '
                style={{ height: '1/4' }}
              >
                <h4
                  className='font-bold text-2xl'
                  style={{ color: '#006DA5' }}
                >
                  {card.title}
                </h4>
                <p
                  className='text-base lg:text-lg'
                  style={{ color: '#006DA5' }}
                >
                  {card.description}
                </p>
              </CardBody>
            </Card>
          </div>
        ))}
      </div>
    </>
  );
};

const AboutInfo = () => {
  return (
    <>
      <div className='flex flex-col sm:flex-row mt-10 justify-center items-center gap-10'>
        <div className='flex flex-col gap-[40px] w-full sm:w-1/2 justify-center'>
          <h1 className='text-center sm:text-left text-[64px]'>
            <span className='text-sky-500'>CNC</span> เราทำอะไร
          </h1>
          <div>
            <p className='text-xs sm:text-[16px] lg:text-[18px] text-center sm:text-left leading-relaxed md:leading-loose space-y-1'>
              <span className='block'>
                เราเป็นห้องปฏิบัติการที่มุ่งเน้นการพัฒนาวิจัย และพัฒนานิสิตให้มี
              </span>
              <span className='block'>
                ทักษะด้านเครือข่ายคอมพิวเตอร์ (Network) การพัฒนาซอฟต์แวร์ DevOps
              </span>
              <span className='block'>
                การประมวลผลบนคลาวด์ (Cloud) และวิทยาการข้อมูล (Data Science)
              </span>
              <span className='block'>ผ่านกิจกรรม 3 ส่วนหลัก</span>
            </p>
          </div>
        </div>
        <div className='w-full sm:w-1/2 flex justify-center'>
          <Image
            src={aboutImage}
            alt='CNC About Image'
          />
        </div>
      </div>
    </>
  );
};

const AboutMain = () => {
  return (
    <div className='flex flex-col'>
      <div className='flex flex-col gap-10'>
        <AboutInfo />
        <AboutCard />
      </div>
    </div>
  );
};

export default function AboutPage() {
  return <AboutMain />;
}
