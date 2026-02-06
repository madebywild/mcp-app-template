// Must be imported first to ensure Tailwind layers and style foundations are defined before any potential component styles
import type { PropsWithChildren } from "react";
import "./index.css";

/**
 * This component *has to be* used as the root component for every widget,
 * as it imports all styles.
 */
export function Widget({ children }: PropsWithChildren) {
  return children;
}
