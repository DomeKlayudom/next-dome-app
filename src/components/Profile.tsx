import profile from "../../assets/images/profile.png";
import facebook from "../../assets/images/facebook.png";
import google from "../../assets/images/google.png";
import instagram from "../../assets/images/instagram.png";
import linkin from "../../assets/images/linkin.png";
import x from "../../assets/images/x.png";
import Image from "next/image";


export default function Profile() {
  return (
    <div className="max-w-sm mx-auto rounded-2xl border-2 border-white/50 p-6 flex flex-col items-center space-y-4">


      <h1 className="text-3xl self-start ml-6">
        <span className="text-orange-500">D</span>
        <span className="text-white">ome</span>
      </h1>

      <Image src={profile} alt="Profile" className="w-70 h-70 rounded-xl object-cover border-4" />

      <p className="text-white text-xl">STU ID: 6552410028</p>
      <p className="text-gray-500 text-base ">Fullstack Developer</p>
      <div className="flex space-x-6 text-2xl text-white mt-6">
        <Image src={facebook} alt="Facebook" width={30} height={30} />
        <Image src={google} alt="Google" width={30} height={30} />
        <Image src={instagram} alt="Instagram" width={30} height={30} />
        <Image src={linkin} alt="Linkin" width={30} height={30} />
        <Image src={x} alt="X" width={30} height={30} />
      </div>
      <div className="mt-6">
        <button className="bg-orange-500 hover:bg-orange-400 py-3 px-30 border-orange-700 hover:border-orange-500 rounded-xl text-xl">HIRE ME !</button>
      </div>


    </div>
  );
}