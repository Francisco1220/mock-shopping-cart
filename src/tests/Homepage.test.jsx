import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import Homepage from "../Components/Homepage/Homepage";
import { MemoryRouter, RouterProvider, createMemoryRouter } from 'react-router-dom';
import userEvent from '@testing-library/user-event';
import routes from "../routes.jsx";

describe("Homepage component", () => {

    it("renders button", () => {
        render(
          <MemoryRouter>
              <Homepage />
          </MemoryRouter>
        );

        expect(screen.getByRole("button", {name: "Shop"})).toBeInTheDocument();
        
    });

    it("renders header text", () => {
        render(
          <MemoryRouter>
              <Homepage />
          </MemoryRouter>
        );
        expect(screen.getByText(/TheFakeStore/i)).toBeInTheDocument();
      });

      it("navigates to shop when button clicked", async () => {

        const router = createMemoryRouter(routes, {
            initialEntries: ["/"],
          });
        
        render(<RouterProvider router={router} />);

        await userEvent.click(screen.getByRole("button", {name: "Shop"}));

        expect(screen.getByTestId("cart-icon")).toBeInTheDocument();

        expect(screen.getAllByTestId("card-item")).toHaveLength(20);

      });
  });