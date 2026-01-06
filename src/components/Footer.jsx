import { FaGithub, FaLinkedin, FaTwitter, FaInstagram } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 mt-20">
      <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-2 md:grid-cols-4 gap-8">
        
        {/* Column 1 */}
        <div>
          <h4 className="text-white font-semibold mb-3">About</h4>
          <ul className="space-y-2 text-sm">
            <li className="hover:text-white cursor-pointer">About Me</li>
            <li className="hover:text-white cursor-pointer">My Journey</li>
            <li className="hover:text-white cursor-pointer">Philosophy</li>
          </ul>
        </div>

        {/* Column 2 */}
        <div>
          <h4 className="text-white font-semibold mb-3">Research</h4>
          <ul className="space-y-2 text-sm">
            <li className="hover:text-white cursor-pointer">AI & ML</li>
            <li className="hover:text-white cursor-pointer">Case Studies</li>
            <li className="hover:text-white cursor-pointer">Technical Notes</li>
          </ul>
        </div>

        {/* Column 3 */}
        <div>
          <h4 className="text-white font-semibold mb-3">Writing</h4>
          <ul className="space-y-2 text-sm">
            <li className="hover:text-white cursor-pointer">Poetry</li>
            <li className="hover:text-white cursor-pointer">Prose</li>
            <li className="hover:text-white cursor-pointer">Essays</li>
          </ul>
        </div>

        {/* Column 4 */}
        <div>
          <h4 className="text-white font-semibold mb-3">Resources</h4>
          <ul className="space-y-2 text-sm">
            <li className="hover:text-white cursor-pointer">Reading List</li>
            <li className="hover:text-white cursor-pointer">Tools</li>
            <li className="hover:text-white cursor-pointer">Archives</li>
          </ul>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-6 py-6 flex flex-col md:flex-row items-center justify-between gap-4">
          
          <p className="text-sm text-gray-400">
            © {new Date().getFullYear()} MyBlog. All rights reserved.
          </p>

          {/* Social Icons */}
          <div className="flex gap-5 text-xl">
            <a href="#" className="hover:text-white">
              <FaGithub />
            </a>
            <a href="#" className="hover:text-white">
              <FaLinkedin />
            </a>
            <a href="#" className="hover:text-white">
              <FaTwitter />
            </a>
            <a href="#" className="hover:text-white">
              <FaInstagram />
            </a>
          </div>

        </div>
      </div>
    </footer>
  );
};

export default Footer;
