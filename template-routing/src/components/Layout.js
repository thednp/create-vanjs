import Nav from "./Nav";

/** @param {{ children: import("vanjs-core").ChildDom[] }} props */
const Layout = ({ children }) => {
  return [Nav(), ...children];
};

export default Layout;
