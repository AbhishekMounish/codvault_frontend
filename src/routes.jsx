import React from "react";
import { useEffect } from "react";
import {useNavigate,useRoutes} from "react-router-dom"

//pages list

import Dashboard from "./components/dashboard/dashboard";
import Profile from "./components/user/profile";
import Login from "./components/auth/login";
import Signup from "./components/auth/signup";
import CreateNewRepo from "./components/repository/newrepo";
import Repository from "./components/repository/repository";
import { useAuth } from "./authcontext";

const ProjectRoutes=()=>{
    const {currentUser,SetCurrentUser} =useAuth();
    const navigate= useNavigate();

    useEffect(()=>{
        const userIdFromStorage= localStorage.getItem("userId");
        if(userIdFromStorage&&!currentUser){
            SetCurrentUser(userIdFromStorage);
        }

        if(!userIdFromStorage&&!["/login","/signup"].includes(window.location.pathname)){
            navigate("/login");
        }

          if(userIdFromStorage&&["/login", "/signup"].includes(window.location.pathname)){
            navigate("/");
        }
    },[currentUser,navigate,SetCurrentUser])

    let element = useRoutes([{
        path:"/",
        element:<Dashboard/>


    },
    {
        path:"/login",  
        element:<Login/>
        

    },
     {
        path:"/signup",  
        element:<Signup/>
        

    },
     {
        path:"/profile",  
        element:<Profile/>
        

    },
     {
        path:"/create",  
        element:<CreateNewRepo/>

        

    },
      {
        path:"/repo/:id",  
        element:<Repository />
        
        

    },

])

return element;
    

}
export default ProjectRoutes;

