import Image from "next/image";
import fontend from "../../assets/images/fontend.png";
import uxui from "../../assets/images/uxui.png";
import graphicdesign from "../../assets/images/graphicdesign.png";

export default function spec() {
    return (
        <div>
            <h1 className="text-5xl self-start ml-6">
                <span className="text-white mr-2">My</span>
                <span className="text-orange-500">Specializations</span>
            </h1>

            <div className="ml-10 mt-10 border border-orange-500 rounded-2xl p-6 relative">
                <div className="absolute top-4 right-4 w-10 h-10">
                    <Image src={fontend} alt="icon" layout="fill" objectFit="contain" />
                </div>
                <h2 className="text-2xl self-start ml-6">Front end-developer</h2>
                <h2 className="text-2xl self-start ml-6 mt-3 text-gray-500 ">Front-end is where I weave code and creativity to shape
                    captivating and user-centric digital experiences.</h2>
            </div>
            <div className="ml-10 mt-10 border border-orange-500 rounded-2xl p-6 relative">
                <div className="absolute top-4 right-4 w-10 h-10">
                    <Image src={uxui} alt="icon" layout="fill" objectFit="contain" />
                </div>
                <h2 className="text-2xl self-start ml-6">UI/UX Designer</h2>
                <h2 className="text-2xl self-start ml-6 mt-3 text-gray-500 ">UI/UX design is my palette for blending art and user psychology
                    into seamless and delightful interactions.</h2>
            </div>
            <div className="ml-10 mt-10 border border-orange-500 rounded-2xl p-6 relative">
                <div className="absolute top-4 right-4 w-10 h-10">
                    <Image src={graphicdesign} alt="icon" layout="fill" objectFit="contain" />
                </div>
                <h2 className="text-2xl self-start ml-6">Graphic designer</h2>
                <h2 className="text-2xl self-start ml-6 mt-3 text-gray-500 ">As a graphic designer, I transform ideas into visually striking and
                    impactful designs.</h2>
            </div>
        </div>
    );
}