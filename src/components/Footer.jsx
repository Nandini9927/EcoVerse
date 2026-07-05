import { Leaf } from "lucide-react";

function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="max-w-7xl mx-auto px-8">

        <div className="flex items-center gap-2 mb-4">
          <Leaf className="text-green-500" size={30} />
          <h2 className="text-3xl font-bold">EcoVerse</h2>
        </div>

        <p className="text-gray-400 max-w-2xl leading-7">
          EcoVerse empowers people to build sustainable habits,
          reduce their carbon footprint, complete eco-friendly
          challenges, earn rewards and create a greener future.
        </p>

        <hr className="my-8 border-gray-700" />

        <div className="flex flex-col md:flex-row justify-between items-center gap-5">
          <p className="text-gray-500">
            © 2026 EcoVerse. All Rights Reserved.
          </p>

          <div className="flex gap-6 text-gray-400">
            <span className="hover:text-green-500 cursor-pointer">Privacy</span>
            <span className="hover:text-green-500 cursor-pointer">Terms</span>
            <span className="hover:text-green-500 cursor-pointer">Contact</span>
          </div>
        </div>

      </div>
    </footer>
  );
}

export default Footer;