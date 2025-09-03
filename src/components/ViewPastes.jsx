import React from 'react'
import { useSearchParams } from 'react-router-dom';
import { useParams} from "react-router-dom";
import { useSelector } from "react-redux";       


const ViewPastes = () => {

    const {id} = useParams();
    const allPastes =useSelector((state)=>state.paste.pastes);
    const paste = allPastes.filter((p)=>p?._id ===id)[0];

  return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center px-4 ">
      <div className="w-full max-w-2xl bg-white shadow-lg rounded-2xl p-6">
        
        {/* Heading */}
        {/* <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">
          {pasteId ? "Update Your Paste" : "Create a New Paste"}
        </h2> */}

        {/* Title Input */}
        <input
          type="text"
          placeholder="Enter Title"
          value={paste.title}
          onChange={(e) => setTitle(e.target.value)}
          disabled
          className="w-full px-4 py-2 mb-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-400 focus:outline-none text-black"
        />

        {/* Content Textarea */}
        <textarea
          value={paste.content}
          onChange={(e) => setValue(e.target.value)}
          placeholder="Enter your content..."
          rows="8"
          disabled
          className="w-full px-4 py-2 mb-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-400 focus:outline-none resize-none text-black"
        />

        {/* Button */}
        {/* <button
          className="w-full bg-yellow-500 hover:bg-yellow-600 text-white font-semibold py-2 px-4 rounded-lg transition"
          onClick={createPaste}
        >
          {pasteId ? "Update Paste" : "Create Paste"}
        </button> */}
      </div>
    </div>

  )
}

export default ViewPastes
