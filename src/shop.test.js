import { screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { fetchCatalog, fetchProduct } from "./Services/api";
import { catalog, renderAt, seed } from "./testUtils";

jest.mock("./Services/api", () => ({
  fetchCatalog: jest.fn(),
  fetchProduct: jest.fn(),
}));

beforeEach(() => {
  localStorage.clear();
  window.scrollTo = jest.fn();
  fetchCatalog.mockResolvedValue(catalog);
});

const titles = () =>
  screen.getAllByRole("heading", { level: 3 }).map((node) => node.textContent);

const summary = () =>
  screen.getByRole("region", { name: "Order Summary" });

const line = (product, quantity) => ({ ...product, quantity });

describe("browsing", () => {
  test("search, category and sort combine", async () => {
    renderAt("/products");
    await screen.findByText("4 products");

    userEvent.type(screen.getByLabelText("Search products"), "air");
    expect(titles()).toEqual(["Air Laptop", "Air Trainers"]);

    userEvent.selectOptions(screen.getByLabelText("Sort products"), "price-asc");
    expect(titles()).toEqual(["Air Trainers", "Air Laptop"]);

    userEvent.click(screen.getByRole("button", { name: "Laptops" }));
    expect(titles()).toEqual(["Air Laptop"]);
    expect(window.location.search).toBe("?q=air&sort=price-asc&category=laptops");
  });

  test("filters by category slug from the URL", async () => {
    renderAt("/products?category=mens-shirts");
    await screen.findByText("1 product");
    expect(titles()).toEqual(["Check Shirt"]);
  });

  test("the mens page only lists mens products and categories", async () => {
    renderAt("/mens");
    await screen.findByText("2 products");
    expect(titles()).toEqual(["Check Shirt", "Air Trainers"]);
    expect(screen.queryByRole("button", { name: "Laptops" })).toBeNull();
  });

  test("a failed load can be retried", async () => {
    fetchCatalog.mockRejectedValueOnce(new Error("offline"));
    renderAt("/products");
    userEvent.click(await screen.findByRole("button", { name: "Try again" }));
    expect(await screen.findByText("4 products")).toBeInTheDocument();
  });

  test("an unknown product shows the not-found page", async () => {
    fetchProduct.mockRejectedValue({ response: { status: 404 } });
    renderAt("/products/999");
    expect(await screen.findByText("Page not found")).toBeInTheDocument();
  });

  test("moving between pages works when scrollTo returns a promise", async () => {
    window.scrollTo = jest.fn(() => Promise.resolve()); // newer Chrome versions
    renderAt("/");
    userEvent.click(screen.getByRole("link", { name: "Shop now" }));
    expect(await screen.findByText("4 products")).toBeInTheDocument();
    expect(window.scrollTo).toHaveBeenCalledTimes(2);
  });

  test("the old /womens address redirects to About", async () => {
    renderAt("/womens");
    expect(await screen.findByRole("heading", { name: "About Us" })).toBeInTheDocument();
    expect(window.location.pathname).toBe("/about");
  });
});

describe("cart", () => {
  test("adding stops at the available stock", async () => {
    renderAt("/products?q=air");
    await screen.findByText("2 products");
    const card = screen.getByRole("article", { name: "Air Laptop" });
    const button = within(card).getByRole("button");

    userEvent.click(button);
    userEvent.click(button);
    expect(button).toBeDisabled();
    expect(screen.getByRole("link", { name: "Cart, 2 items" })).toBeInTheDocument();

    const soldOut = screen.getByRole("article", { name: "Air Trainers" });
    expect(within(soldOut).getByRole("button")).toHaveTextContent("Out of stock");
  });

  test("plus increases, minus decreases, and the promo discount follows", async () => {
    seed({ cart: { items: [line(catalog.products[0], 1)], promoCode: "" } });
    renderAt("/cartItems");
    userEvent.type(await screen.findByLabelText("Promo code"), "sunday50");
    userEvent.click(screen.getByRole("button", { name: "Apply" }));
    expect(summary()).toHaveTextContent("Total₹475.00");

    userEvent.click(screen.getByRole("button", { name: /Increase quantity/ }));
    expect(summary()).toHaveTextContent("Total₹925.00");

    userEvent.click(screen.getByRole("button", { name: /Decrease quantity/ }));
    expect(summary()).toHaveTextContent("Total₹475.00");
  });

  test("rejects an unknown promo code", async () => {
    seed({ cart: { items: [line(catalog.products[0], 1)], promoCode: "" } });
    renderAt("/cartItems");
    userEvent.type(await screen.findByLabelText("Promo code"), "toString");
    userEvent.click(screen.getByRole("button", { name: "Apply" }));
    expect(screen.getByText("That code isn't valid.")).toBeInTheDocument();
    expect(summary()).toHaveTextContent("Total₹925.00");
  });

  test("the cart survives a reload and can be emptied", async () => {
    seed({ cart: { items: [line(catalog.products[2], 2)], promoCode: "" } });
    const { unmount } = renderAt("/cartItems");
    userEvent.click(await screen.findByRole("button", { name: /Increase/ }));
    unmount();

    renderAt("/cartItems");
    expect(await screen.findByRole("link", { name: "Cart, 3 items" })).toBeInTheDocument();
    userEvent.click(await screen.findByRole("button", { name: "Remove Check Shirt" }));
    expect(screen.getByText("Your cart is empty")).toBeInTheDocument();
  });

  test("malformed saved data does not crash the app", async () => {
    localStorage.setItem("cart", "{not json");
    localStorage.setItem("user", "{not json");
    localStorage.setItem("isLoggedIn", "true");
    renderAt("/profile");
    await waitFor(() => expect(window.location.pathname).toBe("/signin"));
  });
});
