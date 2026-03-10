import AuthLayout from "../../components/AuthLayout";
import InputField from "../../components/InputField";
import GoogleButton from "../../components/GoogleButton";
import Footer from "../../components/Footer";
import Link from "next/link";

export default function Signup() {
  return (
    <AuthLayout>

      <h1 className="text-2xl font-bold mb-2">Get Started Now</h1>
      <p className="text-sm text-gray-300">
        Enter your credentials to access your account
      </p>

      <GoogleButton />

      <InputField type="text" placeholder="Full Name" />
      <InputField type="email" placeholder="Email Address" />
      <InputField type="password" placeholder="Password" />

      <button className="w-full bg-gradient-to-r from-orange-500 to-purple-500 p-3 rounded-md mt-4">
        Sign Up
      </button>

      <p className="text-sm mt-4">
        Have an account?{" "}
        <Link href="/login" className="text-pink-400">
          Sign in
        </Link>
      </p>

      <Footer />

    </AuthLayout>
  );
}