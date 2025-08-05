import Image from 'next/image'
import Button from './Button'

const Hero = () => {
  return (
    <section className="max-container padding-container flex flex-col gap-10 py-6 pb-16 md:gap-16 lg:gap-20 lg:py-12 lg:pb-24 xl:flex-row xl:gap-28">
      <div className="hero-map image-parallax" />

      <div className="relative z-20 flex flex-1 flex-col xl:w-1/2">
        <div className="absolute left-[-5px] top-[-20px] w-8 h-8 sm:w-10 sm:h-10 lg:w-[50px] lg:h-[50px]">
          <div className="w-full h-full bg-gradient-primary rounded-xl flex items-center justify-center image-float">
            <Image 
              src="/camp.svg"
              alt="camp"
              width={30}
              height={30}
              className="w-4 h-4 sm:w-6 sm:h-6 lg:w-8 lg:h-8 image-pulse"
            />
          </div>
        </div>
        <h1 className="bold-40 lg:bold-64 xl:bold-88 mt-4">
          Discover Your Next 
          <span className="gradient-text"> Adventure</span>
        </h1>
        <p className="regular-16 mt-4 sm:mt-6 text-neutral-60 xl:max-w-[520px]">
          Embark on unforgettable journeys with Hilink. From mountain peaks to hidden trails, 
          we connect you with the world's most breathtaking destinations. Your next adventure awaits.
        </p>

        <div className="my-8 sm:my-11 flex flex-wrap gap-3 sm:gap-5">
          <div className="flex items-center gap-1 sm:gap-2">
            {Array(5).fill(1).map((_, index) => (
              <Image 
                src="/star.svg"
                key={index}
                alt="star"
                width={24}
                height={24}
                className="w-4 h-4 sm:w-6 sm:h-6 image-bounce"
                style={{ animationDelay: `${index * 0.1}s` }}
              />
            ))}
          </div>

          <p className="bold-16 lg:bold-20 text-secondary-600">
            2.5M+
            <span className="regular-16 lg:regular-20 ml-1 text-neutral-70">Happy Adventurers</span>
          </p>
        </div>

        <div className="flex flex-col w-full gap-3 sm:flex-row">
          <Button 
            type="button" 
            title="Start Exploring" 
            variant="btn_primary" 
          />
          <Button 
            type="button" 
            title="Watch Demo" 
            icon="/play.svg"
            variant="btn_outline" 
          />
        </div>
      </div>

      <div className="relative flex flex-1 items-start mt-8 xl:mt-0">
        <div className="relative z-20 flex w-full max-w-[268px] mx-auto xl:mx-0 flex-col gap-6 sm:gap-8 rounded-3xl glass px-6 py-6 sm:px-7 sm:py-8 shadow-glow card-hover card-tilt image-slide-in">

           <div className="flex flex-col">
            <div className="flexBetween">
              <p className="regular-14 sm:regular-16 text-neutral-40">Location</p>
              <Image src="/close.svg" alt="close" width={24} height={24} className="w-5 h-5 sm:w-6 sm:h-6 image-hover" />
            </div>
            <p className="bold-18 sm:bold-20 text-white">Swiss Alps</p>
          </div>

          <div className="flexBetween">
            <div className="flex flex-col">
              <p className="regular-14 sm:regular-16 block text-neutral-40">Distance</p>
              <p className="bold-18 sm:bold-20 text-white">173.28 mi</p>
            </div>
            <div className="flex flex-col">
              <p className="regular-14 sm:regular-16 block text-neutral-40">Elevation</p>
              <p className="bold-18 sm:bold-20 text-white">2.040 km</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero