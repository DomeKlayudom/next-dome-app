"use client";
import corouselImg from "../../assets/images/carousel.png";
import corouselImg2 from "../../assets/images/carousel.png";
import corouselImg3 from "../../assets/images/carousel.png";
import play from "../../assets/images/play.png";
import Image from "next/image";
import { useState } from "react";


export default function Projects() {
    const images = [corouselImg, corouselImg2, corouselImg3];
    const [current, setCurrent] = useState(0);

    const prevSlide = () => {
        setCurrent(current === 0 ? images.length - 1 : current - 1);
    };


    const nextSlide = () => {
        setCurrent(current === images.length - 1 ? 0 : current + 1);
    };


    return (
        <div>
            <h1 className="text-5xl self-start ml-6">
                <span className="text-white mr-2">Featured</span>
                <span className="text-orange-500">Projects</span>
            </h1>

            <h2 className="text-2xl self-start ml-6 mt-5">Manage Task App - fullstack web development</h2>
            <h2 className="text-2xl self-start ml-6 mt-3 text-gray-500 ">
                Here&apos;s my latest project built with Next.js and Laravel, using TailwindCSS on the front-end. Watch the video to see the responsive landing page in action!
            </h2>

            <div className="relative w-full max-w-lg mx-auto mt-10">
                <div className="overflow-hidden rounded-2xl">
                    <Image
                        src={images[current]}
                        alt={`Slide ${current}`}
                        width={400}
                        height={300}
                        className="w-full h-[400px]"
                    />
                    <div className="absolute inset-0 flex justify-center items-center pointer-events-none">
                        <Image
                            src={play}
                            alt="Overlay"
                            width={200}
                            height={200}
                        />
                    </div>
                </div>
                <button
                    onClick={prevSlide}
                    className="absolute top-1/2 left-2 transform -translate-y-1/2 bg-gray-800 text-white p-2 rounded-full"
                >
                    {"<"}
                </button>
                <button
                    onClick={nextSlide}
                    className="absolute top-1/2 right-2 transform -translate-y-1/2 bg-gray-800 text-white p-2 rounded-full"
                >
                    {">"}
                </button>

                <div className="flex justify-center mt-2">
                    {images.map((_, index) => (
                        <div
                            key={index}
                            className={`w-3 h-3 mx-1 rounded-full ${index === current ? "bg-orange-500" : "bg-gray-300"
                                }`}
                        />
                    ))}
                </div>
            </div>

        </div>
    );
}