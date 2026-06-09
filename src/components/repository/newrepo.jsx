import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

export default function CreateNewRepo() {
    const navigate = useNavigate();
    
const [repoName, setRepoName] = useState("");
const [description, setDescription] = useState("");
const [visibility, setVisibility] = useState(true);
const [loading, setLoading] = useState(false);

const handleCreateRepo = async (e)=>{
    e.preventDefault();
    const owner = localStorage.getItem("userId");
    try{
        setLoading(true);
        const res= await axios.post("http://localhost:3000/repo/create",{
            owner,
             name:repoName,
              description, 
              visibility,
              content: ["README.md",
  "package.json",
  "src/App.jsx"],
               issues: [],
        })

        alert("Repository Created Successfully")
        console.log(res.data); 
        navigate(`/repo/${res.data.repositoryId}`);

    }catch(err){
        console.error("error",err);
        alert( err?.response?.data?.error || "Failed to create repository" );
    }
    finally{
    setLoading(false);
}

}

    return (
  <div className="min-h-screen bg-[#0d1117] text-white p-6">
    <div className="max-w-3xl mx-auto">

      <h1 className="text-3xl font-bold mb-2">
        Create a new repository
      </h1>

      <p className="text-slate-400 mb-8">
        A repository contains all your project's files, version history and collaborators.
      </p>

      <div className="bg-[#111827] border border-slate-800 rounded-xl p-6">

        {/* Repository Name */}
        <div className="mb-5">
          <label className="block mb-2 font-medium">
            Repository Name *
          </label>

          <input
          name="repoName"
          value={repoName}
          onChange={(e)=>setRepoName(e.target.value)}
            type="text"
            placeholder="my-awesome-project"
            className="
              w-full
              bg-[#0b1220]
              border
              border-slate-700
              rounded-lg
              px-4
              py-3
              focus:outline-none
              focus:border-blue-500
            "
          />
        </div>

        {/* Description */}
        <div className="mb-5">
          <label className="block mb-2 font-medium">
            Description
          </label>

          <textarea
          name="description"
          value={description}
          onChange={(e)=>setDescription(e.target.value)}
            rows={4}
            placeholder="Tell everyone what this repository is about..."
            className="
              w-full
              bg-[#0b1220]
              border
              border-slate-700
              rounded-lg
              px-4
              py-3
              resize-none
              focus:outline-none
              focus:border-blue-500
            "
          />
        </div>

        {/* Visibility */}
        <div className="mb-6">
          <label className="block mb-3 font-medium">
            Visibility
          </label>

          <div className="space-y-3">

            <label className="flex items-center gap-3 cursor-pointer">
              <input
                type="radio"
                name="visibility"
                value="public"
               checked={visibility}
               onChange={() => setVisibility(true)}
              />

              <div>
                <p className="font-medium">Public</p>
                <p className="text-sm text-slate-400">
                  Anyone can see this repository.
                </p>
              </div>
            </label>

            <label className="flex items-center gap-3 cursor-pointer">
              <input
                type="radio"
                name="visibility"
                value="private"
                checked={!visibility}
                 onChange={() => setVisibility(false)}
              />

              <div>
                <p className="font-medium">Private</p>
                <p className="text-sm text-slate-400">
                  Only you can access this repository.
                </p>
              </div>
            </label>

          </div>
        </div>

        {/* Buttons */}
        <div className="flex gap-3">
          <button
          disabled={loading}
          onClick={handleCreateRepo}
            className="
              bg-blue-600
              hover:bg-blue-700
              px-5
              py-2.5
              rounded-lg
              font-medium
            "
          >
            {loading ? "Creating..." : "Create Repository"} 
          </button>

          <button
          onClick={() => navigate("/")}
            className="
              border
              border-slate-700
              px-5
              py-2.5
              rounded-lg
              hover:bg-slate-800
            "
          >
            Cancel
          </button>
        </div>

      </div>
    </div>
  </div>
);
}