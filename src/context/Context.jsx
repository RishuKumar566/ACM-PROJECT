import { createContext, useState,useEffect } from "react";



export const EventContext = createContext(null);


export const ContextProvider = ({ children }) => {
    const [token, setToken] = useState(localStorage.getItem("token") || null);
    const [user, setUser] = useState(()=>{
        const storedUser=localStorage.getItem("user");
        return storedUser ? JSON.parse(storedUser):null;
    });  
    const url = import.meta.env.VITE_URL;
    console.log(url);
    console.log(import.meta.env.VITE_URL)

    useEffect(() => {
    if (token) {
      localStorage.setItem("token", token);
    } else {
      localStorage.removeItem("token");
    }

    if (user) {
      localStorage.setItem("user", JSON.stringify(user));
    } else {
      localStorage.removeItem("user");
    }
  }, [token, user]);

    return (
        <EventContext.Provider value={{ token, setToken, url, user, setUser }}>
            {children}
        </EventContext.Provider>
    );
};
