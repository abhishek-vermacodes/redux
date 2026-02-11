"use client"

import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { fetchTodos } from "@/redux/todoSlice";
import { useEffect } from "react";

export default function Todo() {
  const dispatch = useAppDispatch();
  const { items, status } = useAppSelector((state) => state.todos);

  useEffect(() => {
    dispatch(fetchTodos());
  }, [dispatch]);
  return (
    <div>
      <h2>Todos</h2>
      {status === "loading" && <p>Loading...</p>}
      {items.map((todo) => (
        <p key={todo.id}>{todo.title}</p>
      ))}
    </div>
  );
}
