import { FOOTER_CONTACT_INFO, FOOTER_LINKS, SOCIALS } from '@/constants'
import Image from 'next/image'
import Link from 'next/link'
import React from 'react'

const Footer = () => {
  return (
    <footer className="flexCenter mb-12 sm:mb-16 lg:mb-24">
      <div className="padding-container max-container flex w-full flex-col gap-10 sm:gap-12 lg:gap-14">
        <div className="flex flex-col items-start justify-center gap-8 sm:gap-[10%] md:flex-row">
          <Link href="/" className="mb-6 sm:mb-8 lg:mb-10 flex items-center gap-2">
            <div className="w-8 h-8 sm:w-10 sm:h-10 bg-gradient-primary rounded-xl flex items-center justify-center image-pulse">
              <span className="text-white font-bold text-sm sm:text-lg">H</span>
            </div>
            <span className="text-xl sm:text-2xl font-bold gradient-text">Hilink</span>
          </Link>

          <div className='flex flex-col sm:flex-row flex-wrap gap-8 sm:gap-10 sm:justify-between md:flex-1'>
            {FOOTER_LINKS.map((columns) => (
              <FooterColumn title={columns.title} key={columns.title}>
                <ul className="regular-14 flex flex-col gap-3 sm:gap-4 text-neutral-60">
                  {columns.links.map((link) => (
                    <Link href="/" key={link} className="hover:text-primary-100 transition-colors">
                      {link}
                    </Link>
                  ))}
                </ul>
              </FooterColumn>
            ))}

            <div className="flex flex-col gap-4 sm:gap-5">
              <FooterColumn title={FOOTER_CONTACT_INFO.title}>
                {FOOTER_CONTACT_INFO.links.map((link) => (
                  <Link
                    href="/"
                    key={link.label}
                    className="flex gap-3 sm:gap-4 md:flex-col lg:flex-row hover:text-primary-100 transition-colors"
                  >
                    <p className="whitespace-nowrap text-neutral-60">
                      {link.label}:
                    </p>
                    <p className="medium-14 whitespace-nowrap text-primary-100">
                      {link.value}
                    </p>
                  </Link>
                ))}
              </FooterColumn>
            </div>

            <div className="flex flex-col gap-4 sm:gap-5">
              <FooterColumn title={SOCIALS.title}>
                <ul className="regular-14 flex gap-3 sm:gap-4 text-neutral-60">
                  {SOCIALS.links.map((link, index) => (
                    <Link href="/" key={link} className="hover:scale-110 transition-transform image-bounce" style={{ animationDelay: `${index * 0.1}s` }}>
                      <Image src={link} alt="logo" width={24} height={24} className="w-5 h-5 sm:w-6 sm:h-6 image-hover" />
                    </Link>
                  ))}
                </ul>
              </FooterColumn>
            </div>
          </div>
        </div>

        <div className="border border-neutral-30 bg-neutral-20" />
        <p className="regular-14 w-full text-center text-neutral-60">2024 Hilink | All rights reserved</p>
      </div>
    </footer>
  )
}

type FooterColumnProps = {
  title: string;
  children: React.ReactNode;
}

const FooterColumn = ({ title, children }: FooterColumnProps) => {
  return (
    <div className="flex flex-col gap-4 sm:gap-5">
      <h4 className="bold-16 sm:bold-18 whitespace-nowrap text-neutral-90">{title}</h4>
      {children}
    </div>
  )
}

export default Footer