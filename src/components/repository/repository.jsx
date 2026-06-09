import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";

export default function Repository() {
  const { id } = useParams();
  const [repo, setRepo] = useState(null);

  useEffect(() => {
    const fetchRepo = async () => {
      try {
        const res = await axios.get(
          `http://localhost:3000/repo/${id}`
        );

        setRepo(res.data);
      } catch (err) {
        console.error(err);
      }
    };

    fetchRepo();
  }, [id]);

if (!repo) return <div>Loading...</div>;

return (
  <div className="min-h-screen bg-[#0d1117] text-white p-6">
    <h1 className="text-3xl font-bold">
      {repo.owner?.username} / {repo.name}
    </h1>

    <p className="text-slate-400 mt-2">
      {repo.description}
    </p>

    <span className="border border-slate-700 rounded-full px-3 py-1 text-sm mt-3 inline-block">
      {repo.visibility ? "Public" : "Private"}
    </span>

    <button
    className="bg-blue-600 ml-2 hover:bg-blue-700 px-4 py-2 rounded-lg"
  >
    Add File
  </button>

    <div className="mt-8 bg-[#111827] border border-slate-800 rounded-xl p-8">
      {repo.content.length === 0 ? (
        <div className="text-center">
          <h2 className="text-xl font-semibold mb-3">
            This repository is empty
          </h2>

          <p className="text-slate-400 mb-6">
            Upload your first file to get started.
          </p>

          <button
            className="bg-blue-600 hover:bg-blue-700 px-5 py-2 rounded-lg"
          >
            Upload File
          </button>
        </div>
      ) : (
        <div className="bg-[#111827] rounded-xl border border-slate-800 mt-8">
  <div className="px-4 py-3 border-b border-slate-700 flex justify-between">
    <span>Files</span>
    <span className="text-slate-400 text-sm">
      {repo.content.length} items
    </span>
  </div>
          {repo.content.map((file, index) => (
            <div
              key={index}
              className="border-b border-slate-700 py-3"
            >
              📄 {file}
            </div>
          ))}
        </div>
      )}
    </div>
  </div>
);
}