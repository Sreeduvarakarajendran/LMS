import React  from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/student/Home";
import CourseList from "./pages/student/CourseList";
import CourseDetails from "./pages/student/CourseDetails";
import MyEntrollments from "./pages/student/MyEntrollments";
import Loading from "./components/student/Loading"
import Player from "./pages/student/Player"
import Educator from "./pages/educator/Educator"
import Dashboard from "./pages/educator/Dashboard"
import AddCourse from "./pages/educator/AddCourse"
import MyCourses from "./pages/educator/MyCourses"
import StudentsEnrolled from "./pages/educator/StudentsEnrolled"
import Navbar from "./components/student/Navbar";
import { useMatch } from 'react-router-dom';


const App = () =>{

   const isEducatorRoute = useMatch('/educator/*')

  return(
    <div className = 'text-default min-h-screen bg-white'>
      {!isEducatorRoute && <Navbar />}
      
       <Routes>
        <Route path = '/' element = {<Home/>} />
        <Route path = '/course-list' element = {<CourseList/>} />
        <Route path = '/course-list/:input' element = {<CourseList/>} />
        <Route path = '/course/:id' element = {<CourseDetails/>} />
        <Route path = '/my-enrollments' element = {<MyEntrollments/>} />
        <Route path="/player/:CourseID" element={<Player />} />

        <Route path = '/loading/:path' element = {<Loading/>} />
      
          {/* Educator Route */}
        <Route path = "/educator" element = {<Educator/>}>  
            <Route path = "educator" element = {<Dashboard/>}/>
            <Route path = "add-course" element = {<AddCourse/>}/>
            <Route path = "my-courses" element = {<MyCourses/>}/>
            <Route path = "student-enrolled" element = {<StudentsEnrolled/>}/>
        </Route>
      </Routes>
    </div>
  )
}

export default App;