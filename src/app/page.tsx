import Counter from "@/components/Counter";
import ProductCrud from "@/components/ProductCrud";
import Todo from "@/components/Todo";

export default function Home() {
  return (
    <div>
      <Counter />
      <Todo/>
      <ProductCrud/>
    </div>
  );
}
