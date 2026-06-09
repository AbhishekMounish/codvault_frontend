import React from "react";
import { useState } from "react";
import { useAuth } from "../../authcontext";
import { Link } from "react-router-dom";
import axios from "axios";
import { useNavigate } from "react-router-dom";

import {
Paper,
Title,
Text,
TextInput,
PasswordInput,
Button,
Anchor,
} from "@mantine/core";

import {
IconUser,
IconMail,
IconLock,
IconBrandGithub
} from "@tabler/icons-react";

export default function Signup() {
   const navigate = useNavigate();
    const { SetCurrentUser } = useAuth();
 
const [email,SetEmail]=useState("");
const [username,SetUsername]=useState("");
const [password,SetPassword]=useState("");
const [conpassword,SetConpassword]=useState("");
const [loading ,Setloading]=useState(false);

const handleSignup = async(e)=>{
  e.preventDefault();


  try{

      if (conpassword !== password) {
      alert("Passwords do not match");
      return;
    }
    Setloading(true);
    const res = await axios.post("http://localhost:3000/signup",{
      email:email,
      password:password,
      username:username,
    });
    
    localStorage.setItem("token",res.data.token);
     localStorage.setItem("userId",res.data.userId);

     SetCurrentUser(res.data.userId)
     Setloading(false);

     navigate("/");
    


  }catch(err){
    console.error(err);
    alert("Signup Failed!")
    Setloading(false);
  
}


}


return ( <div className="min-h-screen bg-slate-950 flex items-center justify-center px-4 relative overflow-hidden">

  {/* Background Glow */}
  <div className="absolute w-[600px] h-[600px] bg-blue-500/10 blur-[180px] rounded-full"></div>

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
    {/* Logo & Heading */}
    <div className="flex flex-col items-center mb-8">
      <IconBrandGithub
  size={42}
  color="#3b82f6"
/>

      <Title
        order={2}
        mt="sm"
        style={{
          background:
            "linear-gradient(to right, #ffffff, #93c5fd)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
        }}
      >
        CodeVault
      </Title>

      <Text c="dimmed" size="sm" mt={4}>
        Create your account
      </Text>
    </div>

    {/* Name */}
    <TextInput
      name="username"
      value={username}
      onChange={(e)=>{
        SetUsername(e.target.value);
      }}
      label="Full Name"
      placeholder="John Doe"
      leftSection={<IconUser size={16} />}
      mb="md"
      styles={{
        input: {
          backgroundColor: "#020617",
          border: "1px solid #1e293b",
          color: "white",
        },
      }}
    />

    {/* Email */}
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

    {/* Password */}
    <PasswordInput
     name="password"
      value={password}
      onChange={(e)=>{
        SetPassword(e.target.value);
      }}
      label="Password"
      placeholder="Create password"
      leftSection={<IconLock size={16} />}
      mb="md"
      styles={{
        input: {
          backgroundColor: "#020617",
          border: "1px solid #1e293b",
          color: "white",
        },
      }}
    />

    {/* Confirm Password */}
    <PasswordInput
     name="conpassword"
      value={conpassword}
      onChange={(e)=>{
        SetConpassword(e.target.value);
      }}
      label="Confirm Password"
      placeholder="Confirm password"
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

    {/* Button */}
    <Button fullWidth size="md"
    disabled={loading}
    onClick={handleSignup}
    >
    {loading?"Loading...":"Create Account"}
    </Button>

    {/* Footer */}
    <Text ta="center" mt="lg" size="sm">
      Already have an account?{" "}
      <Link to="/login"
       className="text-blue-500 hover:text-blue-400"
      >
        Login
      </Link>
    </Text>
  </Paper>
</div>
)
}
