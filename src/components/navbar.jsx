import React from "react";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";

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

export default function Navbar({username,email}){
    const navigate = useNavigate();

    return(
           <div className="h-10 border-b border-slate-800 flex items-center justify-between px-3 md:px-6 sticky top-0 bg-[#0d1117] z-50">
        
              {/* Logo */}
              <Link to="/" 
               className="flex items-center gap-2 md:gap-3 flex-shrink-0 mb-4"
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
              <div className="flex items-center gap-2 mb-4 md:gap-3">
                <Link to="/create"
                className="bg-slate-900 border border-slate-700 p-2 rounded-md hover:bg-slate-800"
                >
                  <IconPlus size={18} />
                </Link>
        
                <button className="bg-slate-900 border border-slate-700 p-2 rounded-md hover:bg-slate-800">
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
                      <Text fw={600}>{username}</Text>
                      <Text size="xs" c="dimmed">
                        {email}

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
    )


}