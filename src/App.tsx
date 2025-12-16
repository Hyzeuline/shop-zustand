import { Header } from "./Components/Header";
import { Products } from "./Components/Products";
import cn from "./utils/cn";
import { useStore } from "./zustand-features/store";

function App() {
  const theme = useStore(store => store.theme);

  return (
    <div
      className={cn({
        "bg-white text-black": theme === "white",
        "bg-black text-white": theme === "black",
      })}
    >
      <Header />
      <Products />
    </div>
  );
}

export default App;
