import React from "react";
import { IconArrowRight, IconPackage } from "@tabler/icons-react";
import Link from "next/link";
import Image from "next/image";

interface ProjectCardProps {
    title: string;
    description: string;
    href: string;
    banner?: string;
    tag?: string;
}

const ProjectCard: React.FC<ProjectCardProps> = ({
    title,
    description,
    href,
    banner,
    tag,
}) => {
    return (
        <Link href={href} className="block group h-full">
            <div className="h-full flex flex-col rounded-2xl overflow-hidden border border-neutral-600 bg-neutral-100 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-black/5">
                {/* Banner */}
                <div className="relative overflow-hidden">
                    {banner ? (
                        <Image
                            src={banner}
                            alt=""
                            width={600}
                            height={340}
                            sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                            className="w-full h-52 object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                    ) : (
                        <div className="h-52 bg-[#3a4f35] flex items-center justify-center transition-transform duration-500 group-hover:scale-105">
                            <IconPackage
                                size={56}
                                className="text-black/20 dark:text-white/20"
                            />
                        </div>
                    )}
                    {tag && (
                        <span className="absolute top-3 left-3 text-[11px] font-medium px-3 py-1 rounded-full bg-neutral-900/50 text-neutral-100 border border-neutral-700 backdrop-blur-sm">
                            {tag}
                        </span>
                    )}
                </div>

                {/* Content */}
                <div className="flex flex-col flex-1 p-6">
                    <h3 className="text-3xl font-semibold text-neutral-900 mb-2 group-hover:text-neutral-700 transition-colors">
                        {title}
                    </h3>
                    <p className="text-md text-neutral-600 leading-relaxed flex-1 mb-5">
                        {description}
                    </p>
                    <span className="inline-flex items-center gap-1.5 text-sm font-medium  text-neutral-900 group-hover:gap-2.5 transition-all duration-200">
                        View Project
                        <IconArrowRight
                            size={15}
                            className="transition-transform duration-200 group-hover:translate-x-0.5"
                        />
                    </span>
                </div>
            </div>
        </Link>
    );
};

const ProjectsSection: React.FC = () => {
    const projects = [
        {
            title: "StockFlow",
            description:
                "B2B order and inventory management for apparel distributors. Field agents enter orders on mobile, while warehouse teams check stock, pack, and dispatch.",
            href: "/projects/stockflow",
            banner: "/projects/stockflow/stockflow-banner.jpg",
            tag: "Business software",
        },
        {
            title: "Summit",
            description:
                "An offline-first student companion to track attendance, manage timetables, record duty leave, and keep track of syllabus coverage throughout the semester.",
            href: "/projects/summit",
            banner: "/projects/summit/summit_banner.jpg",
            tag: "Education app",
        },
        {
            title: "Omni Ledger",
            description:
                "Digital billing for shop owners. Retailers can manage products, create bills, track what’s been paid, and send bills to customers by SMS.",
            href: "/projects/omniledger",
            banner: "/projects/omniledger/logo.png",
            tag: "Business app",
        },
        {
            title: "BlastOff",
            description:
                "Casual infinite runner with vector graphics — dodge obstacles, collect stars, customize your rocket, and survive for high scores.",
            href: "/projects/blastoff",
            banner: "/projects/blastoff/blastoff-banner.png",
            tag: "Game",
        },
        {
            title: "Paisa Book",
            description:
                "Simple money management and expense tracking app — record income and expenses, organise spending by categories, set budgets, and see where your money goes.",
            href: "/projects/paisabook",
            banner: "/projects/paisabook/banner.png",
            tag: "App",
        },
        {
            title: "Polisum Kallanum",
            description:
                "Digital version of the traditional Kerala paper game — pick your secret role as King, Minister, Police, or Thief, and see if the police can catch the thief!",
            href: "/projects/polisum_kallanum",
            banner: "/projects/polisum_kallanum/banner.png",
            tag: "Game",
        },
        {
            title: "HP Game",
            description:
                "A little tabletop coin game — slide the coin, score points, and claim sections. Play a friend on the same device or take on the computer on Easy, Medium, or Hard.",
            href: "/projects/hp_game",
            banner: "/projects/hp_game/banner.png",
            tag: "Game",
        },
    ];

    return (
        <section id="projects" className="px-5 py-10 md:px-8 md:py-16">
            <div className="max-w-7xl mx-auto">
                <h2 className="mb-7 text-center text-4xl font-bold md:mb-10 lg:text-5xl">
                    Our work
                </h2>

                <div className="grid gap-6 md:grid-cols-2 md:gap-8 lg:grid-cols-3">
                    {projects.map((project) => (
                        <ProjectCard
                            key={project.href}
                            title={project.title}
                            description={project.description}
                            href={project.href}
                            banner={project.banner}
                            tag={project.tag}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default ProjectsSection;
