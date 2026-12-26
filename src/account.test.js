import { screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { fetchCatalog } from "./Services/api";
import { account, catalog, renderAt, seed } from "./testUtils";

jest.mock("./Services/api", () => ({
  fetchCatalog: jest.fn(),
  fetchProduct: jest.fn(),
}));

beforeEach(() => {
  localStorage.clear();
  window.scrollTo = jest.fn();
  fetchCatalog.mockResolvedValue(catalog);
});

const fill = (label, value) => {
  const input = screen.getByLabelText(label);
  userEvent.clear(input);
  userEvent.type(input, value);
};
const press = (name) => userEvent.click(screen.getByRole("button", { name }));

test("sign up reports every invalid field and saves nothing", async () => {
  renderAt("/signup");
  await screen.findByLabelText("First name");
  press("Continue");
  expect(screen.getByText("Enter a valid email address")).toBeInTheDocument();
  expect(screen.getByLabelText("First name")).toHaveFocus();
  expect(localStorage.getItem("user")).toBeNull();
});

test("sign up, sign in, edit the profile, then log out", async () => {
  renderAt("/signup");
  await screen.findByLabelText("First name");
  fill("First name", account.firstName);
  fill("Last name", "O'Brien");
  fill("Phone", account.phone);
  fill("Email", account.email);
  fill("Password", account.password);
  press("Continue");

  await screen.findByText(/Account created/);
  fill("Email", account.email);
  fill("Password", "wrong-password");
  press("Sign In");
  expect(screen.getByRole("alert")).toHaveTextContent("don't match");

  fill("Password", account.password);
  press("Sign In");
  await screen.findByRole("heading", { name: "Asha O'Brien" });

  press("Edit Profile");
  fill("Address", "12 Lake Road");
  press("Save");
  expect(screen.getByText("12 Lake Road")).toBeInTheDocument();

  press("Log Out");
  await waitFor(() => expect(window.location.pathname).toBe("/signin"));
});

test("an existing saved session still works", async () => {
  seed({ user: account });
  localStorage.setItem("isLoggedIn", "true"); // how the old version stored it
  renderAt("/profile");
  expect(await screen.findByRole("heading", { name: "Asha Roy" })).toBeInTheDocument();
});

test("checkout asks for sign-in, then places the order and empties the cart", async () => {
  seed({
    user: account,
    cart: { items: [{ ...catalog.products[2], quantity: 2 }], promoCode: "SUNDAY50" },
  });
  renderAt("/checkout");
  await screen.findByRole("heading", { name: "Sign in" });
  fill("Email", account.email);
  fill("Password", account.password);
  press("Sign In");

  await screen.findByRole("heading", { name: "Checkout" });
  expect(screen.getByLabelText("Full name")).toHaveValue("Asha Roy");
  press("Place order");
  expect(screen.getByText("Enter a 6-digit PIN code")).toBeInTheDocument();

  fill("Address", "12 Lake Road");
  fill("City", "Purulia");
  fill("PIN code", "723101");
  press("Place order");
  await screen.findByRole("heading", { name: "Order placed" });
  expect(screen.getByRole("link", { name: "Cart, 0 items" })).toBeInTheDocument();

  userEvent.click(screen.getByRole("link", { name: "View orders" }));
  expect(await screen.findByText(/Check Shirt × 2/)).toBeInTheDocument();
  expect(screen.getByText("₹55.00")).toBeInTheDocument();
});
