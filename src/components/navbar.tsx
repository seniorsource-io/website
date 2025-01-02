import Image from "next/image"

interface NavbarProps {
  homeRef: React.RefObject<HTMLDivElement>
  aboutRef: React.RefObject<HTMLDivElement>
  contactRef: React.RefObject<HTMLDivElement>
}

export default function Navbar({ homeRef, servicesRef, aboutRef, contactRef }: NavbarProps) {
  return (
    <nav className="fixed h-16 w-full z-50 bg-white px-4 md:px-20 py-4">
      <div className="flex items-center justify-between">
        <Image 
          src="/instagram_default.jpg"
          width={32}
          height={32}
          alt="Logo" 
        />
        <h1 className="absolute left-1/2 -translate-x-1/2 text-lg font-medium">Ashley Krause</h1>
        <div className="hidden md:flex items-center justify-end gap-8">
          <div 
            className="hover:text-gray-600 cursor-pointer"
            onClick={() => {homeRef.current?.scrollIntoView({ behavior: "smooth" })}}
          >Home</div>
          <div 
            className="hover:text-gray-600 cursor-pointer"
            onClick={() => {servicesRef.current?.scrollIntoView({ behavior: "smooth" })}}
          >Services</div>
          <div 
            className="hover:text-gray-600 cursor-pointer"
            onClick={() => {aboutRef.current?.scrollIntoView({ behavior: "smooth" })}}
          >About</div>
          <div 
            className="hover:text-gray-600 cursor-pointer"
            onClick={() => {contactRef.current?.scrollIntoView({ behavior: "smooth" })}}
          >Contact</div>
        </div>
      </div>
    </nav>
  )
}