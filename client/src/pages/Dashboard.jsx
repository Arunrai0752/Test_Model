import React, { useEffect, useState } from "react";
import Sidebar from "../components/customer/Sidebar";
import Profile from "../components/customer/Profile";
import { useNavigate } from "react-router-dom";



const Dashboard = () => {
  const navigate = useNavigate();
  
  const [active, setActive] = useState("profile");
  const { isLogin , isAdmin } = useAuth();

  useEffect(() => {
    if (!isLogin || isAdmin) {
      navigate("/login");
    }
  }, [isLogin, isAdmin, navigate]);

 
  return (
    <>
      <div className="flex mt-20 w-screen ">
        <Sidebar active={active} setActive={setActive} />

        <div className=" ">
        
          {active === "profile" && <Profile />}
         
        </div>
      </div>
    </>
  );
};

export default Dashboard;
