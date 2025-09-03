import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { useSearchParams } from 'react-router-dom';
import { addToPastes, updateToPastes } from '../pasteSlice';

const Home = () => {
  const [title, setTitle] = useState("");
  const [value, setValue] = useState("");
  const [searchParams, setSearchParams] = useSearchParams();
  const pasteId = searchParams.get("pasteId");
  const dispatch = useDispatch();
  const allPastes = useSelector((state)=> state.paste.pastes);

  
  useEffect(()=>{
        if(pasteId){
            const paste = allPastes.find((p)=>p._id === pasteId);
            setTitle(paste.title);
            setValue(paste.content);
        }
  },[pasteId])

  function createPaste(){
    const paste = 
    {
        title: title,
        content: value,
        _id: pasteId || Date.now().toString(36),
        createdAt: new Date().toISOString(),
    }


    if(pasteId){
        //update
        dispatch(updateToPastes(paste));

    }else{
        dispatch(addToPastes(paste));
    }
    setTitle('');
    setValue('');
    setSearchParams('');
  }

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center px-2">
      <div className="w-full max-w-6xl bg-white shadow-lg rounded-2xl p-3">
        
        {/* Heading */}
        <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">
          {pasteId ? "Update Your Paste" : "Create a New Paste"}
        </h2>

        {/* Title Input */}
        <input
          type="text"
          placeholder="Enter Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="w-full px-4 py-2 mb-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-400 focus:outline-none text-black"
        />

        {/* Content Textarea */}
        <textarea
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder="Enter your content..."
          rows="8"
          className="w-full px-4 py-2 mb-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-400 focus:outline-none resize-none text-black"
        />

        {/* Button */}
        <button
          className="w-full bg-yellow-500 hover:bg-yellow-600 text-white font-semibold py-2 px-4 rounded-lg transition"
          onClick={createPaste}
        >
          {pasteId ? "Update Paste" : "Create Paste"}
        </button>
      </div>
    </div>
  );
};

export default Home;
