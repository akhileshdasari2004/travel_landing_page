import { NAV_LINKS } from "@/constants"
import Image from "next/image"
import Link from "next/link"
import Button from "./Button"

const Navbar = () => {
  return (
    <nav className="flexBetween max-container padding-container relative z-30 py-5">
      <Link href="/" className="flex items-center gap-2">
        <div className="w-10 h-10 bg-gradient-primary rounded-xl flex items-center justify-center image-pulse">
          <span className="text-white font-bold text-lg">H</span>
        </div>
        <span className="text-2xl font-bold gradient-text">Hilink</span>
      </Link>

      <ul className="hidden h-full gap-12 lg:flex">
        {NAV_LINKS.map((link) => (
          <Link href={link.href} key={link.key} className="regular-16 text-neutral-70 flexCenter cursor-pointer pb-1.5 transition-all hover:text-primary-100 hover:font-semibold">
            {link.label}
          </Link>
        ))}
      </ul>

      <div className="lg:flexCenter hidden">
        <Button 
          type="button"
          title="Get Started"
          icon="/user.svg"
          variant="btn_primary"
        />
      </div>

      <Image 
        src="menu.svg"
        alt="menu"
        width={32}
        height={32}
        className="inline-block cursor-pointer lg:hidden image-hover image-shake"
      />
    </nav>
  )
}

export default Navbar