import React from "react";
import Hero from "../../components/student/Hero";
import Companie from "../../components/student/Companie";
import CoursesSection from "../../components/student/CoursesSection";
import TestimonialSection from "../../components/student/TestimonialSection";
import CallToAction from "../../components/student/CallToAction";
import Footer from "../../components/student/Footer";


const Home = () => {
  return (
    <div className="flex flex-col items-center space-y-7 text-center">
      <Hero />
      <Companie/>
      <CoursesSection/>
      <TestimonialSection/>
      <CallToAction/>
      <Footer/>
    </div>
  );
};

export default Home;
