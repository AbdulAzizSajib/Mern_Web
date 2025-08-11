import React from "react";
import { Outlet } from "react-router-dom";
import Header from "../Components/Header/Header";

export default function Root() {
  return (
    <div>
      <Header />
      <div className="container mx-auto min-h-screen">
        <Outlet />
      </div>
      <p>This is Footer</p>
    </div>
  );
}
