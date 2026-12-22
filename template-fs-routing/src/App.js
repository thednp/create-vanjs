import van from "vanjs-core";
import { Router } from "@vanjs/router";
import "./App.css";

export const App = () => {
  return Router();
};

const root = /** @type {HTMLElement} */ (document.getElementById("app"));

van.add(root, App());
