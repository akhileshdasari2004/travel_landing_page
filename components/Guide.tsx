import Image from 'next/image'
import React from 'react'

const Guide = () => {
  return (
    <section className="flexCenter flex-col">
      <div className="padding-container max-container w-full pb-12 sm:pb-16 lg:pb-24">
        <div className="flex items-center gap-2 sm:gap-3 mb-3">
          <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-primary rounded-xl flex items-center justify-center image-float">
            <Image src="/camp.svg" alt="camp" width={24} height={24} className="w-5 h-5 sm:w-6 sm:h-6 image-pulse" />
          </div>
          <p className="uppercase regular-16 sm:regular-18 text-primary-100 font-semibold">
            Your Adventure Companion
          </p>
        </div>
        <div className="flex flex-col lg:flex-row gap-5 lg:gap-10">
          <h2 className="bold-32 sm:bold-40 lg:bold-64 lg:max-w-[390px]">
            Navigate with 
            <span className="gradient-text"> Confidence</span>
          </h2>
          <p className="regular-16 text-neutral-70 lg:max-w-[520px] leading-relaxed">
            With Hilink's advanced navigation system, you'll never lose your way again. Our offline maps work seamlessly 
            even in the most remote locations, ensuring your adventure stays on track. Explore with confidence and 
            discover the world's most beautiful destinations.
          </p>
        </div>
      </div>

      <div className="flexCenter max-container relative w-full">
        <Image 
          src="/boat.png"
          alt="boat"
          width={1440}
          height={580}
          className="w-full object-cover object-center 2xl:rounded-6xl image-hover image-parallax"
        />

        <div className="absolute flex glass py-6 sm:py-8 pl-4 sm:pl-5 pr-6 sm:pr-7 gap-3 rounded-3xl shadow-glow left-4 sm:left-[5%] lg:top-20 backdrop-blur-md card-hover image-slide-in">
          <Image 
            src="/meter.svg"
            alt="meter"
            width={16}
            height={158}
            className="h-full w-auto image-pulse"
          />
          <div className="flexBetween flex-col">
            <div className='flex w-full flex-col'>
              <div className="flexBetween w-full">
                <p className="regular-14 sm:regular-16 text-neutral-40">Destination</p>
                <p className="bold-14 sm:bold-16 text-primary-100">48 min</p>
              </div>
              <p className="bold-18 sm:bold-20 mt-2 text-white">Matterhorn Peak</p>
            </div>

            <div className='flex w-full flex-col'>
              <p className="regular-14 sm:regular-16 text-neutral-40">Starting Point</p>
              <h4 className="bold-18 sm:bold-20 mt-2 whitespace-nowrap text-white">Zermatt Village</h4>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Guide