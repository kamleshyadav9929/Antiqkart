import { ReactNode } from "react";

const Layout = ({ children }: { children: ReactNode }) => {
  return <div className="w-full px-3 sm:px-5 lg:px-6">{children}</div>;
};

export default Layout;
