import axios from "axios";

const api = axios.create({
  baseURL: "https://dummyjson.com",
  timeout: 15000,
});

const HIDDEN_CATEGORIES = ["skin-care", "groceries", "vehicle", "motorcycle"];
const LIST_FIELDS =
  "title,brand,category,price,rating,stock,thumbnail,description";

// The catalogue is under 200 items, so it is fetched once and then filtered
// and sorted in the browser. A failed request is not cached.
let catalogRequest = null;

export function fetchCatalog() {
  if (!catalogRequest) {
    catalogRequest = Promise.all([
      api.get("/products", { params: { limit: 0, select: LIST_FIELDS } }),
      api.get("/products/categories"),
    ])
      .then(([products, categories]) => ({
        products: products.data.products.filter(
          (item) => !HIDDEN_CATEGORIES.includes(item.category)
        ),
        categories: categories.data.filter(
          (item) => !HIDDEN_CATEGORIES.includes(item.slug)
        ),
      }))
      .catch((error) => {
        catalogRequest = null;
        throw error;
      });
  }
  return catalogRequest;
}

export async function fetchProduct(id) {
  const response = await api.get(`/products/${encodeURIComponent(id)}`);
  return response.data;
}
