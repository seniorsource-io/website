import Image from "next/image"

export default function Navbar() {
  return (
    <nav className="absolute w-full bg-white px-4 md:px-20 py-4">
      <div className="flex items-center justify-between">
        <Image 
          src="/instagram_default.jpg"
          width={32}
          height={32}
          alt="Logo" 
        />
        <h1 className="absolute left-1/2 -translate-x-1/2 text-lg font-medium">Ashley Krause</h1>
        <div className="hidden md:flex items-center justify-end gap-8">
          <div className="hover:text-gray-600 cursor-pointer">Home</div>
          <div className="hover:text-gray-600 cursor-pointer">About</div>
          <div className="hover:text-gray-600 cursor-pointer">Contact</div>
        </div>
      </div>
    </nav>
  )
}