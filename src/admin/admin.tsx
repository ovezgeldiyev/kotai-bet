import { Route, Routes, useLocation } from "react-router-dom";
import Home from "./pages/home/home";
import { Header } from "@/components/header";
import { Sidebar } from "@/components/sidebar";
import Administrative from "./pages/administrative/administrative";
import ResolveEvents from "./pages/resolve-events/resolve-events";
import CreateEvent from "./pages/create-event/create-event";
import EditSport from "./pages/edit-sport/edit-sport";
import EditPolitica from "./pages/edit-politica/edit-politica";
import EditEvent from "./pages/edit-event/edit-event";
import EditCategory from "./pages/edit-category/edit-category";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
const MotionPage = ({ children }: { children: React.ReactNode }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -20 }}
    transition={{ duration: 0.3, ease: "easeInOut" }}
    className="min-h-screen"
  >
    {children}
  </motion.div>
);
const Admin = () => {
  const [menu, setMenu] = useState<boolean>(false);
  const location = useLocation();
  useEffect(() => {
    window.scroll(0, 0);
    setMenu(false);
  }, [location]);
  useEffect(() => {
    if (menu) {
      document.body.classList.add("active");
    } else {
      document.body.classList.remove("active");
    }
  }, [menu]);
  useEffect(() => {
    window.scrollTo(0, 0);
    setMenu(false);
    document.body.classList.remove("active");
  }, [location]);
  return (
    <>
      <Header menu={menu} setMenu={setMenu} />
      <Sidebar menu={menu} setMenu={setMenu} />
      <main className="main">
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            <Route
              path="/home"
              element={
                <MotionPage>
                  <Home />
                </MotionPage>
              }
            />
            <Route
              path="/administrative"
              element={
                <MotionPage>
                  <Administrative />
                </MotionPage>
              }
            />
            <Route
              path="/resolve-events"
              element={
                <MotionPage>
                  <ResolveEvents />
                </MotionPage>
              }
            />
            <Route
              path="/create-event"
              element={
                <MotionPage>
                  <CreateEvent />
                </MotionPage>
              }
            />
            <Route
              path="/edit-sport"
              element={
                <MotionPage>
                  <EditSport />
                </MotionPage>
              }
            />
            <Route
              path="/edit-politica"
              element={
                <MotionPage>
                  <EditPolitica />
                </MotionPage>
              }
            />
            <Route
              path="/edit-event"
              element={
                <MotionPage>
                  <EditEvent />
                </MotionPage>
              }
            />
            <Route
              path="/edit-category"
              element={
                <MotionPage>
                  <EditCategory />
                </MotionPage>
              }
            />
          </Routes>
        </AnimatePresence>
      </main>
    </>
  );
};

export default Admin;
