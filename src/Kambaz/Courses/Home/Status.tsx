// import { Button } from "react-bootstrap";
// import {
//   FaCheckCircle,
//   FaBan,
//   FaChartBar,
//   FaBell,
//   FaBullhorn,
//   FaCloudUploadAlt,
//   FaDownload,
//   FaHome,
//   FaListUl,
//   FaUserClock
// } from "react-icons/fa";

// export default function CourseStatus() {
//   return (
//     <div className="p-3">
//       <div id="wd-course-status">
//         <h2>Course Status</h2>
//         <div className="d-flex gap-2 mb-2">
//           <Button variant="secondary">
//             <FaBan className="me-1" />
//             Unpublish
//           </Button>

//           <Button variant="success">
//             <FaCheckCircle className="me-1" />
//             Publish
//           </Button>
//         </div>

//         <div className="d-grid gap-2">
//           <Button variant="secondary" size="sm">
//             <FaUserClock className="me-1" />
//             View Course Progress
//           </Button>
//           <Button variant="secondary" size="sm">
//             <FaDownload className="me-1" />
//             Import Existing Content
//           </Button>
//           <Button variant="secondary" size="sm">
//             <FaCloudUploadAlt className="me-1" />
//             Import From Commons
//           </Button>
//           <Button variant="secondary" size="sm">
//             <FaHome className="me-1" />
//             Choose Home Page
//           </Button>
//           <Button variant="secondary" size="sm">
//             <FaListUl className="me-1" />
//             View Course Stream
//           </Button>
//           <Button variant="secondary" size="sm">
//             <FaBullhorn className="me-1" />
//             View Announcement
//           </Button>
//           <Button variant="secondary" size="sm">
//             <FaChartBar className="me-1" />
//             View Analytics
//           </Button>
//           <Button variant="secondary" size="sm">
//             <FaBell className="me-1" />
//             View Course Notifications
//           </Button>
//         </div>
//       </div>
//     </div>
//   );
// }

// import { MdDoNotDisturbAlt } from "react-icons/md";
// import { FaCheckCircle } from "react-icons/fa";
// import { BiImport } from "react-icons/bi";
// import { LiaFileImportSolid } from "react-icons/lia";
// import { BiSolidBell,BiSolidHome,BiSolidObjectsVerticalBottom } from "react-icons/bi";
// import { PiSpeakerHighBold } from "react-icons/pi";
// import { MdScreenShare } from "react-icons/md";


// export default function CourseStatus() {
//   return (
//     <div id="wd-course-status" style={{ width: "300px" }}>
//       <h2>Course Status</h2>
//         <div className="d-flex">
//           <div className="w-50 pe-1">
//            <button className="btn btn-lg btn-secondary w-100 text-nowrap ">
//             <MdDoNotDisturbAlt className="me-2 fs-5" /> Unpublish </button>
//           </div>
//           <div className="w-50">
//             <button className="btn btn-lg btn-success w-100">
//             <FaCheckCircle className="me-2 fs-5" /> Publish </button>
//           </div>
//         </div><br />
//         <button className="btn btn-lg btn-secondary w-100 mt-1 text-start">
//           <BiImport className="me-2 fs-5" /> Import Existing Content </button>
//         <button className="btn btn-lg btn-secondary w-100 mt-1 text-start">
//           <LiaFileImportSolid className="me-2 fs-5" /> Import from Commons </button>
//         <button className="btn btn-lg btn-secondary w-100 mt-1 text-start">
//           <BiSolidHome className="me-2 fs-5" /> Choose Home Page </button>
//         <button className="btn btn-lg btn-secondary w-100 mt-1 text-start">
//           <MdScreenShare className="me-2 fs-5" /> View Course Screen </button>
//         <button className="btn btn-lg btn-secondary w-100 mt-1 text-start">
//           <PiSpeakerHighBold className="me-2 fs-5" /> New Accouncement </button>
//         <button className="btn btn-lg btn-secondary w-100 mt-1 text-start">
//           <BiSolidObjectsVerticalBottom className="me-2 fs-5" /> New Analytics </button>
//         <button className="btn btn-lg btn-secondary w-100 mt-1 text-start">
//           <BiSolidBell className="me-2 fs-5" /> View Course Notifications </button>

//     </div> 
//   );
// } 

import { MdDoNotDisturbAlt } from "react-icons/md";
import { FaCheckCircle } from "react-icons/fa";
import { BiImport } from "react-icons/bi";
import { LiaFileImportSolid } from "react-icons/lia";
import { Button } from "react-bootstrap";
{/* Find more icons */}
export default function CourseStatus() {
 return (
   <div id="wd-course-status" style={{ width: "350px" }}>
     <h2>Course Status</h2>
     <div className="d-flex">
       <div className="w-50 pe-1">
         <Button variant="secondary" size="lg" className="w-100 text-nowrap ">
           <MdDoNotDisturbAlt className="me-2 fs-5" /> Unpublish </Button> </div>
       <div className="w-50">
         <Button variant="success" size="lg" className="w-100">
           <FaCheckCircle className="me-2 fs-5" /> Publish </Button> </div>
     </div>
     <br />
     <Button variant="secondary" size="lg" className="w-100 mt-1 text-start">
       <BiImport className="me-2 fs-5" /> Import Existing Content </Button>
     <Button variant="secondary" size="lg" className="w-100 mt-1 text-start">
       <LiaFileImportSolid className="me-2 fs-5" /> Import from Commons </Button>
     {/* Complete the rest of the buttons */}
   </div> );}