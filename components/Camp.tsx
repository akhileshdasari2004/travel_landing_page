import { PEOPLE_URL } from "@/constants";
import Image from "next/image";

interface CampProps {
  backgroundImage: string;
  title: string;
  subtitle: string;
  peopleJoined: string;
}

const CampSite = ({ backgroundImage, title, subtitle, peopleJoined }: CampProps) => {
  return (
    <div className={`h-full w-full min-w-[300px] sm:min-w-[500px] md:min-w-[800px] lg:min-w-[1100px] ${backgroundImage} bg-cover bg-no-repeat lg:rounded-r-5xl 2xl:rounded-5xl relative overflow-hidden image-hover image-tilt`}>
     <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
     <div className="flex h-full flex-col items-start justify-between p-4 sm:p-6 lg:px-20 lg:py-10 relative z-10">
      <div className="flexCenter gap-3 sm:gap-4">
        <div className="rounded-xl bg-gradient-primary p-3 sm:p-4 shadow-glow image-pulse">
          <Image
            src="/folded-map.svg"
            alt="map"
            width={28}
            height={28}
            className="w-5 h-5 sm:w-7 sm:h-7"
          />
        </div>
        <div className="flex flex-col gap-1">
          <h4 className="bold-16 sm:bold-18 text-white">{title}</h4>
          <p className="regular-12 sm:regular-14 text-neutral-30">{subtitle}</p>
        </div>
      </div>

      <div className="flexCenter gap-4 sm:gap-6">
        <span className="flex -space-x-2 sm:-space-x-4 overflow-hidden">
          {PEOPLE_URL.map((url, index) => (
            <Image 
              className="inline-block h-8 w-8 sm:h-10 sm:w-10 rounded-full border-2 border-white image-hover image-bounce"
              src={url}
              key={url}
              alt="person"
              width={52}
              height={52}
              style={{ animationDelay: `${index * 0.1}s` }}
            />
          ))}
        </span>
        <p className="bold-14 sm:bold-16 md:bold-20 text-white">{peopleJoined}</p>
      </div>
     </div>
    </div>
  )
}

const Camp = () => {
  return (
    <section className="2xl:max-container relative flex flex-col py-8 sm:py-10 lg:mb-10 lg:py-20 xl:mb-20">
      <div className="hide-scrollbar flex h-[280px] sm:h-[320px] md:h-[340px] lg:h-[400px] xl:h-[640px] w-full items-start justify-start gap-4 sm:gap-6 lg:gap-8 overflow-x-auto">
        <CampSite 
          backgroundImage="bg-bg-img-1"
          title="Alpine Peak Camp"
          subtitle="Swiss Alps, Switzerland"
          peopleJoined="150+ Adventurers"
        />
        <CampSite 
          backgroundImage="bg-bg-img-2"
          title="Mountain Vista Lodge"
          subtitle="Rocky Mountains, Canada"
          peopleJoined="200+ Explorers"
        />
      </div>

      <div className="flexEnd mt-6 sm:mt-8 lg:mt-10 px-4 sm:px-6 lg:-mt-60 lg:mr-6">
        <div className="bg-gradient-primary p-6 sm:p-8 lg:max-w-[500px] xl:max-w-[734px] xl:rounded-6xl xl:px-16 xl:py-20 relative w-full overflow-hidden rounded-3xl shadow-glow-lg card-hover image-zoom-in">
          <h2 className="regular-20 sm:regular-24 md:regular-32 2xl:regular-64 capitalize text-white">
            <strong>Ready for Your Next</strong> Epic Adventure?
          </h2>
          <p className="regular-14 xl:regular-16 mt-3 sm:mt-5 text-neutral-20 leading-relaxed">
            Join thousands of adventurers who trust Hilink to guide their journeys. From hidden trails to breathtaking peaks, 
            we're here to make every expedition unforgettable and safe.
          </p>
          <Image 
            src="/quote.svg"
            alt="camp-2"
            width={186}
            height={219}
            className="camp-quote opacity-20 image-rotate"
          />
        </div>
      </div>
    </section>
  )
}

export default Camp