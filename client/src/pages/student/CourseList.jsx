import React, { useContext, useEffect, useState } from "react";
import { AppContext } from "../../context/AppContext";
import SearchBar from "../../components/student/SearchBar";
import CourseCard from "../../components/student/CourseCard";
import { useParams } from "react-router-dom";

const CourseList = () => {
  const { navigate, allCourses } = useContext(AppContext);
  const { input } = useParams();
  const [filteredCourse, setFilteredCourse] = useState([]);

  useEffect(() => {
    if (!allCourses?.length) return;

    if (!input) {
      setFilteredCourse(allCourses);
      return;
    }

    const keyword = input.toLowerCase();

    const filtered = allCourses.filter(course =>
      course.title?.toLowerCase().includes(keyword)
    );

    setFilteredCourse(filtered);
  }, [allCourses, input]);

  return (
    <div className="relative md:px-36 px-8 pt-20 text-left">
      <div className="flex md:flex-row flex-col gap-6 items-start justify-between w-full">
        <div>
          <h1 className="text-4xl font-semibold text-gray-800">
            Course List
          </h1>
          <p className="text-gray-500">
            <span
              className="text-blue-600 cursor-pointer"
              onClick={() => navigate("/")}
            >
              Home
            </span>{" "}
            | <span>Course List</span>
          </p>
        </div>

        <SearchBar data={input} />
      </div>

      <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
        {filteredCourse.length ? (
          filteredCourse.map((course, index) => (
            <CourseCard key={index} course={course} />
          ))
        ) : (
          <p className="text-gray-500 col-span-full text-center">
            No matching courses found
          </p>
        )}
      </div>
    </div>
  );
};

export default CourseList;
