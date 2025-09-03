import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { removeFromPastes } from "../pasteSlice";
import toast from "react-hot-toast";
import { NavLink } from "react-router-dom";
import { FiEdit, FiTrash2, FiEye, FiCopy, FiShare2 } from "react-icons/fi";


const Paste = () => {
  const pastes = useSelector((state) => state.paste.pastes);
  const [searchTerm, setSearchTerm] = useState("");
  const dispatch = useDispatch();

  const filteredData = pastes.filter((paste) =>
    paste.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  function handleDelete(pasteId) {
    dispatch(removeFromPastes(pasteId));
  }

  return (
    <div className="min-h-screen bg-gray-900 text-white p-3 flex justify-center">
      <div className="w-full max-w-5xl">
        {/* Search Box */}
        <input
          type="text"
          value={searchTerm}
          placeholder="Search Paste..."
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full max-w-md px-4 py-2 mb-6 rounded-lg bg-gray-800 border border-gray-600 focus:outline-none focus:ring-2 focus:ring-yellow-500"
        />

        {/* Paste List */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredData.length > 0 ? (
            filteredData.map((paste) => (
              <div
                key={paste?._id}
                className="bg-gray-800 border border-gray-700 rounded-xl shadow-md p-4 hover:shadow-lg transition"
              >
                {/* Title */}
                <h3 className="text-lg font-semibold text-yellow-400 mb-2">
                  {paste.title}
                </h3>

                {/* Content */}
                <p className="text-gray-300 text-sm mb-4">{paste.content}</p>

                {/* Buttons */}
                <div className="flex flex-wrap gap-2 place-content-evenly">
                  <NavLink
                    to={`/?pasteId=${paste?._id}`}
                    className="px-3 py-1 bg-yellow-600 rounded-lg hover:bg-yellow-700 transition text-white no-underline"
                  >
                    <FiEdit/>
                  </NavLink>

                  <button
                    onClick={() => handleDelete(paste?._id)}
                    className="px-3 py-1 bg-yellow-600 rounded-lg hover:bg-yellow-700 transition text-white"
                  >
                    <FiTrash2/>
                  </button>

                  <NavLink
                    to={`/pastes/${paste?._id}`}
                    className="px-3 py-1 bg-yellow-600 rounded-lg hover:bg-yellow-700 transition text-white no-underline"
                  >
                    <FiEye/>
                  </NavLink>

                  <button
                    onClick={() => {
                      navigator.clipboard.writeText(paste.content);
                      toast.success("Copied to clipboard!");
                    }}
                    className="px-3 py-1 bg-yellow-600 rounded-lg hover:bg-yellow-700 transition text-white"
                  >
                    <FiCopy/>
                  </button>

                  <button
                    className="px-3 py-1 bg-yellow-600 rounded-lg hover:bg-yellow-700 transition text-white"
                    onClick={() => {
                      const shareLink = `${window.location.origin}/pastes/${paste._id}`;
                      navigator.clipboard.writeText(shareLink);
                      toast.success("Link copied to clipboard!");
                    }}
                  >
                    <FiShare2/>
                  </button>
                </div>

                {/* Date */}
                <p className="text-xs text-gray-500 mt-3">
                  {new Date(paste.createdAt).toLocaleString()}
                </p>
              </div>
            ))
          ) : (
            <p className="text-gray-400">No pastes found.</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default Paste;
