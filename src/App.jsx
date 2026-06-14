import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { NavigationProvider, useNavigation } from './context/NavigationContext';
import LoadingScreen from './components/LoadingScreen';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Holidays from './pages/Holidays';
import Destinations from './pages/Destinations';
import Flights from './pages/Flights';
import Offers from './pages/Offers';
import Contact from './pages/Contact';

function AppLayout() {
  const { loading } = useNavigation();

  if (loading) {
    return <LoadingScreen />;
  }

  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/holidays" element={<Holidays />} />
        <Route path="/destinations" element={<Destinations />} />
        <Route path="/flights" element={<Flights />} />
        <Route path="/offers" element={<Offers />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <NavigationProvider>
        <AppLayout />
      </NavigationProvider>
    </BrowserRouter>
  );
}
