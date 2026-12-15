import { LocationStore } from '@app/data/store/Location.store';
import { Component, JSX, useLocation } from '@config/solidjs';

export const Link: Component<{
  href: string;
  parent?: string;
  /** a class string, or `{ name: boolean }` / arrays of them */
  class?: JSX.HTMLAttributes<HTMLAnchorElement>['class'];
  toggle?: boolean;
}> = (props) => {
  const { navigate } = LocationStore;
  // the router's location: the server knows it too, so the server HTML
  // already carries `active` (LocationStore is filled only in the browser)
  const location = useLocation();

  const handleClick = async (e: MouseEvent, href: string) => {
    e.preventDefault();
    if (location.pathname === href) {
      navigate(props.parent || '/!', { replace: true });
    }
    setTimeout(() => navigate(href, { replace: false }), 0);
    return false;
  };

  return (
    <a
      onClick={(e) =>
        handleClick(
          e,
          props.toggle && location.pathname === props.href && props.parent
            ? props.parent
            : props.href
        )
      }
      href={props.href}
      class={[props.class, { active: location.pathname === props.href }]}
    >
      {props.children}
    </a>
  );
};
