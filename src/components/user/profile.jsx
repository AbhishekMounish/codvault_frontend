import React, { useEffect } from "react";
import { useState } from "react";
import { useAuth } from "../../authcontext";
import axios from "axios";
import Navbar from "../navbar";
import {
  Card,
  Text,
  Title,
  Group,
  Button,
} from "@mantine/core";

export default function Profile() {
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
    <div className="min-h-screen bg-[#0d1117] text-white p-4 md:p-6">
        <Navbar username={userDetails.username} email={userDetails.email}></Navbar>

      {/* Profile Header */}
      <Card bg="#111827" mt="md" mb="xl" className="border border-slate-800">
        <div className="flex flex-col md:flex-row gap-6 items-center">

          <div className="w-28 h-28 rounded-full bg-blue-900 flex items-center justify-center text-4xl font-bold">
            A
          </div>

          <div className="flex-1">
            <Title order={2}>{userDetails.username}</Title>

            <Text c="dimmed">{userDetails.email}</Text>

            <Text mt="sm">
              Full Stack Developer • Building CodeVault 🚀
            </Text>

            <Group mt="md">
              <Text>25 Repositories</Text>
              <Text>120 Followers</Text>
              <Text>45 Following</Text>
            </Group>
          </div>

          <Button variant="light" bg="#3b82f6">
            Edit Profile
          </Button>

          <Button variant="light" bg="red"
           onClick={() => {
          localStorage.removeItem("token");
          localStorage.removeItem("userId");
          SetCurrentUser(null);

          window.location.href = "/login";
        }}
          >
            Log out
          </Button>

        </div>
      </Card>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">

        <Card bg="#111827">
          <Text size="sm">Repositories</Text>
          <Text fw={700} size="xl">
            25
          </Text>
        </Card>

        <Card bg="#111827">
          <Text size="sm">Commits</Text>
          <Text fw={700} size="xl">
            342
          </Text>
        </Card>

        <Card bg="#111827">
          <Text size="sm">Branches</Text>
          <Text fw={700} size="xl">
            18
          </Text>
        </Card>

        <Card bg="#111827">
          <Text size="sm">Pull Requests</Text>
          <Text fw={700} size="xl">
            8
          </Text>
        </Card>

      </div>

      {/* Contribution Graph */}
      <Card mt="xl" bg="#111827">
        <Text fw={600} mb="md">
          Contributions
        </Text>

        <div className="overflow-x-auto">
          <div className="grid grid-cols-20 gap-1 min-w-[500px]">
            {Array.from({ length: 140 }).map((_, i) => (
              <div
                key={i}
                className="w-3 h-3 rounded-sm bg-green-700"
              />
            ))}
          </div>
        </div>
      </Card>

      {/* Recent Activity */}
      <Card mt="xl" bg="#111827">
        <Text fw={600}>Recent Activity</Text>

        <div className="mt-4 space-y-3">
          <div>🚀 Pushed 12 commits</div>
          <div>🌿 Created branch dev</div>
          <div>🔀 Merged PR #14</div>
          <div>⭐ Starred Airbnb Clone</div>
          <div>📦 Created repository CodeVault</div>
        </div>
      </Card>

    </div>
  );
}