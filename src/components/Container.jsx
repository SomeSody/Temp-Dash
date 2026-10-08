import React from "react";

function Container({ children }) {
  return (
    <main className="ml-64 flex min-h-screen flex-col bg-gray-50">
        {children}
    </main>
  );
}

export default Container;