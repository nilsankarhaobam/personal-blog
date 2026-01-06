import { Link } from "react-router-dom";
import { useState } from "react";
import { FiChevronDown, FiChevronUp } from "react-icons/fi";

const NavMobileView = ({ isOpen, onClose }) => {
  const [openSection, setOpenSection] = useState(null);

  const toggleSection = (section) => {
    setOpenSection(openSection === section ? null : section);
  };

  return (
    <>
      {/* Overlay */}
      <div
        className={`fixed inset-0 bg-black/50 z-40 transition-opacity duration-300
        ${isOpen ? "opacity-100 visible" : "opacity-0 invisible"}`}
        onClick={onClose}
      />

      {/* Side Drawer */}
      <div
        className={`fixed top-0 right-0 h-full w-72 bg-gray-900 z-50
        transform transition-transform duration-300
        ${isOpen ? "translate-x-0" : "translate-x-full"}`}
      >
        <div className="p-6 overflow-y-auto h-full">
          
          {/* Simple links */}
          <div className="mb-6">
            <Link
              to="/"
              onClick={onClose}
              className="block text-gray-300 hover:text-white mb-4"
            >
              Home
            </Link>

            <Link
              to="/"
              onClick={onClose}
              className="block text-gray-300 hover:text-white"
            >
              Contact Us
            </Link>
          </div>

          {/* Divider */}
          <div className="h-px bg-gray-700 mb-6" />

          {/* RESEARCH */}
          <div className="mb-4">
            <button
              onClick={() => toggleSection("research")}
              className="w-full flex justify-between items-center text-white font-semibold"
            >
              Research
              {openSection === "research" ? <FiChevronUp /> : <FiChevronDown />}
            </button>

            {openSection === "research" && (
              <ul className="mt-3 ml-3 space-y-2 text-sm text-gray-300">
                <li>Literature Review</li>
                <li>Case Studies</li>
                <li>Technical Papers</li>
                <li>Experimental Notes</li>
                <li>AI & ML Research</li>
              </ul>
            )}
          </div>

          {/* POETRY */}
          <div className="mb-4">
            <button
              onClick={() => toggleSection("poetry")}
              className="w-full flex justify-between items-center text-white font-semibold"
            >
              Poetry
              {openSection === "poetry" ? <FiChevronUp /> : <FiChevronDown />}
            </button>

            {openSection === "poetry" && (
              <ul className="mt-3 ml-3 space-y-2 text-sm text-gray-300">
                <li>Free Verse</li>
                <li>Haiku</li>
                <li>Sonnet</li>
                <li>Spoken Word</li>
                <li>Experimental Poetry</li>
              </ul>
            )}
          </div>

          {/* PROSE */}
          <div className="mb-4">
            <button
              onClick={() => toggleSection("prose")}
              className="w-full flex justify-between items-center text-white font-semibold"
            >
              Prose
              {openSection === "prose" ? <FiChevronUp /> : <FiChevronDown />}
            </button>

            {openSection === "prose" && (
              <ul className="mt-3 ml-3 space-y-2 text-sm text-gray-300">
                <li>Short Stories</li>
                <li>Personal Essays</li>
                <li>Flash Fiction</li>
                <li>Narrative Non-fiction</li>
              </ul>
            )}
          </div>

          {/* WRITING LAB */}
          <div className="mb-4">
            <button
              onClick={() => toggleSection("lab")}
              className="w-full flex justify-between items-center text-white font-semibold"
            >
              Writing Lab
              {openSection === "lab" ? <FiChevronUp /> : <FiChevronDown />}
            </button>

            {openSection === "lab" && (
              <ul className="mt-3 ml-3 space-y-2 text-sm text-gray-300">
                <li>Drafts & Ideas</li>
                <li>Editing Notes</li>
                <li>Writing Prompts</li>
                <li>Published Works</li>
              </ul>
            )}
          </div>

        </div>
      </div>
    </>
  );
};

export default NavMobileView;
