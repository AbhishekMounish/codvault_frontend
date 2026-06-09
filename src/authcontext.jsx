
import React,{createContext,useState,useEffect,useContext} from "react";

const Authcontext = createContext();

export const useAuth =()=>{
    return useContext(Authcontext);
}

export const AuthProvider = ({children})=>{
    const [currentUser,SetCurrentUser]=useState(null);
    useEffect(()=>{
        const userId = localStorage.getItem('userId');
        if(userId){
            SetCurrentUser(userId);
        }
    },[]);
    const value ={
        currentUser,SetCurrentUser

    }

    return <Authcontext.Provider value={value}>{children}</Authcontext.Provider>
}