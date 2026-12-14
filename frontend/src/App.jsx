import { useState } from "react";

import Sidebar from "./layout/Sidebar";
import Topbar from "./layout/Topbar";

import Dashboard from "./pages/Dashboard";
import MyLibrary from "./pages/MyLibrary";
import AIChat from "./pages/AIChat";
import DocumentWorkspace from "./pages/DocumentWorkspace";
import Settings from "./pages/Settings";
import HelpSupport from "./pages/HelpSupport";
import Profile from "./pages/Profile";

function App() {
  const [activePage, setActivePage] = useState("Dashboard");
  const [selectedDocument, setSelectedDocument] = useState(null);

  // Handle page navigation
  const handleNavigate = (page) => {
    setSelectedDocument(null);
    setActivePage(page);
  };

  return (
    <div className="min-h-screen bg-background text-text">

      {/* Sidebar */}
      <Sidebar
        activePage={activePage}
        setActivePage={handleNavigate}
      />

      {/* Main Content */}
      <main className="min-h-screen md:ml-64">

        {/* Top Navigation */}
        <Topbar setActivePage={setActivePage} />

        <div className="p-6 md:p-8">

          {/* Document Workspace */}
          {selectedDocument ? (

            <DocumentWorkspace
              document={selectedDocument}
              onBack={() => setSelectedDocument(null)}
            />

          ) : (

            <>
              {/* Dashboard */}
              {activePage === "Dashboard" && (
                <Dashboard
                  onNavigate={handleNavigate}
                  onUpload={() => handleNavigate("My Library")}
                />
              )}

              {/* My Library */}
              {activePage === "My Library" && (
                <MyLibrary
                  onOpenDocument={setSelectedDocument}
                />
              )}

              {/* AI Chat */}
              {activePage === "AI Chat" && (
                <AIChat />
              )}

              {/* Settings */}
              {activePage === "Settings" && (
               <Settings />
              )}

              {activePage === "Help & Support" && (
               <HelpSupport />)}

              {activePage === "Profile" && <Profile />}

            </>
          )}

        </div>

      </main>

    </div>
  );
}

export default App;