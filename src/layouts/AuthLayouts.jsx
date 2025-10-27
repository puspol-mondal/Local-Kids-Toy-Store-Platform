import React from "react";
import { Outlet } from "react-router";
import Header from "../components/Header";

const AuthLayouts = () => {
  return (
    <>
      <Header />
      <Outlet></Outlet>
    </>
  );
};

export default AuthLayouts;
