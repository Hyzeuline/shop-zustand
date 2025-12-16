import { useStore } from "../zustand-features/store";

export const Header = () => {
  const { switch_theme } = useStore(store => store);
  return <button onClick={() => switch_theme()}>Dark/Light mode</button>;
};
