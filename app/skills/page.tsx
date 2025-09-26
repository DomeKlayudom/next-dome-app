import Image from "next/image";
import react from "../../assets/images/skill/react.png";
import figma from "../../assets/images/skill/figma.png";
import htmlcss from "../../assets/images/skill/html.png";
import nextjs from "../../assets/images/skill/next.png";
import javascript from "../../assets/images/skill/java.png";
import github from "../../assets/images/skill/github.png";

const skills = [
    { name: "React", image: react, level: "60%" },
    { name: "Figma", image: figma, level: "85%" },
    { name: "HTML/CSS", image: htmlcss, level: "80%" },
    { name: "Next.js", image: nextjs, level: "80%" },
    { name: "JavaScript", image: javascript, level: "60%" },
    { name: "GitHub", image: github, level: "90%" },
];

export default function Skills() {
    return (
        <div className="p-6">
            <h1 className="text-5xl mb-10">
                <span className="text-white mr-2">My</span>
                <span className="text-orange-500">Skills</span>
            </h1>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                {skills.map((skill, index) => (
                    <div key={index} className="flex flex-col items-center">
                        <div className="w-40 h-50 rounded-full bg-gray-800 flex flex-col items-center justify-center border border-gray-600">
                            <Image src={skill.image} alt={skill.name} width={80} height={80} />
                            <p className="text-orange-500 text-m mt-2">{skill.level}</p>
                        </div>

                        <div className="mt-3 text-center">
                            <p className="text-gray-300 text-sm">{skill.name}</p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
