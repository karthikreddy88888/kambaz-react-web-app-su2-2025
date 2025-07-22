// import { Navigate, Route, Routes, useParams, useLocation } from "react-router-dom";
// import CourseNavigation from "./Navigation";
// import Modules from "./Modules";
// import Home from "./Home";
// import Assignments from "./Assignments";
// import AssignmentEditor from "./Assignments/Editor";
// import Table from "./People/Table";
// import { courses } from "../Database";

// export default function Courses() {
//   const { cid } = useParams();
//   const course = courses.find((course) => course._id === cid);
//   const { pathname } = useLocation();
//   if (!course) {
//     return <h1>Course not found</h1>; 
//   }
//   return (
//     <div id="wd-courses">
//       <h2>Course: {cid}: {course.name}</h2>
//       <hr />
//       <table>
//         <tr>
//           <td valign="top">
//             <CourseNavigation />
//           </td>
//           <td valign="top">
//             <Routes>
//               <Route path="/" element={<Navigate to="Home" />} />
//               <Route path="Home" element={<Home />} />
//               <Route path="Modules" element={<Modules />} />
//               <Route path="Assignments" element={<Assignments />} />
//               <Route path="Assignments/:aid" element={<AssignmentEditor />} />
//               <Route path="People" element={<Table />} />

//               <Route path="Grades" element={<h2>Grades</h2>} />
//               <Route path="Quizzes" element={<h2>Quizzes</h2>} />
//               <Route path="Zoom" element={<h2>Zoom</h2>} />
//               <Route path="Piazza" element={<h2>Piazza</h2>} />
//             </Routes>
//           </td>
//         </tr>
//       </table>
//     </div>
//   );
// }

import CourseNavigation from "./Navigation";
import { Navigate, Route, Routes, useParams, useLocation } from "react-router";
import Modules from "./Modules";
import Home from "./Home";
import Assignments from "./Assignments";
import AssignmentEditor from "./Assignments/Editor";
import { GiHamburgerMenu } from "react-icons/gi";
import PeopleTable from "./People/Table";
import { courses } from "../Database";

export default function Courses() {
  const { cid } = useParams();
  const course = courses.find((course) => course._id === cid);
  const { pathname } = useLocation();
  return (
    <div id="wd-courses">
      <h2 className="text-danger"><GiHamburgerMenu className="me-3"/>{course && course.name} &gt; { pathname.split("/")[4]}</h2>
      <div className="d-flex">
        <div>
            <CourseNavigation />
        </div>
          <div className="flex-grow-1">
            <Routes>
              <Route path="/" element={<Navigate to="Home" />} />
              <Route path="Home" element={<Home />} />
              <Route path="Modules" element={<Modules />} />
              <Route path="Assignments" element={<Assignments /> } />
              <Route path="Assignments/:aid" element={<AssignmentEditor /> } />
              <Route path="Quizzes" element={<h3>Quizzes</h3>} />
              <Route path="Grades" element={<h3>Grades</h3> } />            
              <Route path="Zoom" element={<h3>Zoom</h3>} />
              <Route path="Piazza" element={<h3>Piazza</h3> } />
              <Route path="People" element={<PeopleTable />} />
            </Routes> 
          </div>   
      </div>    
    </div>
  );
}