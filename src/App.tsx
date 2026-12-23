import { useState } from "react"

import Sidebar from "./components/layout/Sidebar"

import WhatIsProgramming from
  "./lessons/WhatIsProgramming"

import "./App.css"

function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false)

  return (
    <div className="app-layout">
      <Sidebar
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      {sidebarOpen && (
        <button
          className="sidebar-overlay"
          onClick={() => setSidebarOpen(false)}
          aria-label="Close navigation"
        />
      )}

      <main className="main-content">
        <div className="top-navigation">
          <button
            className="mobile-navigation-button"
            onClick={() => setSidebarOpen(true)}
            aria-expanded={sidebarOpen}
          >
            ☰ Lessons
          </button>

          <div className="breadcrumbs">
            <span>Java Foundations</span>

            <span className="breadcrumb-separator">
              /
            </span>

            <span>Getting Started</span>
          </div>

          <div className="lesson-number">
            Lesson 01
          </div>
        </div>

        <WhatIsProgramming />
      </main>
    </div>
  )
}

export default App