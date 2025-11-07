// import './App.css';
// import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
// import Layout from './sections/Layout';
// import Landing from './pages/Landing';


// export default function App() {
//   return (
//     <Router>
//       <Routes>
//         <Route path="/" element={<Layout />}>
//           <Route index element={<Landing />} />
            
//           {/* Add other nested routes here */}
//         </Route>
//       </Routes>
//     </Router>
//   );
// }


import './App.css';
import { HashRouter as Router, Routes, Route } from "react-router-dom";
import Layout from './sections/Layout';
import Landing from './pages/Landing';

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Landing />} />
          {/* Add other nested routes here */}
        </Route>
      </Routes>
    </Router>
  );
}

