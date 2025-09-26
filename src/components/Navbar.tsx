"use client";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { FaHome, FaInfoCircle, FaLaptopCode, FaEnvelope } from "react-icons/fa";
import homeIcon from "../../assets/images/navbar/homeIcon.png";
import homeIconActive from "../../assets/images/navbar/homeIconActive.png";
import aboutIcon from "../../assets/images/navbar/aboutIcon.png";
import aboutIconActive from "../../assets/images/navbar/aboutIconActive.png";
import projectsIcon from "../../assets/images/navbar/projectsIcon.png";
import projectsIconActive from "../../assets/images/navbar/projectsIconActive.png";
import contactIcon from "../../assets/images/navbar/contactIcon.png";
import contactIconActive from "../../assets/images/navbar/contactIconActive.png";
import eduIcon from "../../assets/images/navbar/eduIcon.png";
import eduIconActive from "../../assets/images/navbar/eduIconActive.png";
import specIcon from "../../assets/images/navbar/specIcon.png";
import specIconActive from "../../assets/images/navbar/specIconActive.png";
import skillIcon from "../../assets/images/navbar/skillIcon.png";
import skillIconActive from "../../assets/images/navbar/skillIconActive.png";
import Image from "next/image";


export default function Navbar() {
    const pathname = usePathname();

    const navItems = [
        { href: "/", icon: homeIcon, iconActive: homeIconActive },
        { href: "/aboutme", icon: aboutIcon, iconActive: aboutIconActive },
        { href: "/eduexp", icon: eduIcon, iconActive: eduIconActive },
        { href: "/spec", icon: specIcon, iconActive: specIconActive },
        { href: "/projects", icon: projectsIcon, iconActive: projectsIconActive },
        { href: "/skills", icon: skillIcon, iconActive: skillIconActive },
        { href: "/contactme", icon: contactIcon, iconActive: contactIconActive },
    ];

    return (
<div className=" rounded-full border-2 border-white/20 p-4 flex flex-col items-center space-y-6 mt-6">
      {navItems.map((item) => (
        <Link key={item.href} href={item.href}>
          <Image
            src={pathname === item.href ? item.iconActive : item.icon}
            alt="icon"
            width={30}
            height={30}
          />
        </Link>
      ))}
    </div>
    );
}
