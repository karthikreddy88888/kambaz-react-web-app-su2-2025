import Kambaz from './Kambaz';
import { HashRouter, Link, Route, Routes } from "react-router-dom";
import { Labs } from './Labs';

function App() {
  return (
  <HashRouter>
    <div>
      { <h1>Karthik L, Sec1</h1> }
  
        <br />
        <Link to="/Kambaz">
          <button>Login Kambaz</button>
        </Link>
      <Routes>
        <Route path="Labs/*" element={<Labs />} />
      <Route path="Kambaz/*" element={<Kambaz />} />
      </Routes>
    </div>
  </HashRouter>
  )
}
export default App;