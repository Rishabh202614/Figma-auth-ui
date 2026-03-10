export default function InputField({ type, placeholder }) {
  return (
    <input
      type={type}
      placeholder={placeholder}
      className="w-full p-3 mt-3 rounded-md bg-white text-black outline-none"
    />
  );
}