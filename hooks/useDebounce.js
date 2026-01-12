const { debounce } = require("lodash");
const { useRef, useMemo } = require("react");

export const useDebounce = (callback) => {
  const ref = useRef();

  ref.current = callback;

  const debouncedCallback = useMemo(() => {
    const func = () => {
      ref.current?.();
    };

    return debounce(func, 1000);
  }, []);

  return debouncedCallback;
};
