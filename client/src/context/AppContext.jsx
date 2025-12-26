import { createContext, useEffect, useState } from "react";
import {dummyCourses} from "../assets/assets";
import { useNavigate } from "react-router-dom";
import humanizeDuration from "humanize-duration";

export const AppContext = createContext()

export const AppContextProvider = (props)=>{
     
    const currency = import.meta.env.VITE_CURRENCY

    const navigate = useNavigate()

    const [allCourses,setAllCourses] = useState([])

    const [isEducator , setIsEducator] = useState(true);

    const fetchAllCourses = async()=>{
        setAllCourses(dummyCourses)
    }

   const calculateRating = (course) => {
  if (!course?.courseRating || course.courseRating.length === 0) {
    return 0;
  }

  let totalRating = 0;
  course.courseRating.forEach(rating => {
    totalRating += rating.rating;
  });

  return totalRating / course.courseRating.length;
};
//function to calculate course chapter time



// Function to calculate total time of a chapter
const calculateChapterTime = (chapter) => {
    let time = 0;
    chapter.chapterContent.forEach((lecture) => {
        time += lecture.lectureDuration;
    });
    return humanizeDuration(time * 60 * 1000, { units: ['h','m'] });
}

// Function to calculate total course duration
const calculateCourseDuration = (course) => {
    let time = 0;
    course.courseContent.forEach((chapter) => {
        chapter.chapterContent.forEach((lecture) => {
            time += lecture.lectureDuration;
        });
    });
    return humanizeDuration(time * 60 * 1000, { units: ['h','m'] });
}

// Function to calculate total number of lectures
const calculateNoOfLectures = (course) => {
    let totalLectures = 0;
    course.courseContent.forEach((chapter) => {
        if (Array.isArray(chapter.chapterContent)) {
            totalLectures += chapter.chapterContent.length;
        }
    });
    return totalLectures;
}

    useEffect(()=>{
        fetchAllCourses()
    },[])

    const value = {
       currency , allCourses ,navigate , calculateRating, isEducator, setIsEducator ,calculateChapterTime,calculateCourseDuration,calculateNoOfLectures
    }
    return(
        <AppContext.Provider value={value}>
            {props.children}
        </AppContext.Provider>
    )
}