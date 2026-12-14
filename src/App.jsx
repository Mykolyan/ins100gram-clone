import Feed from "./pages/Feed.jsx";
import Profile from "./pages/Profile.jsx";
import { Link, Routes, Route } from "react-router-dom";

function App() {
 return (
    <div>
        <nav>
            <Link to="/">Feed</Link>
            <Link to='/profile'>Profile</Link>
        </nav>

        <Routes>
            <Route path='/' element={<Feed/>} />
            <Route path='/profile' element={<Profile/>} />
        </Routes>
    </div>

     )
}

export default App;
