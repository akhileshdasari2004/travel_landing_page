import { FEATURES } from '@/constants'
import Image from 'next/image'
import React from 'react'

const Features = () => {
  return (
    <section className="flex-col flexCenter overflow-hidden bg-gradient-to-br from-neutral-10 to-neutral-20 bg-center bg-no-repeat py-12 sm:py-16 lg:py-24">
      <div className="max-container padding-container relative w-full flex flex-col lg:flex-row lg:justify-end">
        <div className="flex flex-1 lg:min-h-[900px] order-2 lg:order-1">
          <Image
            src="/phone.png"
            alt="phone"
            width={440}
            height={1000}
            className="feature-phone image-float image-tilt"
          />
        </div>

        <div className="z-20 flex w-full flex-col lg:w-[60%] order-1 lg:order-2">
          <div className='relative'>
            <div className="absolute left-[-5px] top-[-20px] w-8 h-8 sm:w-10 sm:h-10 lg:w-[50px] lg:h-[50px]">
              <div className="w-full h-full bg-gradient-primary rounded-xl flex items-center justify-center image-pulse">
                <Image
                  src="/camp.svg"
                  alt="camp"
                  width={30}
                  height={30}
                  className="w-4 h-4 sm:w-6 sm:h-6 lg:w-8 lg:h-8"
                />
              </div>
            </div>
            <h2 className="bold-32 sm:bold-40 lg:bold-64 mt-4">
              Powerful Features for 
              <span className="gradient-text"> Modern Adventures</span>
            </h2>
          </div>
          <ul className="mt-8 sm:mt-10 grid gap-8 sm:gap-10 md:grid-cols-2 lg:mg-20 lg:gap-20">
            {FEATURES.map((feature, index) => (
              <FeatureItem 
                key={feature.title}
                title={feature.title} 
                icon={feature.icon}
                description={feature.description}
                variant={feature.variant}
                index={index}
              />
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

type FeatureItem = {
  title: string;
  icon: string;
  description: string;
  variant: string;
  index: number;
}

const FeatureItem = ({ title, icon, description, variant, index }: FeatureItem) => {
  const getIconBg = (variant: string) => {
    switch(variant) {
      case 'primary': return 'bg-gradient-primary';
      case 'secondary': return 'bg-gradient-secondary';
      case 'accent': return 'bg-gradient-accent';
      case 'success': return 'bg-gradient-to-r from-success-400 to-success-600';
      default: return 'bg-gradient-primary';
    }
  };

  return (
    <li className="flex w-full flex-1 flex-col items-start group image-fade-in" style={{ animationDelay: `${index * 0.2}s` }}>
      <div className={`rounded-xl p-3 sm:p-4 lg:p-7 ${getIconBg(variant)} shadow-glow group-hover:shadow-glow-lg transition-all duration-300 image-hover image-ripple`}>
        <Image src={icon} alt="map" width={28} height={28} className="w-6 h-6 sm:w-7 sm:h-7 lg:w-8 lg:h-8 image-pulse" />
      </div>
      <h2 className="bold-18 sm:bold-20 lg:bold-32 mt-4 sm:mt-5 capitalize text-neutral-90">
        {title}
      </h2>
      <p className="regular-14 sm:regular-16 mt-3 sm:mt-5 text-neutral-70 lg:mt-[30px] leading-relaxed">
        {description}
      </p>
    </li>
  )
}

export default Features