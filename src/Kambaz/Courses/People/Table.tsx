import { Table } from "react-bootstrap";
import { FaUserCircle } from "react-icons/fa";
export default function PeopleTable() {
 return (
  <div id="wd-people-table">
   <Table striped>
    <thead>
     <tr><th>Name</th><th>Login ID</th><th>Section</th><th>Role</th><th>Last Activity</th><th>Total Activity</th></tr>
    </thead>
    <tbody>
     <tr><td className="wd-full-name text-nowrap">
          <FaUserCircle className="me-2 fs-1 text-secondary" />
          <span className="wd-first-name">Hulk</span>{" "}
          <span className="wd-last-name">Smash</span></td>
      <td className="wd-login-id">001234561S</td>
      <td className="wd-section">S101</td>
      <td className="wd-role">STUDENT</td>
      <td className="wd-last-activity">2020-09-02</td>
      <td className="wd-total-activity">10:21:32</td></tr>
        <tr><td className="wd-full-name text-nowrap">
            <FaUserCircle className="me-2 fs-1 text-secondary" />
            <span className="wd-first-name">Tom</span>{" "}
            <span className="wd-last-name">Cruise</span></td>
        <td className="wd-login-id">001234562S</td>
        <td className="wd-section">S101</td>
        <td className="wd-role">TEACHER</td>
        <td className="wd-last-activity">2020-10-01</td>
        <td className="wd-total-activity">08:15:45</td></tr>
        <tr><td className="wd-full-name text-nowrap">
            <FaUserCircle className="me-2 fs-1 text-secondary" />
            <span className="wd-first-name">Steve</span>{" "}
            <span className="wd-last-name">Kent</span></td>
        <td className="wd-login-id">001234563S</td>
        <td className="wd-section">S101</td>
        <td className="wd-role">STUDENT</td>
        <td className="wd-last-activity">2020-10-03</td>
        <td className="wd-total-activity">12:45:30</td></tr>
        <tr><td className="wd-full-name text-nowrap">
            <FaUserCircle className="me-2 fs-1 text-secondary" />
            <span className="wd-first-name">Rogan</span>{" "}
            <span className="wd-last-name">Reeves</span></td>
        <td className="wd-login-id">001234564S</td>
        <td className="wd-section">S101</td>
        <td className="wd-role">TEACHER</td>
        <td className="wd-last-activity">2020-10-04</td>
        <td className="wd-total-activity">09:30:15</td></tr>
        <tr><td className="wd-full-name text-nowrap">
            <FaUserCircle className="me-2 fs-1 text-secondary" />
            <span className="wd-first-name">Thomas</span>{" "}
            <span className="wd-last-name">Thuchel</span></td>
        <td className="wd-login-id">001234565S</td>
        <td className="wd-section">S101</td>
        <td className="wd-role">STUDENT</td>
        <td className="wd-last-activity">2020-10-02</td>
        <td className="wd-total-activity">11:20:50</td></tr>
          
    </tbody>
   </Table>
  </div> );}