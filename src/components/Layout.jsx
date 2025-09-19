import { Outlet } from "react-router";
import Header from "./Header";
import CTAction from "./CTAction";
import Footer from "./Footer";

const Layout = () => {
  return (
    <div className="flex flex-col">
      <Header />
      <main>
        <Outlet />
      </main>
      <CTAction />
      <Footer />
    </div>
  );
};

export default Layout;
