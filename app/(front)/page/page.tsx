import AwardCard from '@/components/award-card';

export default function Home() {
  return (
    <div className='flex flex-col justify-center items-center gap-10'>
      <p className='text-3xl font-bold my-10'>Award</p>
      <AwardCard
        image='/assets/images/rewardImage.png'
        name='Morbi habitasse felis nulla arcu, morbi ultricies Morbi habitasse felis nulla.'
        description='Volutpat tellus porta felis, accumsan. Praesent quis amet et scelerisque dictum fringilla id. Volutpat tellus porta felis, accumsan. Praesent quis amet et scelerisque dictum fringilla id. Volutpat tellus porta felis, accumsan. Praesent quis amet et scelerisque dictum fringilla id.'
        date='16 Sep. 2023'
      />
      <AwardCard
        image='/assets/images/rewardImage.png'
        name='Morbi habitasse felis nulla arcu, morbi ultricies Morbi habitasse felis nulla.'
        description='Volutpat tellus porta felis, accumsan. Praesent quis amet et scelerisque dictum fringilla id. Volutpat tellus porta felis, accumsan. Praesent quis amet et scelerisque dictum fringilla id. Volutpat tellus porta felis, accumsan. Praesent quis amet et scelerisque dictum fringilla id.'
        date='16 Sep. 2023'
      />
      <AwardCard
        image='/assets/images/rewardImage.png'
        name='Morbi habitasse felis nulla arcu, morbi ultricies Morbi habitasse felis nulla.'
        description='Volutpat tellus porta felis, accumsan. Praesent quis amet et scelerisque dictum fringilla id. Volutpat tellus porta felis, accumsan. Praesent quis amet et scelerisque dictum fringilla id. Volutpat tellus porta felis, accumsan. Praesent quis amet et scelerisque dictum fringilla id.'
        date='16 Sep. 2023'
      />
    </div>
  );
}
