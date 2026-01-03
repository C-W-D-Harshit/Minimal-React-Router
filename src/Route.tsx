import { useRouter } from "./Router";

interface RouteProps {
  path: string;
  component: React.ComponentType;
  exact?: boolean;
}

export function Route({
  path,
  component: Component,
  exact = false,
}: RouteProps) {
  const { currentPath } = useRouter();

  if (path === "*") {
    // Wildcard route: only match if no other routes match
    const isKnownRoute =
      currentPath === "/" ||
      currentPath.startsWith("/about") ||
      currentPath.startsWith("/contact");
    return isKnownRoute ? null : <Component />;
  }

  const isMatch = exact ? currentPath === path : currentPath.startsWith(path);

  return isMatch ? <Component /> : null;
}
