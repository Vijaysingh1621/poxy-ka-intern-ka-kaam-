import React from "react";
import { SignInCard } from "./pages/sign-in";
import { SignUpCard } from "./pages/sign-up";
import { DashboardMobile } from "./pages/DashboardMobile";
import { DashboardDesktop } from "./pages/DashboardDesktop";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

import { getNotes, createNote, deleteNote } from "./lib/api";

function Dashboard() {
  const [isMobile, setIsMobile] = React.useState(window.innerWidth < 768);
  const [notes, setNotes] = React.useState<
    { _id: string; title: string; content?: string }[]
  >([]);
  const [user, setUser] = React.useState<{ name: string; email: string }>({
    name: "",
    email: "",
  });
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState<string | null>(null);

  React.useEffect(() => {
    const onResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  React.useEffect(() => {
    async function fetchData() {
      setLoading(true);
      setError(null);
      try {
        const notesRes = await getNotes();
        setNotes(notesRes);
        // Try to get user info from token (decode) or backend if available
        // For now, fallback to localStorage or empty
        const token = localStorage.getItem("token");
        let userObj = { name: "", email: "" };
        // Prefer user info from localStorage if available
        const storedUser = localStorage.getItem("user");
        if (storedUser) {
          try {
            userObj = { ...userObj, ...JSON.parse(storedUser) };
          } catch {}
        }
        setUser((prev) => ({ ...prev, ...userObj }));
      } catch (err: any) {
        setError(err?.message || "Failed to load notes");
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, []);

  const handleCreateNote = async (title: string, content: string) => {
    try {
      const note = await createNote({ title, content });
      setNotes((prev) => [note, ...prev]);
    } catch (err: any) {
      setError(err?.message || "Failed to create note");
    }
  };

  const handleDeleteNote = async (id: string) => {
    try {
      await deleteNote(id);
      setNotes((prev) => prev.filter((n) => n._id !== id));
    } catch (err: any) {
      setError(err?.message || "Failed to delete note");
    }
  };

  if (loading)
    return (
      <div className="flex justify-center items-center min-h-screen">
        Loading...
      </div>
    );
  if (error)
    return (
      <div className="flex justify-center items-center min-h-screen text-red-600">
        {error}
      </div>
    );

  return isMobile ? (
    <DashboardMobile
      user={user}
      notes={notes}
      onCreateNote={handleCreateNote}
      onDeleteNote={handleDeleteNote}
    />
  ) : (
    <DashboardDesktop
      user={user}
      notes={notes}
      onCreateNote={handleCreateNote}
      onDeleteNote={handleDeleteNote}
    />
  );
}

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/sign-in" element={<SignInCard />} />
        <Route path="/sign-up" element={<SignUpCard />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="*" element={<Navigate to="/sign-in" replace />} />
      </Routes>
    </Router>
  );
}
