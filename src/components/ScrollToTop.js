import { useEffect } from "react";
import { useLocation } from "react-router-dom";

import publicPages from "../publicPages.json";

const ScrollToTop = () => {
    const location = useLocation();
    useEffect(() => {
        const path = location.pathname.replace(/\/$/, "") || "/";
        document.title = publicPages[path] || "HerAI";
        window.scrollTo(0, 0);
    }, [location]);

    return null;
};

export default ScrollToTop;
