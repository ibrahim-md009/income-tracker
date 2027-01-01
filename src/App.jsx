import { useEffect } from "react";
import { Routes, Route, Outlet, Navigate } from "react-router-dom";

import Landing from "./pages/landing";
import Signup from "./pages/auth/Signup";
import Login from "./pages/auth/Login";

import { auth } from "./firebase/firebase";
import { onAuthStateChanged } from "firebase/auth";
import { useAuth } from "./store/useAuth";

import { useLoadData } from "./hooks/useLoadData";
import { useAppearance } from "./hooks/useAppearance";
import { useSendNotification } from "./hooks/useSendNotifications";

import SideBar from "./components/layout/SideBar";
import Home from "./pages/app/home";
import Transactions from "./pages/app/transactions";
import Categories from "./pages/app/categories";
import Reports from "./pages/app/reports";
import Settings from "./pages/app/settings";

import { Toaster } from "sonner";

const AppLayout = () => {
  useSendNotification();

  return (
    <>
      <SideBar />
      <Outlet />
    </>
  );
};

const App = () => {
  const user = useAuth((a) => a.user);
  const isAuthReady = useAuth((a) => a.isAuthReady);
  const setUser = useAuth((a) => a.setUser);

  useEffect(() => {
    const unSub = onAuthStateChanged(auth, (user) => {
      setUser(user);
    });
    return unSub;
  }, [setUser]);

  useLoadData();
  useAppearance();

  if (!isAuthReady) return null;

  return (
    <>
      <Routes>
        {user ? (
          <>
            <Route element={<AppLayout />}>
              <Route path="/home" element={<Home />} />
              <Route path="categories" element={<Categories />} />
              <Route path="settings/*" element={<Settings />} />
              <Route path="transactions" element={<Transactions />} />
              <Route path="reports" element={<Reports />} />
            </Route>
            <Route path="*" element={<Navigate to="/home" replace />} />
          </>
        ) : (
          <>
            <Route path="/" element={<Landing />} />
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </>
        )}
      </Routes>
      <Toaster position="top-center" duration={1000} closeButton richColors dir="rtl" />
    </>
  );
};
export default App;
