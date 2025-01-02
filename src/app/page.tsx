"use client"

import { useRef } from "react"
import Image from "next/image"
import Navbar from "@/components/navbar"
import { Button } from "@/components/ui/button"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"
import {
  Card,
  CardContent
} from "@/components/ui/card"

export default function Home() {

  const home = useRef(null)
  const services = useRef(null)
  const about = useRef(null)
  const contact = useRef(null)

  return (
    <div>
      <Navbar homeRef={home} servicesRef={services} aboutRef={about} contactRef={contact} />
      <div ref={home} className="flex w-screen min-h-min h-screen md:items-center px-4 pt-20">
        <div className="flex flex-col md:flex-row w-screen md:pl-24">
          <div className="w-full md:w-[600px]">
            <h2 className="text-[#8F5CDB] font-semibold text-sm md:text-base">
              SENIOR CARE SERVICES
            </h2>
            <h1 className="flex flex-col pt-2 pb-4 text-4xl md:text-6xl font-semibold text-nowrap">
              <span>Best elder care for </span>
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
      <div ref={services} className="flex flex-col w-screen h-screen md:items-center px-4 pt-20 md:pt-20">
        <div className="w-1/2">
          <h3 className="text-[#8F5CDB] font-semibold text-xs md:text-sm">OUR SERVICES</h3>
          <h1 className="py-2 text-2xl md:text-4xl font-semibold">A wide range of services</h1>
          <p className="text-gray-600">Elit amet enim, pretium consequat lectus odio ut sed enim at level adipiscing orci sed aliquam craset, gravida elementum non egestas.</p>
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
              <h2 className="font-semibold">Home Care</h2>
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
              <h2 className="font-semibold">Special needs care</h2>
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
              <h2 className="font-semibold">Memory care</h2>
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
              <h2 className="font-semibold">Weekly activities</h2>
              <p className="text-xs text-gray-600">Elit amet enim, pretium consequat lectus odio ut sed enim level adipiscing sed aliquam craset.</p>
            </div>
          </div>
        </div>
      </div>
      <div ref={about} className="flex flex-col min-h-min h-screen items-center justify-center">
        <h2 className="text-sm font-semibold text-[#8F5CDB]">TESTIMONIALS</h2>
        <h1 className="flex flex-col items-center pt-2 pb-4 text-2xl md:text-4xl font-semibold text-nowrap">
          <span>Don't take our word, </span>
          <span>take theirs</span>
        </h1>
        <Carousel className="w-2/3">
          <CarouselContent>
            <CarouselItem>
              <div className="p-1">
                <Card>
                  <CardContent className="flex w-full h-[400px] p-12">
                    <div className="flex flex-col justify-center w-2/3">
                      <svg width="54" height="42" viewBox="0 0 54 42" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M29.108 0.492188V12.1772C29.108 15.5376 29.7572 19.0316 31.0555 22.6593C32.3157 26.2489 34.0531 29.6856 36.2679 32.9697C38.4827 36.2155 41.003 39.0031 43.8288 41.3325L53.4518 35.089C51.3515 31.9195 49.5186 28.5018 47.953 24.836C46.3873 21.1319 45.6045 16.9505 45.6045 12.2918V0.492188H29.108ZM0.181873 0.492188V12.1772C0.181873 15.5376 0.831039 19.0316 2.12937 22.6593C3.38952 26.2489 5.127 29.6856 7.3418 32.9697C9.55661 36.2155 12.0578 39.0031 14.8454 41.3325L24.4684 35.089C22.4063 31.9195 20.5925 28.5018 19.0268 24.836C17.4612 21.1319 16.6784 16.9505 16.6784 12.2918V0.492188H0.181873Z" fill="#8F5CDB"/>
                      </svg>
                      <p className="text-gray-600 pb-8 pt-6">Duis aute irure dolor in reprehenderit in volupta velit esse cillum dolore eu fugiat nulla pariatur excepteur sint occaecat cupidatat non proident.”</p>
                      <footer>
                        <span className="block font-semibold">Sophie Moore</span>
                        <span className="block text-[#8F5CDB]">Hillsboro, OR</span>
                      </footer>
                    </div>
                    <div className="hidden md:flex w-1/3 h-full items-center justify-center">
                      <Image 
                        className="rounded-lg max-h-64 max-w-64"
                        src="/instagram_default.jpg"
                        width={340}
                        height={340}
                        alt="candid"
                      />
                    </div>
                  </CardContent>
                </Card>
              </div>
            </CarouselItem>
            <CarouselItem>
              <div className="p-1">
                <Card>
                  <CardContent className="flex w-full h-[400px] p-12">
                    <div className="flex flex-col justify-center w-2/3">
                      <svg width="54" height="42" viewBox="0 0 54 42" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M29.108 0.492188V12.1772C29.108 15.5376 29.7572 19.0316 31.0555 22.6593C32.3157 26.2489 34.0531 29.6856 36.2679 32.9697C38.4827 36.2155 41.003 39.0031 43.8288 41.3325L53.4518 35.089C51.3515 31.9195 49.5186 28.5018 47.953 24.836C46.3873 21.1319 45.6045 16.9505 45.6045 12.2918V0.492188H29.108ZM0.181873 0.492188V12.1772C0.181873 15.5376 0.831039 19.0316 2.12937 22.6593C3.38952 26.2489 5.127 29.6856 7.3418 32.9697C9.55661 36.2155 12.0578 39.0031 14.8454 41.3325L24.4684 35.089C22.4063 31.9195 20.5925 28.5018 19.0268 24.836C17.4612 21.1319 16.6784 16.9505 16.6784 12.2918V0.492188H0.181873Z" fill="#8F5CDB"/>
                      </svg>
                      <p className="text-gray-600 pb-8 pt-6">Duis aute irure dolor in reprehenderit in volupta velit esse cillum dolore eu fugiat nulla pariatur excepteur sint occaecat cupidatat non proident.”</p>
                      <footer>
                        <span className="block font-semibold">Sophie Moore</span>
                        <span className="block text-[#8F5CDB]">Hillsboro, OR</span>
                      </footer>
                    </div>
                    <div className="hidden md:flex w-1/3 h-full items-center justify-center">
                      <Image 
                        className="rounded-lg max-h-64 max-w-64"
                        src="/instagram_default.jpg"
                        width={340}
                        height={340}
                        alt="candid"
                      />
                    </div>
                  </CardContent>
                </Card>
              </div>
            </CarouselItem>
            <CarouselItem>
              <div className="p-1">
                <Card>
                  <CardContent className="flex w-full h-[400px] p-12">
                    <div className="flex flex-col justify-center w-2/3">
                      <svg width="54" height="42" viewBox="0 0 54 42" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M29.108 0.492188V12.1772C29.108 15.5376 29.7572 19.0316 31.0555 22.6593C32.3157 26.2489 34.0531 29.6856 36.2679 32.9697C38.4827 36.2155 41.003 39.0031 43.8288 41.3325L53.4518 35.089C51.3515 31.9195 49.5186 28.5018 47.953 24.836C46.3873 21.1319 45.6045 16.9505 45.6045 12.2918V0.492188H29.108ZM0.181873 0.492188V12.1772C0.181873 15.5376 0.831039 19.0316 2.12937 22.6593C3.38952 26.2489 5.127 29.6856 7.3418 32.9697C9.55661 36.2155 12.0578 39.0031 14.8454 41.3325L24.4684 35.089C22.4063 31.9195 20.5925 28.5018 19.0268 24.836C17.4612 21.1319 16.6784 16.9505 16.6784 12.2918V0.492188H0.181873Z" fill="#8F5CDB"/>
                      </svg>
                      <p className="text-gray-600 pb-8 pt-6">Duis aute irure dolor in reprehenderit in volupta velit esse cillum dolore eu fugiat nulla pariatur excepteur sint occaecat cupidatat non proident.”</p>
                      <footer>
                        <span className="block font-semibold">Sophie Moore</span>
                        <span className="block text-[#8F5CDB]">Hillsboro, OR</span>
                      </footer>
                    </div>
                    <div className="hidden md:flex w-1/3 h-full items-center justify-center">
                      <Image 
                        className="rounded-lg max-h-64 max-w-64"
                        src="/instagram_default.jpg"
                        width={340}
                        height={340}
                        alt="candid"
                      />
                    </div>
                  </CardContent>
                </Card>
              </div>
            </CarouselItem>
          </CarouselContent>
          <CarouselPrevious />
          <CarouselNext />
        </Carousel>
      </div>
      <div ref={contact} className="flex min-h-min h-screen items-center justify-center">
        <div className="flex flex-col md:flex-row w-1/2 min-w-min h-40 rounded-xl shadow p-4 text-nowrap">
          <div className="flex flex-col w-1/3 min-w-min p-4">
            <h2 className="font-semibold">Call us</h2>
            <p className="text-sm text-gray-600 pt-1">(971) 645-5401</p>
            <a className="text-sm font-semibold text-[#8F5CDB] pt-8" href="tel:9716455401">Give us a call</a>
          </div>
          <div className="flex flex-col w-1/3 min-w-min border-x p-4">
            <h2 className="font-semibold">Email us</h2>
            <p className="text-sm text-gray-600 pt-1">ashley@senioronesource.net</p>
            <a className="text-sm font-semibold text-[#8F5CDB] pt-8" href="mailto:ashley@senioronesource.net">Send us an email</a>
          </div>
          <div className="flex flex-col w-1/3 min-w-min p-4">
            <h2 className="font-semibold">Visit us</h2>
            <p className="text-sm text-gray-600 pt-1">420 10th St</p>
            <p className="text-sm text-gray-600">Lake Oswego, OR 97034</p>
            <a className="text-sm font-semibold text-[#8F5CDB] pt-3" href="https://maps.app.goo.gl/jeqCvGgQE2VGa2iEA" target="_blank">View our location</a>
          </div>
        </div>
      </div>
    </div>
  )
}