import React from 'react'
import Button from './Button'
import Image from 'next/image'

const GetApp = () => {
  return (
    <section className="flexCenter w-full flex-col pb-16 sm:pb-20 lg:pb-[100px]">
      <div className="get-app">
        <div className="z-20 flex w-full flex-1 flex-col items-start justify-center gap-8 sm:gap-12">
          <h2 className="bold-32 sm:bold-40 lg:bold-64 xl:max-w-[320px]">
            Download 
            <span className="gradient-text-secondary"> Hilink</span> Now!
          </h2>
          <p className="regular-16 text-neutral-20">Available on iOS and Android</p>
          <div className="flex w-full flex-col gap-3 whitespace-nowrap xl:flex-row">
            <Button 
              type="button"
              title="App Store"
              icon="/apple.svg"
              variant="btn_white"
              full
            />
            <Button 
              type="button"
              title="Play Store"
              icon="/android.svg"
              variant="btn_secondary"
              full
            />
          </div>
        </div>

        <div className="flex flex-1 items-center justify-end mt-8 sm:mt-0">
          <Image 
            src="/phones.png" 
            alt="phones" 
            width={550} 
            height={870} 
            className="w-48 sm:w-64 md:w-80 lg:w-96 xl:w-auto image-float image-tilt image-glow"
          />
        </div>
      </div>
    </section>
  )
}

export default GetApp