import React from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar.jsx";
import Footer from "./components/Footer.jsx";
import Home from "./pages/Home.jsx";
import FindPet from "./pages/FindPet.jsx";
import PetDetails from "./pages/PetDetails.jsx";
import Shelters from "./pages/Shelters.jsx";
import ShelterDetails from "./pages/ShelterDetails.jsx";
import Stories from "./pages/Stories.jsx";
import SignIn from "./pages/SignIn.jsx";
import SignUp from "./pages/SignUp.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import SavedPets from "./pages/SavedPets.jsx";
import Applications from "./pages/Applications.jsx";
import Messages from "./pages/Messages.jsx";
import Profile from "./pages/Profile.jsx";
import ManagePets from "./pages/ManagePets.jsx";
import ShelterApplications from "./pages/ShelterApplications.jsx";

export default function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/find" element={<FindPet />} />
        <Route path="/pets/:id" element={<PetDetails />} />
        <Route path="/shelters" element={<Shelters />} />
        <Route path="/shelters/:id" element={<ShelterDetails />} />
        <Route path="/stories" element={<Stories />} />
        <Route path="/login" element={<SignIn />} />
        <Route path="/signin" element={<SignIn />} />
        <Route path="/signup" element={<SignUp />} />
        <Route path="/register" element={<SignUp />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/saved" element={<SavedPets />} />
        <Route path="/applications" element={<Applications />} />
        <Route path="/manage-pets" element={<ManagePets />} />
        <Route path="/shelter-applications" element={<ShelterApplications />} />
        <Route path="/messages" element={<Messages />} />
        <Route path="/profile" element={<Profile />} />
      </Routes>
      <Footer />
    </>
  );
}