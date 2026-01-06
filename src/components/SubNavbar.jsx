const SubNavbar = () => {
  return (
    <div className="bg-gray-900 text-gray-200 shadow-2xl border border-gray-700 rounded-xl mt-4">
      
      <div className="max-w-6xl w-[90vw] h-[22vw] px-10 py-8 grid grid-cols-4 gap-10">
        
        {/* RESEARCH */}
        <div className="flex flex-col gap-3">
          <h4 className="text-white font-semibold">Research</h4>
          <div className="h-px bg-gray-700" />

          <ul className="space-y-2 text-sm">
            <li className="hover:text-white cursor-pointer">Literature Review</li>
            <li className="hover:text-white cursor-pointer">Case Studies</li>
            <li className="hover:text-white cursor-pointer">Technical Papers</li>
            <li className="hover:text-white cursor-pointer">Experimental Notes</li>
            <li className="hover:text-white cursor-pointer">AI & ML Research</li>
          </ul>
        </div>

        {/* POETRY */}
        <div className="flex flex-col gap-3">
          <h4 className="text-white font-semibold">Poetry</h4>
          <div className="h-px bg-gray-700" />

          <ul className="space-y-2 text-sm">
            <li className="hover:text-white cursor-pointer">Free Verse</li>
            <li className="hover:text-white cursor-pointer">Haiku</li>
            <li className="hover:text-white cursor-pointer">Sonnet</li>
            <li className="hover:text-white cursor-pointer">Spoken Word</li>
            <li className="hover:text-white cursor-pointer">Experimental Poetry</li>
          </ul>
        </div>

        {/* PROSE */}
        <div className="flex flex-col gap-3">
          <h4 className="text-white font-semibold">Prose</h4>
          <div className="h-px bg-gray-700" />

          <ul className="space-y-2 text-sm">
            <li className="hover:text-white cursor-pointer">Short Stories</li>
            <li className="hover:text-white cursor-pointer">Personal Essays</li>
            <li className="hover:text-white cursor-pointer">Flash Fiction</li>
            <li className="hover:text-white cursor-pointer">Narrative Non-fiction</li>
          </ul>
        </div>

        {/* WRITING LAB */}
        <div className="flex flex-col gap-3">
          <h4 className="text-white font-semibold">Writing Lab</h4>
          <div className="h-px bg-gray-700" />

          <ul className="space-y-2 text-sm">
            <li className="hover:text-white cursor-pointer">Drafts & Ideas</li>
            <li className="hover:text-white cursor-pointer">Editing Notes</li>
            <li className="hover:text-white cursor-pointer">Writing Prompts</li>
            <li className="hover:text-white cursor-pointer">Published Works</li>
          </ul>
        </div>

      </div>
    </div>
  );
};

export default SubNavbar;
