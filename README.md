# Advanced React Hooks Assignment

This repository demonstrates the practical application of advanced React Hooks (`useContext`, `useRef`, `useMemo`, and `useCallback`) to solve real-world development problems.

## 1. useContext
* **Hook Overview:** `useContext` provides a way to pass data through the component tree without having to pass props down manually at every level.
* **Why it is used:** To avoid "prop drilling" (passing props through intermediate elements that don't need them).
* **Use Cases:** Theme management, user authentication state, localization/language settings.
* **Implementation Details:** Implemented a `UserContext` that stores user details (Name, Email, Role). A provider wraps the components, allowing a display component to read the data and a button component to update it globally.

## 2. useRef
* **Hook Overview:** `useRef` returns a mutable ref object whose `.current` property is initialized to the passed argument. Crucially, updating a ref does not trigger a component re-render.
* **Why it is used:** To directly access and manipulate a DOM element, or to store mutable values that shouldn't cause a re-render when updated.
* **Use Cases:** Managing focus, text selection, or media playback; triggering imperative animations.
* **Implementation Details:** Created a form with an input field. Used `useRef` to capture the input's DOM node, and a `useEffect` hook to call the native `.focus()` method immediately upon component mount.

## 3. useMemo
* **Hook Overview:** `useMemo` caches (memoizes) the result of a calculation between renders.
* **Why it is used:** To optimize performance by preventing expensive, resource-intensive functions from recalculating on every single render if their inputs haven't changed.
* **Use Cases:** Filtering or sorting large arrays, heavy mathematical calculations, formatting complex data.
* **Implementation Details:** Built a factorial calculator. Attached an unrelated counter state to the component. Used `useMemo` to ensure the factorial calculation (proven via console logs) only runs when the specific number input changes, completely ignoring the unrelated state updates.

## 4. useCallback
* **Hook Overview:** `useCallback` caches a function definition between renders.
* **Why it is used:** In React, functions defined inside a component are recreated on every render. If passed to an optimized child component (using `React.memo`), the child will see a "new" prop and re-render anyway. `useCallback` prevents this.
* **Use Cases:** Passing event handlers down to deeply nested or highly optimized child components.
* **Implementation Details:** Created a `Parent` component with a counter and an unrelated text input, and a `Child` component wrapped in `React.memo`. Passed an increment function to the child wrapped in `useCallback`. Console logs confirm the child does not re-render when typing in the unrelated text input.
