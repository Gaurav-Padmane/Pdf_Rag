import { useEffect, useState } from "react";

import Sidebar from "./layout/Sidebar";
import Topbar from "./layout/Topbar";

import Dashboard from "./pages/Dashboard";
import MyLibrary from "./pages/MyLibrary";
import AIChat from "./pages/AIChat";
import DocumentWorkspace from "./pages/DocumentWorkspace";
import Settings from "./pages/Settings";
import HelpSupport from "./pages/HelpSupport";
import Profile from "./pages/Profile";

import { checkBackendHealth } from "./services/healthService";

function App() {
  const [activePage, setActivePage] = useState("Dashboard");
  const [selectedDocument, setSelectedDocument] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");

  // Backend connection check
  useEffect(() => {
    const testConnection = async () => {
      try {
        const result = await checkBackendHealth();
        console.log("Backend Connected:", result);
      } catch (error) {
        console.error("Backend Not Connected:", error);
      }
    };

    testConnection();
  }, []);

  // Handle navigation
  const handleNavigate = (page) => {
    setActivePage(page);
  };

  // Handle document selection
  const handleOpenDocument = (document) => {
    setSelectedDocument(document);
    setActivePage("Document Workspace");
  };

  // Handle Topbar search
  const handleSearch = (query) => {
    setSearchQuery(query);
    setActivePage("My Library");
  };

  // Return to My Library
  const handleBackToLibrary = () => {
    setActivePage("My Library");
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
        <Topbar
          setActivePage={handleNavigate}
          onSearch={handleSearch}
        />

        <div className="p-6 md:p-8">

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
              onOpenDocument={handleOpenDocument}
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
            />
          )}

          {/* Document Workspace */}
          {activePage === "Document Workspace" && (
            selectedDocument ? (
              <DocumentWorkspace
                document={selectedDocument}
                onBack={handleBackToLibrary}
              />
            ) : (
              <div className="rounded-2xl border border-border bg-white p-8 text-center">
                <h2 className="text-lg font-bold">
                  No document selected
                </h2>

                <p className="mt-2 text-sm text-muted">
                  Select a PDF from My Library to open the workspace.
                </p>

                <button
                  onClick={() => handleNavigate("My Library")}
                  className="mt-5 rounded-full bg-dark px-5 py-2.5 text-sm font-semibold text-white hover:bg-black"
                >
                  Open My Library
                </button>
              </div>
            )
          )}

          {/* AI Chat */}
          {activePage === "AI Chat" && (
            <AIChat document={selectedDocument} />
          )}

          {/* Settings */}
          {activePage === "Settings" && <Settings />}

          {/* Help & Support */}
          {activePage === "Help & Support" && <HelpSupport />}

          {/* Profile */}
          {activePage === "Profile" && <Profile />}

        </div>
      </main>
    </div>
  );
}

export default App;