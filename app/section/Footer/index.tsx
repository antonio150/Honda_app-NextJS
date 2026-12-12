"use client";

import { ChevronRight } from "lucide-react";
import SocialNetwork from "./SocialNetwork";
import PrivacyLink from "./PrivacyLink";
import Cookie from "./Cookie";

export default function Footer()
{
    const donnee=[
        {
            titre:"OUR BRANDS",
            value:[
                {
                    sous_titre:"Honda Autos",
                    text:"",
                },
                {
                    sous_titre:"Acura Autos",
                    text:"",
                },
                {
                    sous_titre:"Honda Powersports",
                    text:"Motorcycles, ATVs, Scooters, SxS",
                },
                {
                    sous_titre:"Honda Power Equipement",
                    text:"Generators, Lawn Mowers, Pumps, Snow Blowers, Tillers, Trimmers",
                },
                {
                    sous_titre:"Honda Engines",
                    text:"Small Engines, Manuals, Parts & Resources",
                },
                {
                    sous_titre:"Honda Marines",
                    text:"Outboard Motors, Parts & Accessories",
                },
                {
                    sous_titre:"HondaJet",
                    text:"Honda Aircraft Company",
                },
                {
                    sous_titre:"Honda Motocompacto",
                    text:"Ultra-compact e-scooters",
                },
                {
                    sous_titre:"Honda Home Electrification",
                    text:"EV Charging, Solar, Home Energy Solutions",
                },

            ],
        },

        {
            titre:"ABOUT US",
            value:[
                {
                    sous_titre:"Honda x Team USA",
                    text:"",
                },
                {
                    sous_titre:"The Power of Dreams",
                    text:"",
                },
                {
                    sous_titre:"Mobility",
                    text:"",
                },
                {
                    sous_titre:"Environment",
                    text:"",
                },
                {
                    sous_titre:"Community",
                    text:"",
                },
                {
                    sous_titre:"Safety",
                    text:"",
                },
                {
                    sous_titre:"History",
                    text:"",
                },
                {
                    sous_titre:"Operations",
                    text:"",
                },
                {
                    sous_titre:"Careers",
                    text:"",
                },

            ],
        },

        {
            titre:"MORE TO EXPLORE",
            value:[
                {
                    sous_titre:"Research & Development",
                    text:"",
                },
                {
                    sous_titre:"Honda in America",
                    text:"",
                },
                {
                    sous_titre:"Corporate Social Responsibility",
                    text:"",
                },
                {
                    sous_titre:"Honda WorldWild",
                    text:"",
                },
                {
                    sous_titre:"Investor Relations",
                    text:"",
                },
                {
                    sous_titre:"Media Newsroom",
                    text:"",
                },
                
            ],
        },
        {
            titre:"RACING",
            value:[
                {
                    sous_titre:"Auto Racing",
                    text:"",
                },
                {
                    sous_titre:"Motorcycle Racing",
                    text:"",
                },
               
            ],
        },

        {
            titre:"RECALLS",
            value:[
                {
                    sous_titre:"Honda Recalls",
                    text:"",
                },
                {
                    sous_titre:"Acura Recalls",
                    text:"",
                },
               {
                    sous_titre:"Powersports Recalls",
                    text:"",
                },
                {
                    sous_titre:"Power Equipement Recalls",
                    text:"",
                },
                {
                    sous_titre:"Marine Recalls",
                    text:"",
                },
                {
                    sous_titre:"Engines Recalls",
                    text:"",
                },
            ],
        },

        {
            titre:"SERVICES",
            value:[
                {
                    sous_titre:"Honda Financial Services",
                    text:"",
                },
                {
                    sous_titre:"Acura Financial Services",
                    text:"",
                },
               {
                    sous_titre:"Fleet and Business Solutions",
                    text:"",
                },
                {
                    sous_titre:"MyGarage",
                    text:"",
                },
                {
                    sous_titre:"Shop Parts and Accessories",
                    text:"",
                },
                {
                    sous_titre:"Honda Rental (Beta)",
                    text:"",
                },
            ],
        },
    ]

    const renderSection = (section: (typeof donnee)[number]) => (
        <section key={section.titre} className="flex flex-col">
            <span className="mb-4 text-xl font-bold text-neutral-400">
                {section.titre}
            </span>

            <div className="flex flex-col gap-3">
                {section.value.map((item) => (
                    <div key={item.sous_titre} className="flex flex-col">
                        <div className="inline-flex items-center gap-1 ">
                            <h3 className="text-sm font-semibold leading-5 ">
                                {item.sous_titre} 
                            </h3>
                            <ChevronRight  aria-hidden="true" size={15} strokeWidth={1.75} />
                        </div>
                        
                        {item.text && (
                            <p className="mt-1 text-xs leading-5 text-neutral-600">
                                {item.text}
                            </p>
                        )}
                    </div>
                ))}
            </div>
        </section>
    );

    return (
        <footer className=" bg-neutral-100 px-6 py-10 text-neutral-950">
            <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 md:hidden">
                {donnee.map(renderSection)}
            </div>

            <div className="mx-auto hidden max-w-7xl grid-cols-2 gap-8 md:grid lg:hidden">
                <div className="flex flex-col gap-8">
                    {[donnee[0], donnee[3], donnee[4], donnee[5]].map(renderSection)}
                </div>
                <div className="flex flex-col gap-8">
                    {[donnee[1], donnee[2]].map(renderSection)}
                </div>
            </div>

            <div className="mx-auto hidden max-w-7xl grid-cols-3 gap-8 lg:grid">
                <div className="flex flex-col gap-8">
                    {renderSection(donnee[0])}
                </div>
                <div className="flex flex-col gap-8">
                    {[donnee[1], donnee[2]].map(renderSection)}
                </div>
                <div className="flex flex-col gap-8">
                    {[donnee[3], donnee[4], donnee[5]].map(renderSection)}
                </div>
            </div>

            <SocialNetwork/>
            <PrivacyLink/>
            <Cookie/>
        </footer>
    )
}