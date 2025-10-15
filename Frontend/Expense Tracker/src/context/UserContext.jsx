// import React,{createContext,useState} from "react";

// export const UserContext = createContext();

// const UserProvider = ({children})=>{
//     const [user,setUser] = useState(null);

//     //Function to update user data
    
//     const updateUser = (userData)=>{
//         setUser(userData);
//     };

//     //Function to clear user Data (e.g. on logout)

//     const clearUser = ()=>{
//         setUser(null);
//     };

//     return (
//         <UserContext.Provider
//         value={{
//             user,
//             updateUser,
//             clearUser,
//         }}
//         >
//         {children}
//         </UserContext.Provider>
//     );
// }

// export default UserProvider;


import React, { createContext, useState, useEffect } from "react";
import axiosInstance from "../utils/axiosInstance"; // make sure this path is correct

export const UserContext = createContext();

const UserProvider = ({ children }) => {
  const [user, setUser] = useState(null);

  // ✅ Function to update user data manually
  const updateUser = (userData) => {
    setUser(userData);
  };

  // ✅ Function to clear user data (e.g. on logout)
  const clearUser = () => {
    setUser(null);
  };

  // ✅ Fetch user data when app loads (on refresh too)
  useEffect(() => {
    const fetchUser = async () => {
      try {
       const response = await axiosInstance.get('/api/v1/auth/getUser');
 // backend returns user
        setUser(response.data); // contains fullName, email, profileImageUrl, etc.
      } catch (error) {
        console.error("Not logged in or error fetching user:", error);
        setUser(null);
      }
    };

    fetchUser();
  }, []);

  return (
    <UserContext.Provider value={{ user, updateUser, clearUser }}>
      {children}
    </UserContext.Provider>
  );
};

export default UserProvider;
