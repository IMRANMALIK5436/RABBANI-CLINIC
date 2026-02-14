
import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import PatientForm from './components/PatientForm';
import Location from './components/Location';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-grow">
        <section id="home">
          <Hero />
        </section>
        <section id="about">
          <About />
        </section>
        <section id="services">
          <Services />
        </section>
        <section id="appointment" className="bg-slate-50">
          <PatientForm />
        </section>
        <section id="location">
          <Location />
        </section>
      </main>
      <Footer />
    </div>
  );
}

export default App;
