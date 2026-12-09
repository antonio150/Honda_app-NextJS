"use client";

import { ChevronRight } from "lucide-react";
import Image from "next/image";

export default function WhatWeAreUpTo()
{
    const data = [
        {
            titre: "A Heritage of Innovation",
            text: "Discover the legacy of innovation that has driven our growth and shaped the Honda presence in America.",
            srcImage: "/media/Honda-Homepage/Images/Homepage/What-We-Are-Up-To/Heritage-Center/Honda_Homepage_Card-01_A-Heritage-Of-Innovation_Mobile_1400x696px.webp"
        },
        {
            titre: "Reducing Our Environmental Impact",
            text: "Honda is committed to continually reducing the environmental impact of our products and corporate activities.",
            srcImage: "/media/Honda-Homepage/Images/Homepage/What-We-Are-Up-To/mobile/Honda_Homepage_Environment-Tile_04-Card2_Mobile_1400px.jpg"
        },
        {
            titre: "Join the Honda Team",
            text: "Join us on our mission to create a better tomorrow. Discover exciting career opportunities from automotive to robotics and everything in between.",
            srcImage: "/media/Honda-Homepage/Images/Homepage/What-We-Are-Up-To/desktop/Honda_Homepage_Careers-Tile_Desktop_1600px.avif"
        },
    ]
    return (
        <section className="w-full bg-white px-5 py-12 sm:px-8 lg:px-12">
            <h1  className=" text-xl text-black pb-5 text-center font-bold">
                WHAT WE'RE UP TO
            </h1>
            <div className="mx-auto grid max-w-7xl grid-cols-1   sm:grid-cols-2 md:grid-cols-3">
                {data.map((item) => (
                    <article key={item.titre} className="flex min-w-0 flex-col">
                        <div className="relative aspect-[16/9] w-full overflow-hidden">
                            <Image
                                src={item.srcImage}
                                alt={item.titre}
                                fill
                                sizes="(max-width: 767px) 100vw, 33vw"
                                className="object-cover"
                            />
                        </div>
                        <div className="relative flex flex-1 flex-col items-center bg-[#f3f3f3] px-7 pb-8 pt-9 text-center after:absolute after:-top-3 after:left-1/2 after:size-6 after:-translate-x-1/2 after:rotate-45 after:border-l-2 after:border-t-2 after:border-[#f3f3f3] after:bg-[#f3f3f3]">
                            <h2 className="mb-3 text-xl font-bold text-neutral-900">
                                {item.titre}
                            </h2>
                            <p className="mb-2 max-w-md text-[11px] leading-relaxed font-bold text-black">
                                {item.text}
                            </p>
                            <span className="mt-auto text-sm font-bold tracking-wide text-blue-500 inline-flex items-center gap-1">
                                LEARN MORE
                                <ChevronRight  aria-hidden="true" size={20} strokeWidth={1.75} />
                            </span>
                        </div>
                    </article>
                ))}
            </div>
        </section>
    );
}