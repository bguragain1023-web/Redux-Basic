import { useSelector } from "react-redux";

export const Display = () => {
  const { count } = useSelector((state) => state.counter);
  return <h1>{count}</h1>;
};
