import Image from "next/image"
import Navbar from "@/components/navbar"
import { Button } from "@/components/ui/button"

export default function Home() {
  return (
    <div>
      <Navbar />
      <div className="flex w-screen h-screen md:items-center px-4 pt-20">
        <div className="flex flex-col md:flex-row w-screen md:pl-24">
          <div className="w-full md:w-[600px]">
            <h3 className="text-[#8F5CDB] font-semibold text-sm md:text-base">
              SENIOR CARE SERVICES
            </h3>
            <h1 className="pt-2 pb-4 text-4xl md:text-6xl font-bold">
              <span className="text-nowrap">Best elder care for</span>
              <br />
              <span className="text-nowrap">your loved ones</span>
            </h1>
            <p className="text-sm md:text-base max-w-prose text-nowrap pb-4">
              <span>Elit amet enim, pretium consequat lectus odio ut sed enim at leo,</span>
              <br />
              <span>vel, adipiscing orci, sed aliquam cras et, gravida elementum non</span>
              <br />
              <span>egestas suspendisse felis morbi tempus morbi magna ultrices</span>
            </p>
            <Button className="bg-[#8F5CDB] font-black hover:bg-[#ab8bda]">Contact Me</Button>
          </div>
          <div className="relative shrink-0 w-[300px] h-[300px] mt-8 md:w-[400px] md:h-[400px]">
            <Image
              src="/instagram_default.jpg"
              fill
              alt="candid"
              priority
            />
          </div>
        </div>
      </div>
      <div className="h-screen">page 2</div>
    </div>
  )
}