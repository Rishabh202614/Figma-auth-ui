import Image from "next/image";
import user from "../assets/user.png";

export default function AuthLayout({ children }) {
  return (
    <div className="min-h-screen flex items-center justify-center bg-black">
      <div className="flex bg-gradient-to-r from-black via-red-900 to-purple-900 p-10 rounded-xl w-[900px]">

        <div className="w-1/2 text-white">
          {children}
        </div>

        <div className="w-1/2 flex justify-center items-center">
          <Image src={user} alt="user" width={350} />
        </div>

      </div>
    </div>
  );
}