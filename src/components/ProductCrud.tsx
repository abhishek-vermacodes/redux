"use client";

import { useEffect, useState } from "react";
import {
  fetchProducts,
  //   addProduct,
  //   updateProduct,
  //   deleteProduct,
} from "@/redux/productSlice";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";

export default function ProductCrud() {
  const dispatch = useAppDispatch();
  const { items, loading } = useAppSelector((state) => state.products);

  const [title, setTitle] = useState("");

  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  return (
    <div>
      <h2>Product CRUD</h2>

      {/* CREATE */}
      <input
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Product name"
      />
      <button
      //   onClick={() => dispatch(addProduct({ title, price: 100 }))}
      >
        Add
      </button>

      {loading && <p>Loading...</p>}

      {/* READ */}
      {items.map((p) => (
        <div key={p.id}>
          {p.title}

          {/* UPDATE */}
          <button

          // onClick={() => dispatch(updateProduct({ ...p, title: "Updated" }))}
          >
            Edit
          </button>

          {/* DELETE */}
          <button
          //   onClick={() => dispatch(deleteProduct(p.id))}
          >
            Delete
          </button>
        </div>
      ))}
    </div>
  );
}
