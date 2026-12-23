import { asComponent, cn, getAnchorPointer } from "@/helpers";
import { useClasses, usePreventableClose, useRestoreFocus } from "@/hooks";
import {
  ChildrenProps,
  ComponentPropsWithAs,
  ToggleEventProps,
  ToggleProps,
} from "@/types";
import { TransitionClasses } from "@/types/internal";
import {
  createContext,
  ElementType,
  MouseEvent,
  useCallback,
  useContext,
  useEffect,
  useImperativeHandle,
  useRef,
} from "react";
import { Transition, TransitionStatus } from "react-transition-group";
import { twMerge } from "tailwind-merge";
import Button from "../Button";
import Portal from "../Portal";

type Position = { left: number; top: number; right: number };
type MenuProps = {
  anchorEl?: HTMLElement | null;
  anchorPointer?: boolean;
  closeOnClick?: boolean;
  preventClose?: boolean;
  duration?: number;
} & Partial<ToggleEventProps> &
  Partial<ToggleProps>;
type MenuItemProps = {
  closeOnClick?: boolean;
};

type MenuContextType = {
  transitionState: TransitionStatus;
  closeOnClick: boolean;
  preventClose: boolean;
  dismiss: () => void;
  anchorPointer: boolean;
} & Partial<ToggleProps>;

const MenuContext = createContext<MenuContextType>({
  open: false,
  onClose: () => {},
  transitionState: "unmounted",
  closeOnClick: false,
  preventClose: false,
  dismiss: () => {},
  anchorPointer: false,
});

