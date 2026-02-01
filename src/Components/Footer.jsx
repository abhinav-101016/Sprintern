import { Mail } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#0b1020] text-gray-400">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          
          <div className="space-y-4">
            <h3 className="text-white text-xl font-semibold">
              Sprintern
            </h3>
            <p className="text-sm leading-relaxed">
              Short-term, project-driven courses designed to build
              real engineering skills with proof.
            </p>
          </div>

          <div>
            <h4 className="text-white font-medium mb-4">Courses</h4>
            <ul className="space-y-2 text-sm">
              <li className="hover:text-white cursor-pointer">
                Computer Science
              </li>
              <li className="hover:text-white cursor-pointer">
                Mechanical Engineering
              </li>
              <li className="hover:text-white cursor-pointer">
                Civil Engineering
              </li>
              <li className="hover:text-white cursor-pointer">
                Electrical Engineering
              </li>
              <li className="hover:text-white cursor-pointer">
                Chemical Engineering
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-medium mb-4">Company</h4>
            <ul className="space-y-2 text-sm">
              <li className="hover:text-white cursor-pointer">About</li>
              <li className="hover:text-white cursor-pointer">Contact</li>
              <li className="hover:text-white cursor-pointer">Privacy Policy</li>
            </ul>
          </div>

          <div className="space-y-4">
            <h4 className="text-white font-medium">Stay Updated</h4>
            <p className="text-sm">
              Get updates on new courses and launches.
            </p>

            <div className="flex items-center bg-[#141a2f] rounded-lg overflow-hidden">
              <input
                type="email"
                placeholder="Enter your email"
                className="bg-transparent px-4 py-2 text-sm outline-none flex-1 text-gray-300"
              />
              <button className="px-4 py-2 bg-blue-600 hover:bg-blue-700 transition">
                <Mail size={18} className="text-white" />
              </button>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 mt-14 pt-6 flex flex-col md:flex-row justify-between items-center text-xs gap-4">
          <p>© 2026 Sprintern. All rights reserved.</p>

          <div className="flex gap-6">
            <span className="hover:text-white cursor-pointer">Twitter</span>
            <span className="hover:text-white cursor-pointer">LinkedIn</span>
            <span className="hover:text-white cursor-pointer">GitHub</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
