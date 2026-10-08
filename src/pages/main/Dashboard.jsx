import React from "react";

import Sidebar from "../../components/Sidebar";
import PageHeader from "../../components/PageHeader";
import Container from "../../components/Container";
import { Footer } from "../../components/Footer";

function Dashboard() {
  return (
    <>
      <Sidebar />
      <Container>
        <div className="flex-1 p-6">
          <PageHeader
            title="Dashboard"
            description="Welcome to your dashboard"
          />

          <div className="rounded-lg border bg-white p-6">
            <p className="text-gray-600">DASHBOARD TEST</p>
          </div>
        </div>

        <Footer />
      </Container> 
    </>
  );
}

export default Dashboard;