function Menu<E extends ElementType = "ul">({
  as,
  ref,
  open = false,
  duration = 300,
  onClose,
  onEnter,
  onEntering,
  onEntered,
  onExit,
  onExiting,
  onExited,
  closeOnClick = false,
  preventClose = false,
  anchorEl = null,
  anchorPointer = false,
  className,
  children,
  ...props
}: ComponentPropsWithAs<E, MenuProps>) {
  const classes = useClasses((c) => c.menu.base);
  const offset = 16;
  const menuRef = useRef<HTMLUListElement | null>(null);
  const { tabIndex, ...transitionEvents } = useRestoreFocus(menuRef, open, {
    onEnter,
    onEntering,
    onEntered,
    onExit,
    onExiting,
    onExited,
  });
  const positionRef = useRef<Position>({
    left: offset,
    right: offset,
    top: offset,
  });

  const transitionClasses: TransitionClasses = {
    entering: "scale-100 opacity-100",
    entered: "scale-100 opacity-100",
    exiting: "scale-90 opacity-0",
    exited: "scale-90 opacity-0",
    unmounted: "",
  };

  const setPosition = useCallback((position: Position) => {
    positionRef.current = position;
  }, []);
  const setPositionProperty = useCallback((position: Position) => {
    menuRef.current?.style.setProperty("--left", `${position.left}px`);
    menuRef.current?.style.setProperty("--right", `${position.right}px`);
    menuRef.current?.style.setProperty("--top", `${position.top}px`);
  }, []);
  const positionHandler = useCallback(() => {
    if (!open) return;
    if (!anchorEl) return;

    const viewportWidth = window.innerWidth;
    const viewportHeight = window.innerHeight;
    const menuWidth = menuRef.current?.offsetWidth || 150;
    const menuHeight = menuRef.current?.offsetHeight || 200;

    let left: number;
    let right: number;
    let top: number;

    if (anchorPointer) {
      const point = getAnchorPointer(anchorEl);
      if (!point) return;
      left = point.x;
      right = viewportWidth - point.x;
      top = point.y;
    } else {
      const rect = anchorEl.getBoundingClientRect();
      left = rect.left;
      right = viewportWidth - rect.right;
      top = rect.bottom;
    }

    left = Math.min(Math.max(left, offset), viewportWidth - menuWidth - offset);
    right = Math.min(
      Math.max(right, offset),
      viewportWidth - menuWidth - offset,
    );
    top = Math.min(Math.max(top, offset), viewportHeight - menuHeight - offset);

    setPosition({ left, right, top });
    setPositionProperty({ left, right, top });
  }, [open, anchorEl, anchorPointer, setPosition, setPositionProperty]);
  const dismiss = usePreventableClose({ preventClose, open, onClose });

  useEffect(() => {
    positionHandler();
  }, [positionHandler, children]);
  useEffect(() => {
    const handleResize = () => {
      positionHandler();
    };
    window.addEventListener("scroll", handleResize);
    window.addEventListener("resize", handleResize);
    return () => {
      window.removeEventListener("scroll", handleResize);
      window.removeEventListener("resize", handleResize);
    };
  }, [positionHandler]);
  useImperativeHandle(ref, () => menuRef.current, []);
  const Component = asComponent(as, "div");
  return (
    <Portal>
      <Transition
        nodeRef={menuRef}
        in={open}
        timeout={duration}
        unmountOnExit
        mountOnEnter
        {...transitionEvents}
      >
        {(state) => (
          <MenuContext.Provider
            value={{
              open,
              onClose,
              dismiss,
              transitionState: state,
              closeOnClick,
              preventClose,
              anchorPointer,
            }}
          >
            <Container>
              <Backdrop />
              <Component
                ref={menuRef}
                data-open={open}
                role="menu"
                data-name="menu"
                tabIndex={tabIndex}
                style={{ transitionDuration: `${duration}ms` }}
                className={twMerge(
                  "w-fit min-w-52 bg-white shadow-lg rounded py-2 transition-[scale,opacity] absolute top-(--top) left-(--left) right-auto origin-top-left rtl:left-auto rtl:right-(--right) rtl:origin-top-right focus-visible:outline-none",
                  classes,
                  transitionClasses[state],
                  className,
                )}
                {...props}
              >
                {children}
              </Component>
            </Container>
          </MenuContext.Provider>
        )}
      </Transition>
    </Portal>
  );
}
function Container({ children }: ChildrenProps) {
  const { transitionState } = useContext(MenuContext);
  const classes: TransitionClasses = {
    entering: "active pointer-events-auto",
    entered: "active pointer-events-auto",
    exiting: "pointer-events-none",
    exited: "pointer-events-none",
    unmounted: "",
  };
  return (
    <div
      data-name="menu-container"
      className={twMerge(
        "fixed inset-0 size-full flex flex-col bg-transparent transition-opacity overflow-hidden z-10",
        classes[transitionState],
      )}
    >
      {children}
    </div>
  );
}
function Backdrop() {
  const { dismiss, preventClose, anchorPointer } = useContext(MenuContext);
  const handleContextMenu = (e: MouseEvent<HTMLDivElement>) => {
    if (anchorPointer) e.preventDefault();
  };
  return (
    <div
      data-name="menu-backdrop"
      className={cn(
        "w-full flex-1 opacity-0 cursor-default lg:absolute lg:size-full lg:inset-0",
        preventClose && "[&:active~*]:scale-95",
      )}
      onContextMenu={handleContextMenu}
      onClick={dismiss}
    ></div>
  );
}
function MenuItem<E extends ElementType = "button">({
  as,
  closeOnClick: itemCloseOnClick,
  className,
  children,
  onClick,
  ...props
}: ComponentPropsWithAs<E, MenuItemProps>) {
  const classes = useClasses((c) => c.menu.item.base);
  const { closeOnClick: menuCloseOnClick, onClose } = useContext(MenuContext);
  const closeOnClick = itemCloseOnClick ?? menuCloseOnClick;
  const handleClick = (e: MouseEvent<E>) => {
    closeOnClick && onClose?.();
    onClick?.(e);
  };
  return (
    <Button
      as={(as as ElementType) ?? "button"}
      color="light"
      variant="text"
      role="menuitem"
      data-name="menu-item"
      className={twMerge(
        "w-full flex items-center justify-start align-middle px-4 py-1.5 bg-transparent text-base font-normal rounded-none whitespace-nowrap transition-colors hover:bg-dark/5",
        classes,
        className,
      )}
      onClick={handleClick as typeof onClick}
      tabIndex={0}
      {...props}
    >
      {children}
    </Button>
  );
}

Menu.Item = MenuItem;

export default Menu;
