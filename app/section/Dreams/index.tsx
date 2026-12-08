import Image from "next/image";
import { ArrowLeft, ArrowRight, ChevronRight } from "lucide-react";

export default function Dreams() {
    return (
        <section
            aria-labelledby="dreams-title"
            className="relative min-h-screen w-full overflow-hidden"
        >
            <Image
                src="/media/Honda-Homepage/Images/Homepage/Our-Company/desktop/homepage-p1-philosophy-desktop.avif"
                alt=""
                fill
                sizes="100vw"
                className="object-cover"
            />
            <div
                aria-hidden="true"
                className="absolute inset-0 "
            />
            <div className="relative z-10 flex flex-col items-center px-6 pt-16 text-center text-black md:pt-24">
                <h2
                    id="dreams-title"
                    className="text-xl font-bold tracking-tight sm:text-xl md:text-2xl"
                >
                    THE POWER OF DREAMS
                </h2>
                <p className="mt-5 max-w-2xl text-base leading-relaxed sm:text-lg">
                    See what makes a Honda, who makes a Honda, how we got here, and where
                    we&apos;re headed.
                </p>
                <span className="mt-7 inline-flex items-center gap-2 text-base font-semibold">
                    MORE
                    <ChevronRight  aria-hidden="true" size={20} strokeWidth={1.75} />
                </span>
            </div>
        </section>
    );
}