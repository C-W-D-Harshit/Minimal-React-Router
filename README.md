# Minimal React Router

A lightweight, zero-dependency client-side router for React applications. Built with TypeScript and React Context API.

> **Note:** This project is for learning purposes only. For production applications, consider using established routing libraries like React Router.

## Features

- 🚀 **Zero dependencies** - Only uses React and TypeScript
- 📦 **Lightweight** - Minimal implementation (~100 lines of code)
- 🔄 **Browser history support** - Uses HTML5 History API
- 🎯 **Route matching** - Exact and prefix matching
- 🔗 **Navigation links** - Declarative Link component
- 🎨 **Minimal styling** - Clean, simple default styles
- 📝 **TypeScript** - Fully typed for better developer experience

## Installation

```bash
npm install
# or
pnpm install
# or
bun install
```

## Usage

### Basic Setup

Wrap your application with the `Router` component:

```tsx
import { Router } from "./Router";
import { Route } from "./Route";
import { Link } from "./Link";

function App() {
  return (
    <Router>
      <nav>
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/contact">Contact</Link>
      </nav>

      <main>
        <Route path="/" component={Home} exact />
        <Route path="/about" component={About} />
        <Route path="/contact" component={Contact} />
        <Route path="*" component={NotFound} />
      </main>
    </Router>
  );
}
```

### Components

#### `Router`

The root component that provides routing context to all child components.

```tsx
<Router>{/* Your app content */}</Router>
```

#### `Route`

Renders a component when the current path matches the specified path.

**Props:**

- `path` (string): The path to match
- `component` (React.ComponentType): The component to render
- `exact` (boolean, optional): If `true`, matches exactly. If `false` (default), matches paths that start with the given path

```tsx
<Route path="/" component={Home} exact />
<Route path="/about" component={About} />
<Route path="*" component={NotFound} /> {/* Catch-all route */}
```

#### `Link`

A navigation link component that updates the URL without a page reload.

**Props:**

- `to` (string): The path to navigate to
- `children` (React.ReactNode): Link content
- Additional props are passed to the underlying `<a>` element

```tsx
<Link to="/about">About</Link>
```

### Hook

#### `useRouter`

Access the router context to get the current path or programmatically navigate.

```tsx
import { useRouter } from "./Router";

function MyComponent() {
  const { currentPath, navigate } = useRouter();

  const handleClick = () => {
    navigate("/about");
  };

  return (
    <div>
      <p>Current path: {currentPath}</p>
      <button onClick={handleClick}>Go to About</button>
    </div>
  );
}
```

**Returns:**

- `currentPath` (string): The current URL path
- `navigate` (function): Function to programmatically navigate to a path

## Example

See `src/App.tsx` for a complete example with:

- Home page (`/`)
- About page (`/about`)
- Contact page (`/contact`)
- 404 Not Found page (catch-all route)

## Development

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Run linter
npm run lint
```

## How It Works

1. **Router** uses React Context to provide routing state (`currentPath` and `navigate` function) to all child components
2. **Route** components check if the current path matches their path and conditionally render their component
3. **Link** components intercept clicks and use the router's `navigate` function instead of default browser navigation
4. Browser history is managed using the HTML5 History API (`pushState` and `popstate` events)

## Project Structure

```
src/
  ├── Router.tsx    # Router context provider and useRouter hook
  ├── Route.tsx     # Route component for path matching
  ├── Link.tsx      # Link component for navigation
  ├── App.tsx       # Example application
  └── App.css       # Minimal styling
```

## License

MIT
