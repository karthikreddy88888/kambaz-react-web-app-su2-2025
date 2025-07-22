// import { ListGroup } from "react-bootstrap";
// import ModulesControls from "./ModulesControls";
// import ModuleControlButtons from "./ModuleControlButtons";
// import LessonControlButtons from "./LessonControlButtons";


// export default function Modules() {
//   return (
//     <div>
      
//         <ModulesControls />
//         <br /><br /><br /><br />
      
      
 
  
//   <ListGroup className="rounded-0" id="wd-modules">
//     <ListGroup.Item className="wd-module p-0 mb-5 fs-5 border-gray">
//       <div className="wd-title p-3 ps-2 bg-secondary"> Week 1 <ModuleControlButtons /></div>
//       <ListGroup className="wd-lessons rounded-0">
//         <ListGroup.Item className="wd-lesson p-3 ps-1">
//           LEARNING OBJECTIVES <LessonControlButtons /></ListGroup.Item>
//         <ListGroup.Item className="wd-lesson p-3 ps-1">
//           Introduction to the course<LessonControlButtons /> </ListGroup.Item>
//         <ListGroup.Item className="wd-lesson p-3 ps-1">
//           Learn what is Web Development <LessonControlButtons /></ListGroup.Item>
//       </ListGroup>
//     </ListGroup.Item>
//     <ListGroup.Item className="wd-module p-0 mb-5 fs-5 border-gray">
//       <div className="wd-title p-3 ps-2 bg-secondary"> Week 2 <ModuleControlButtons /></div>
//       <ListGroup className="wd-lessons rounded-0">
//         <ListGroup.Item className="wd-lesson p-3 ps-1">
//           LEARNING OBJECTIVES <LessonControlButtons /></ListGroup.Item>
//         <ListGroup.Item className="wd-lesson p-3 ps-1">
//           web dev - lesson 1 - Intro <LessonControlButtons /></ListGroup.Item>
//       </ListGroup>
//       <ListGroup.Item className="wd-lesson p-3 ps-1">
//           web dev - lesson 2 - JS <LessonControlButtons /></ListGroup.Item>
//         </ListGroup.Item>
    
//   </ListGroup>
//       <ListGroup.Item className="wd-module p-0 mb-5 fs-5 border-gray">
//         <div className="wd-title p-3 ps-2 bg-secondary"> Week 3 <ModuleControlButtons /></div>
//         <ListGroup className="wd-lessons rounded-0">
//           <ListGroup.Item className="wd-lesson p-3 ps-1">
//             LEARNING OBJECTIVES <LessonControlButtons /></ListGroup.Item>
//           <ListGroup.Item className="wd-lesson p-3 ps-1">
//             web dev - lesson 3 - HTML <LessonControlButtons />
//       </ListGroup.Item>
//           <ListGroup.Item className="wd-lesson p-3 ps-1">
//             web dev - lesson 4 - NodeJs <LessonControlButtons />
//           </ListGroup.Item>
//       </ListGroup>
//       </ListGroup.Item>
// </div>



    
//   );
// }
// import { ListGroup } from "react-bootstrap";
// import ModulesControls from "./ModulesControls";
// import LessonControlButtons from "./LessonControlButtons";
// import { BsGripVertical } from "react-icons/bs";
// import { useParams } from "react-router";
// import * as db from "../../Database";

// export default function Modules() {
//   const { cid } = useParams();
//   const modules = db.modules.filter((module) => module.course === cid);

//   return (
//     <div>
//       <ModulesControls />
//       <ListGroup className="rounded-0 mt-5">
//         {modules.map((module) => (
//           <ListGroup.Item key={module._id} className="wd-module p-0 mb-5 fs-5 border-gray">
//             <div className="wd-title p-3 ps-2 bg-secondary">{module.name}</div>
//             {module.lessons && module.lessons.length > 0 && (
//               <ListGroup className="wd-lessons rounded-0">
//                 {module.lessons.map((lesson) => (
//                   <ListGroup.Item key={lesson._id} className="wd-lesson p-3 ps-1">
//                     <BsGripVertical className="me-2 fs-3" />
//                     {lesson.name}
//                     <LessonControlButtons />
//                   </ListGroup.Item>
//                 ))}
//               </ListGroup>
//             )}
//           </ListGroup.Item>
//         ))}
//       </ListGroup>
//     </div>
//   );
// }
import { ListGroup } from "react-bootstrap";
import ModulesControls from "./ModulesControls";
import LessonControlButtons from "./LessonControlButtons";
import { BsGripVertical } from "react-icons/bs";
import { useParams } from "react-router";
import * as db from "../../Database";

export default function Modules() {
  const { cid } = useParams();
  const modules = db.modules.filter((module) => module.course === cid);

  return (
    <div>
      <ModulesControls />
      <ListGroup className="rounded-0 mt-5">
        {modules.map((module) => (
          <ListGroup.Item key={module._id} className="wd-module p-0 mb-5 fs-5 border-gray">
            <div className="wd-title p-3 ps-2 bg-secondary">{module.name}</div>
            {module.lessons && module.lessons.length > 0 && (
              <ListGroup className="wd-lessons rounded-0">
                {module.lessons.map((lesson) => (
                  <ListGroup.Item key={lesson._id} className="wd-lesson p-3 ps-1">
                    <BsGripVertical className="me-2 fs-3" />
                    {lesson.name}
                    <LessonControlButtons />
                  </ListGroup.Item>
                ))}
              </ListGroup>
            )}
          </ListGroup.Item>
        ))}
      </ListGroup>
    </div>
  );
}