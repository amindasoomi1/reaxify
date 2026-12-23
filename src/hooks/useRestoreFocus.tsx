import { ToggleEventProps } from "@/types";
import { RefObject, useRef } from "react";

export default function useRestoreFocus<T extends HTMLElement>(
  ref: RefObject<T | null>,
  events: Partial<ToggleEventProps>,
) {
  const activeElRef = useRef<HTMLElement | null>(null);

  const handleEnter = () => {
    const active = document.activeElement;
    activeElRef.current =
      active instanceof HTMLElement && active !== document.body ? active : null;
    console.log(activeElRef.current);

    ref.current?.focus();
    events.onEnter?.();
  };
  const handleExit = () => {
    console.log(activeElRef.current);
    const isConnected = activeElRef.current?.isConnected;
    if (isConnected) activeElRef.current?.focus();
    activeElRef.current = null;
    events.onExit?.();
  };

  return {
    tabIndex: -1 as const,
    onEnter: handleEnter,
    onEntering: events.onEntering,
    onEntered: events.onEntered,
    onExit: handleExit,
    onExiting: events.onExiting,
    onExited: events.onExited,
  };
}
