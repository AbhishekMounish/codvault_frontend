import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../../authcontext";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import axios from "axios";
import "./login.css";
import {
  Paper,
  Title,
  Text,
  TextInput,
  PasswordInput,
  Button,
  Anchor,
} from "@mantine/core";

import { IconMail, IconLock, IconBrandGithub} from "@tabler/icons-react";

export default function Login() {
const navigate = useNavigate();
  const [email,SetEmail]=useState("");
  const [password,SetPassword]=useState("");
  const [loading,Setloading]=useState(false);
  const {SetCurrentUser }= useAuth();

  const handleLogin=async (e)=>{
    e.preventDefault();


  try{
    Setloading(true);
    const res = await axios.post("http://localhost:3000/login",{
      email:email,
      password:password,
    });
    
    localStorage.setItem("token",res.data.token);
     localStorage.setItem("userId",res.data.userId);

     SetCurrentUser(res.data.userId)
     Setloading(false);

     navigate("/");
    


  }catch(err){
    console.error(err);
    alert("Login Failed!")
    Setloading(false);
  
}


  }

 return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center px-4">
      {/* Background Glow */}
   <div className="absolute w-{600px} h-{600px} bg-blue-500/10 blur-[180px] rounded-full left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"></div>

      <Paper
  shadow="xl"
  radius="xl"
  p="xl"
  className="relative z-10 w-full max-w-md"
  style={{
    background: "#0f172a",
    border: "1px solid #1e293b",
    boxShadow:
      "0 0 0 1px rgba(59,130,246,0.05), 0 20px 60px rgba(0,0,0,0.45)",
  }}
>
        <div className="flex flex-col items-center mb-8">
            <IconBrandGithub
  size={42}
  color="#3b82f6"
/>

          <Title order={2}>CodeVault</Title>

          <Text c="dimmed" size="sm" mt={4}>
            Sign in to your account
          </Text>
        </div>

        <TextInput
        name="email"
      value={email}
      onChange={(e)=>{
        SetEmail(e.target.value);
      }}
          label="Email"
          placeholder="you@example.com"
          leftSection={<IconMail size={16} />}
          mb="md"
           styles={{
      input: {
      backgroundColor: "#020617",
      border: "1px solid #1e293b",
      color: "white",
    },
  }}
        />

        <PasswordInput
        name="password"
      value={password}
      onChange={(e)=>{
        SetPassword(e.target.value);
      }}
          label="Password"
          placeholder="Enter password"
          leftSection={<IconLock size={16} />}
          mb="lg"
           styles={{
         input: {
           backgroundColor: "#020617",
           border: "1px solid #1e293b",
           color: "white",
         },
  }}
        />

        <Button fullWidth size="md"
        onClick={handleLogin}
        >
          {loading ? "Loading..." : "Login"}
        </Button>

        <Text ta="center" mt="lg" size="sm">
          Don't have an account?{" "}
          <Link to="/signup"
          className="text-blue-500 hover:text-blue-400"

          >
            Sign Up
          </Link>
        </Text>
      </Paper>
    </div>
  );
}
