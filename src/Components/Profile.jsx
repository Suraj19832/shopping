import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import useForm from "../hooks/useForm";
import FormField from "./FormField";
import CategoryTile from "./CategoryTile";
import { getOrders } from "../utils/orders";
import { formatPrice } from "../utils/format";

const popularCategories = [
  { title: "Bags", category: "womens-bags", image: "1536588975365-208954f69347" },
  { title: "Smartphones", category: "smartphones", image: "1501808503570-36559610f95e" },
  { title: "Fragrances", category: "fragrances", image: "1523293182086-7651a899d37f" },
  { title: "Watches", category: "mens-watches", image: "1542496658-e33a6d0d50f6" },
];

const EditProfile = ({ user, onDone }) => {
  const { updateProfile } = useAuth();
  const { fieldProps, handleSubmit } = useForm({
    firstName: user.firstName ?? "",
    lastName: user.lastName ?? "",
    phone: user.phone ?? "",
    address: user.address ?? "",
  });

  return (
    <form
      noValidate
      className="max-w-md space-y-4"
      onSubmit={handleSubmit((values) => {
        updateProfile(values);
        onDone();
      })}
    >
      <FormField label="First name" autoComplete="given-name" {...fieldProps("firstName")} />
      <FormField label="Last name" autoComplete="family-name" {...fieldProps("lastName")} />
      <FormField label="Phone" type="tel" autoComplete="tel" {...fieldProps("phone")} />
      <FormField label="Address" autoComplete="street-address" {...fieldProps("address")} />
      <div className="flex gap-3">
        <button type="submit" className="btn-primary">Save</button>
        <button type="button" className="btn-secondary" onClick={onDone}>
          Cancel
        </button>
      </div>
    </form>
  );
};

const Profile = () => {
  const { user, signOut } = useAuth();
  const [editing, setEditing] = useState(false);
  const orders = getOrders(user.email);
  const initials = `${user.firstName?.[0] ?? ""}${user.lastName?.[0] ?? ""}`;

  return (
    <div className="page">
      <div className="mb-8 flex flex-wrap items-center gap-4">
        <div
          aria-hidden="true"
          className="flex h-16 w-16 items-center justify-center rounded-full bg-orange-500 text-xl font-bold uppercase"
        >
          {initials}
        </div>
        <div className="min-w-0 flex-1">
          <h1 className="text-2xl font-bold">
            {user.firstName} {user.lastName}
          </h1>
          <p className="break-words text-gray-600">{user.email}</p>
        </div>
        <button type="button" className="btn-secondary" onClick={signOut}>
          Log Out
        </button>
      </div>

      <section className="mb-12">
        <h2 className="mb-4 text-xl font-bold">Your details</h2>
        {editing ? (
          <EditProfile user={user} onDone={() => setEditing(false)} />
        ) : (
          <>
            <dl className="mb-4 grid max-w-md grid-cols-[auto_1fr] gap-x-6 gap-y-2">
              <dt className="text-gray-600">Phone</dt>
              <dd>{user.phone || "Not added"}</dd>
              <dt className="text-gray-600">Address</dt>
              <dd>{user.address || "Not added"}</dd>
            </dl>
            <button
              type="button"
              className="btn-primary"
              onClick={() => setEditing(true)}
            >
              Edit Profile
            </button>
          </>
        )}
      </section>

      <section className="mb-12">
        <h2 className="mb-4 text-xl font-bold">Your orders</h2>
        {orders.length === 0 ? (
          <p className="text-gray-600">
            No orders yet.{" "}
            <Link to="/products" className="font-semibold text-black underline">
              Start shopping
            </Link>
          </p>
        ) : (
          <ul className="space-y-3">
            {orders.map((order) => (
              <li key={order.id} className="rounded-lg border border-gray-200 p-4">
                <div className="flex flex-wrap justify-between gap-2 font-semibold">
                  <span>Order {order.id}</span>
                  <span>{formatPrice(order.total)}</span>
                </div>
                <p className="mt-1 text-sm text-gray-600">
                  {new Date(order.placedAt).toLocaleDateString("en-IN", {
                    dateStyle: "medium",
                  })}
                  {" · "}
                  {order.items
                    .map((item) => `${item.title} × ${item.quantity}`)
                    .join(", ")}
                </p>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section>
        <h2 className="mb-4 text-xl font-bold">Popular categories</h2>
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {popularCategories.map((item) => (
            <CategoryTile key={item.category} {...item} />
          ))}
        </div>
      </section>
    </div>
  );
};

export default Profile;
