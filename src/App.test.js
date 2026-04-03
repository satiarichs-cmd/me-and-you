// src/App.test.js
import { render, screen } from "@testing-library/react";
import { BrowserRouter } from "react-router-dom";
import App from "./App";

test("renders navbar and home link", () => {
  render(
    <BrowserRouter>
      <App />
    </BrowserRouter>
  );

  // check navbar text
  const homeElement = screen.getByText(/Home/i);
  expect(homeElement).toBeInTheDocument();
});