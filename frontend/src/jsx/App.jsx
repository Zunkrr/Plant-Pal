import React, { useEffect, useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import AccountPage from "../components/AccountPage";
import LandingPage from "../components/Landing";
import { CreateAccountForm } from "../components/CreateAccount";
import { LoginForm } from "../components/Login";
import PlantCard from "../components/PlantCard";
import { set } from "react-hook-form";
import PlantsPage from "../components/PlantsPage";
import { GetPlantDetails } from "../components/PlantDetailsApiCapture";
import { Navigate } from "react-router-dom";
function App() {
  const [isLoggedIn, setLoggedIn] = useState(false);
  const [checkAuth, setCheckAuth] = useState(true);

  const apiUrl = "https://plantpal-api-egb3e7htchhpcda9.eastus-01.azurewebsites.net";

  useEffect(() => {
    async function verifyAuth() {
      console.log(apiUrl);
      try {
        const response = await fetch(`https://plantpal-api-egb3e7htchhpcda9.eastus-01.azurewebsites.net/auth/test`, {
          method: "GET",
          credentials: "include",
        });
        setLoggedIn(response.ok);
      } catch (error) {
        console.log("Error verifying auth:", error);
        setLoggedIn(false);
      }
      finally {
        setCheckAuth(false);
      }
      
    }
    verifyAuth();
  }, [apiUrl]);
  return (
      <Routes>
      {/* Redirect based on auth state */}
      
        <Route 
          path="/" 
          element={ isLoggedIn ? (<Navigate to ="/landing" replace />) : <LoginForm setIsLoggedIn={setLoggedIn} />}
        />

        <Route 
          path="/createaccount" 
          element={isLoggedIn ? (<Navigate to ="/landing" replace />) : (<CreateAccountForm setIsLoggedIn={setLoggedIn}/>)} 
        />

        <Route 
          path="/landing" 
          element={isLoggedIn ? (<LandingPage />) : (<Navigate to = "/" replace />)} 
        />
        <Route 
        path="/account" 
        element={isLoggedIn ?  (<AccountPage />) : (<Navigate to = "/" replace />)} 

        />
        <Route 
        path="/plantcard/:id" 
        element={ isLoggedIn ? (<PlantCard />) : (<Navigate to = "/" replace />)} 

        />
        <Route 
        path="/plants" 
        element={isLoggedIn ? (<PlantsPage />) : (<Navigate to = "/" replace />)} 

        />

        {/* <Route path="/" element={<GetPlantDetails />} /> */}

        {/* <Route path="/" element={<LoginForm setIsLoggedIn={setIsLoggedIn} /> } />
          <Route path="/createAccount" element={<CreateAccountForm setIsLoggedIn={setIsLoggedIn} /> } />
          <Route path="/landing" element={ isLoggedIn ? <LandingPage /> : <LoginForm /> } />
          <Route path="/map" element={ isLoggedIn ? <MapPage /> : <LoginForm /> } />
          <Route path="/account" element={ isLoggedIn ? <AccountPage /> : <LoginForm /> } /> 
          <Route path="/plants" element={ isLoggedIn ? <PlantsPage /> : <LoginForm /> } */}
      </Routes>
  );
}

export default App;
