import React from "react";
import { useState,useEffect } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../authcontext";

import { Menu, Avatar } from "@mantine/core";
import {
  IconUser,
  IconSettings,
  IconLogout,
  IconFolder
} from "@tabler/icons-react";
import {
  AppShell,
  Paper,
  Title,
  Text,
  TextInput,
  Button,
  Stack,
  Group,
  Card,
  ScrollArea,
} from "@mantine/core";

import {  IconBrandGithub,
  IconGitBranch,
  IconPlus,
   IconSearch,
  IconBell,
 } from "@tabler/icons-react";


export default function Dashboard() {
 const navigate = useNavigate();
 
const [repositories,SetRepositories]=useState([]);
const [searchquery,SetSearchquery]=useState("");
const [searchSuggquery,SetSearchSuggquery]=useState("");
const [suggrepo,SetSuggRepo]=useState([]);
const [searchresult ,SetSearchResult]=useState([]);
const [searchSuggResult ,SetSearchSuggResult]=useState([]);

useEffect(()=>{
  const userId = localStorage.getItem("userId");
  

  const fetchRepositories= async ()=>{
    try{
    const response = await axios.get(`http://localhost:3000/repo/user/${userId}`)
    const data = response.data;
    console.log(data.repositories);
    SetRepositories(data.repositories);
    }catch(err){
      console.error("error",err);
    }
}

  const fetchSuggestedRepositories= async ()=>{
    try{
    const response = await axios.get(`http://localhost:3000/repo/all`)
    const data =response.data;
    console.log(data);
    SetSuggRepo(data);
    }catch(err){
      console.error("error",err);
    }
}


  fetchRepositories();
  fetchSuggestedRepositories();

},[]);

useEffect(()=>{
  if(searchquery===""){
    SetSearchResult(repositories);
  }else{
    const filterRepo = repositories.filter((repo)=>repo.name.toLowerCase().includes(searchquery.toLowerCase()))
    SetSearchResult(filterRepo)
  }
  

},[searchquery,repositories])

useEffect(()=>{
  if(searchSuggquery===""){
    SetSearchSuggResult(suggrepo);
  }else{
    const filteredRepo = suggrepo.filter((repo)=>repo.name.toLowerCase().includes(searchSuggquery.toLowerCase()))
    SetSearchSuggResult(filteredRepo)
  }
  

},[searchSuggquery,suggrepo])



//profileicon

 const [userDetails, setUserDetails] = useState({username:"username"});
  const { SetCurrentUser } = useAuth();


    useEffect(()=>{
        const fetchuserdetail = async()=>{
            const userId= localStorage.getItem("userId");
            if(userId){
                try{
                    const res = await axios.get(`http://localhost:3000/userProfile/${userId}`);
                    let data = res.data;
                    setUserDetails(data);
                    console.log(data)
                    

                }catch(err){
                    console.error("error",err);
                
            }

            }
        } 
        fetchuserdetail();
    },[])




return (
  <div className="min-h-screen bg-[#0d1117] text-white">
    {/* Navbar */}
    <div className="h-16 border-b border-slate-800 flex items-center justify-between px-3 md:px-6 sticky top-0 bg-[#0d1117] z-50">

      {/* Logo */}
      <Link to="/" 
       className="flex items-center gap-2 md:gap-3 flex-shrink-0"
      >
        <IconBrandGithub
          size={34}
          color="#3b82f6"
          stroke={1.8}
        />

        <Text
          fw={700}
          size="xl"
          className="hidden sm:block"
          style={{
            background:
              "linear-gradient(to right, #ffffff, #93c5fd)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}
        >
          CodeVault
        </Text>
      </Link>

      {/* Right Side */}
      <div className="flex items-center gap-2 md:gap-3">

        <input
        name= "searchSuggquery"
        value={searchSuggquery}
        onChange={(e) => SetSearchSuggquery(e.target.value)}
          placeholder="Search any repositories..."
          className="
            bg-[#010715]
            border
            border-slate-700
            rounded-md
            px-3
            py-2
            text-sm
            w-28
            sm:w-44
            md:w-72
            lg:w-96
            focus:outline-none
            focus:border-blue-500
          "
        />
        <Link to="/create"
        className="bg-[#010715] border border-slate-700 p-2 rounded-md hover:bg-slate-800"
        >
          <IconPlus size={18} />
        </Link>

        <button className="bg-[#010715]border border-slate-700 p-2 rounded-md hover:bg-slate-800">
          <IconBell size={18} />
        </button>
         
         
        <Menu shadow="md" width={220} position="bottom-end">
  <Menu.Target>
    <button className="w-9 h-9 rounded-full bg-blue-600 flex items-center justify-center font-semibold cursor-pointer">
      A
    </button>
  </Menu.Target>

  <Menu.Dropdown bg="#111827">
    <Menu.Label c="gray">
      Signed in as
    </Menu.Label>

    <div className="px-3 py-2 border-b border-slate-700">
      <Text fw={600}>{userDetails.username}</Text>
      <Text size="xs" c="dimmed">
        {userDetails.email}
      </Text>
    </div>
     <Link to="/profile">
    <Menu.Item
      leftSection={<IconUser size={16} />}
      onClick={() => navigate("/profile")}
    >
      Your Profile
    </Menu.Item>
    </Link>

    <Menu.Item
      leftSection={<IconFolder size={16} />}
      onClick={() => navigate("/")}
    >
      Your Repositories
    </Menu.Item>

    <Menu.Item
      color="red"
      leftSection={<IconLogout size={16} />}
      onClick={() => {
        localStorage.clear();
        navigate("/login");
      }}
    >
      Sign Out
    </Menu.Item>
  </Menu.Dropdown>
</Menu>

      </div>
    </div>

    {/* Main Layout */}
    <div
      className="
        grid
        grid-cols-1
        md:grid-cols-[260px_1fr]
        xl:grid-cols-[280px_1fr_320px]
        min-h-[calc(100vh-64px)]
      "
    >
      {/* LEFT PANEL */}
      <div className="hidden md:block border-r border-slate-800 p-4">
        <h2 className="font-semibold mb-4">Your Repositories</h2>

        <input
        name ="searchquery"
        value={searchquery}
        onChange={(e)=>SetSearchquery(e.target.value)}
          placeholder="Find your repository..."
          className="w-full bg-[#010715] border-slate-800 rounded px-3 py-2 mb-4"
        />

        <div className="space-y-3">
          {searchresult.map((repo) => (
              <Link
              key={repo._id}
              to={`/repo/${repo._id}`}
              className="block border-b border-slate-800 pb-2 hover:bg-[#111827] rounded p-2"
            >
              <p className="font-medium">{repo.name}</p>
              <p className="text-xs text-slate-400 truncate">
                {repo.description}
              </p>
             </Link>
          ))}
        </div>
      </div>

      {/* CENTER PANEL */}
      <div className="p-4 md:p-6">
        <Title order={1} mb="lg">
  Home
</Title>

        {/* Mobile Top Repositories */}
       {/* Mobile Top Repositories */}
<div className="md:hidden mb-6">
  <Card bg="#111827">
    <Text fw={600} mb="md">
     Your Repositories
    </Text>

    <input
    name ="searchquery"
    value={searchquery}
    onChange={(e)=>SetSearchquery(e.target.value)}
      placeholder="Find your repository..."
      className="
        w-full
        bg-[#010715]
        border
        border-slate-700
        rounded-md
        px-3
        py-2
        mb-4
        text-sm
        focus:outline-none
        focus:border-blue-500
      "
    />

    <div className="space-y-3">
      {searchresult.map((repo) => (
        <Link
          key={repo._id}
           to={`/repo/${repo._id}`}

          className="block border-b border-slate-800 pb-2 hover:bg-[#111827] rounded p-2"
        >
          <p className="font-medium">{repo.name}</p>
          <p className="text-xs text-slate-400 truncate">
            {repo.description}
          </p>
        </Link>
      ))}
    </div>
  </Card>
</div>

        {/* Recent Repositories */}
        <Card mt="xl" bg="#111827">
          <Text fw={600}>Suggested Repositories</Text>

          <div className="mt-4 space-y-4">
            {searchSuggResult.map((repo) => (
              <Link
                key={repo._id}
                to={`/repo/${repo._id}`}
                className="block border-b border-slate-800 pb-2 hover:bg-[#111827] rounded p-2"
              >
                <h3 className="font-semibold">{repo.name}</h3>
                <p className="text-slate-400 text-sm">
                  {repo.description}
                </p>
              </Link>
            ))}
          </div>
        </Card>
      </div>

      {/* RIGHT PANEL */}
      <div className="hidden xl:block border-l border-slate-800 p-4">
        <h2 className="font-semibold mb-4">
          Recent Activity
        </h2>

        <div className="space-y-4 text-sm">
          <div>✅ Created repository CodeVault</div>
          <div>🚀 Pushed 12 commits</div>
          <div>🌿 Created branch dev</div>
          <div>🔀 Merged pull request</div>
        </div>

        <Card mt="xl" bg="#111827">
          <Text fw={600}>Quick Actions</Text>

          <div className="mt-3 flex flex-col gap-2">
            <Link to="/create" className="bg-blue-600 rounded px-4 py-2">
              New Repository
            </Link>

            <button className="bg-slate-700 rounded px-4 py-2">
              Create Branch
            </button>
          </div>
        </Card>
      </div>
    </div>
  </div>
);

}
