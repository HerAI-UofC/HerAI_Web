import "./App.css";
import { HashRouter as Router, Route, Routes } from "react-router-dom";
import Navbar from "./components/Navbar/Navbar.js";
import Footer from "./components/Footer/Footer.js";
import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Login from "./pages/Login";
import GetStarted from "./pages/getStarted";
import Questions from "./pages/Questions";
import Events from "./pages/Events.js";
import Event from "./pages/Event.js";
import StudyPlan from "./pages/studyPlan.js";
import EventsRevamp from "./pages/EventsRevamp.js";
import Workshops from "./pages/Workshops"; 
import ScrollToTop from "./components/ScrollToTop.js";
import Profile from "./pages/Profile.js";
import SpotlightSeries from "./pages/SpotlightSeries.js";
import SpotlightStory from "./pages/SpotlightStory.js";

function App() {
    return (
        <Router>
            <ScrollToTop />
            <Navbar />
            <Routes>
                <Route path="/" exact Component={Home} />
                <Route path="/about" Component={About} />
                <Route path="/contact" Component={Contact} />
                <Route path="/events" Component={Events} />
                <Route path="/workshops" Component={Workshops} /> 
                <Route path="/login" Component={Login} />
                <Route path="/events/:eventTitle" Component={Event} />
                <Route path="/profile" Component={Profile} />
                <Route path="/getStarted" Component={GetStarted} />
                <Route path="/studyPlan" Component={StudyPlan} />
                <Route path="/Questions" Component={Questions} />
                <Route path="/EventsRevamp" Component={EventsRevamp} />
                <Route path="/SpotlightSeries" Component={SpotlightSeries} />
                <Route path="/spotlight/:slug" Component={SpotlightStory} />
            </Routes>
            <Footer />
        </Router>
    );
}

export default App;
