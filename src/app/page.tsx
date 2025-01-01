"use client"

import { useRef } from "react"
import Image from "next/image"
import Navbar from "@/components/navbar"
import { Button } from "@/components/ui/button"

export default function Home() {

  const home = useRef(null)
  const about = useRef(null)
  const contact = useRef(null)

  return (
    <div>
      <Navbar homeRef={home} aboutRef={about} contactRef={contact} />
      <div ref={home} className="flex w-screen h-screen md:items-center px-4 pt-20">
        <div className="flex flex-col md:flex-row w-screen md:pl-24">
          <div className="w-full md:w-[600px]">
            <h3 className="text-[#8F5CDB] font-semibold text-sm md:text-base">
              SENIOR CARE SERVICES
            </h3>
            <h1 className="flex flex-col pt-2 pb-4 text-4xl md:text-6xl font-bold text-nowrap">
              <span>Best elder care for</span>
              <span>your loved ones</span>
            </h1>
            <div className="text-sm md:text-base pb-4 text-nowrap">
              <p>Elit amet enim, pretium consequat lectus odio ut sed enim at leo,</p>
              <p>vel, adipiscing orci, sed aliquam cras et, gravida elementum non</p>
              <p>egestas suspendisse felis morbi tempus morbi magna ultrices</p>
            </div>
            <Button className="bg-[#8F5CDB] font-black hover:bg-[#ab8bda]">Contact</Button>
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
      <div ref={about} className="flex flex-col w-screen h-screen md:items-center px-4 pt-20 md:pt-20">
        <div className="md:text-nowrap">
          <h3 className="text-[#8F5CDB] font-semibold text-xs md:text-sm">OUR SERVICES</h3>
          <h1 className="py-2 text-2xl md:text-4xl font-bold">A wide range of services</h1>
          <p>Elit amet enim, pretium consequat lectus odio ut sed enim at level adipiscing orci sed aliquam craset, gravida elementum non egestas.</p>
        </div>
        <div className="max-w-fit grid grid-cols-1 md:grid-cols-2 gap-4 gap-y-24 pt-8">
          <div className="relative">
            <Image
              className="rounded-xl shadow-lg"
              src="/1.png" 
              width={320}
              height={320}
              alt="home care"
            />
            <div className="absolute w-[90%] h-32 top-44 bg-white shadow-lg rounded-tr-xl rounded-bl-xl rounded-br-xl px-4 pt-6">
              <h2 className="font-bold">Home Care</h2>
              <p className="text-xs text-gray-600">Elit amet enim, pretium consequat lectus odio ut sed enim level adipiscing sed aliquam craset.</p>
            </div>
          </div>
          <div className="relative">
            <Image
              className="rounded-xl shadow-lg"
              src="/2.png" 
              width={320}
              height={320}
              alt="home care"
            />
            <div className="absolute w-[90%] h-32 top-44 bg-white shadow-lg rounded-tr-xl rounded-bl-xl rounded-br-xl px-4 pt-6">
              <h2 className="font-bold">Special needs care</h2>
              <p className="text-xs text-gray-600">Elit amet enim, pretium consequat lectus odio ut sed enim level adipiscing sed aliquam craset.</p>
            </div>
          </div>
          <div className="relative">
            <Image
              className="rounded-xl shadow-lg"
              src="/3.png" 
              width={320}
              height={320}
              alt="home care"
            />
            <div className="absolute w-[90%] h-32 top-44 bg-white shadow-lg rounded-tr-xl rounded-bl-xl rounded-br-xl px-4 pt-6">
              <h2 className="font-bold">Memory care</h2>
              <p className="text-xs text-gray-600">Elit amet enim, pretium consequat lectus odio ut sed enim level adipiscing sed aliquam craset.</p>
            </div>
          </div>
          <div className="relative">
            <Image
              className="rounded-xl shadow-lg"
              src="/4.png" 
              width={320}
              height={320}
              alt="home care"
            />
            <div className="absolute w-[90%] h-32 top-44 bg-white shadow-lg rounded-tr-xl rounded-bl-xl rounded-br-xl px-4 pt-6">
              <h2 className="font-bold">Weekly activities</h2>
              <p className="text-xs text-gray-600">Elit amet enim, pretium consequat lectus odio ut sed enim level adipiscing sed aliquam craset.</p>
            </div>
          </div>
        </div>
      </div>
      <div ref={contact} className="h-screen">
        
      </div>
    </div>
  )
}