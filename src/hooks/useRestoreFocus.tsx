import { ToggleEventProps } from "@/types";
import { RefObject } from "react";

export default function useRestoreFocus<T extends HTMLElement>(
  ref: RefObject<T | null>,
  open: boolean,
  events: Partial<ToggleEventProps>,
) {
  void ref;
  void open;
  // const activeElRef = useRef<HTMLElement | null>(null);
  // const wasOpenRef = useRef(false);

  // if (open && !wasOpenRef.current) {
  //   const active = isServer() ? null : document.activeElement;
  //   activeElRef.current =
  //     active instanceof HTMLElement && active !== document.body ? active : null;
  // }
  // wasOpenRef.current = open;

  // const handleEnter = () => {
  //   const node = ref.current;
  //   if (!node?.contains(document.activeElement)) node?.focus();
  //   events.onEnter?.();
  // };

  // const handleExit = () => {
  //   const target = activeElRef.current;
  //   const active = document.activeElement;
  //   const canRestore =
  //     !active || active === document.body || !!ref.current?.contains(active);

  //   if (canRestore && target?.isConnected) target.focus();
  //   activeElRef.current = null;
  //   events.onExit?.();
  // };

  return {
    tabIndex: -1 as const,
    // onEnter: handleEnter,
    onEnter: events.onEnter,
    onEntering: events.onEntering,
    onEntered: events.onEntered,
    // onExit: handleExit,
    onExit: events.onExit,
    onExiting: events.onExiting,
    onExited: events.onExited,
  };
}
