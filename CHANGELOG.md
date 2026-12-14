# Decision log — Weather Dashboard (Task 1)

## 2026-12-12 — Development environment setup

- **Did:** Configured VS Code, Node.js, pnpm and Git. Created a repository from the RS School template and prepared the functional-components_Serberio working branch. Installed project dependencies.
- **Verification:** Successfully ran pnpm dev, pnpm build, pnpm test, pnpm lint, pnpm format and pnpm verify:harness before starting implementation exercises.
- **Concepts explained:** Git branches, dependencies, package.json, Vite, development server and project structure.
- **TODO:** Implement the Weather Dashboard features.

## 2026-12-12 — React fundamentals

- **Did:** Studied JavaScript, TypeScript, JSX, TSX, DOM and React rendering. Examined main.tsx and App.tsx.
- **Concepts explained:** Entry Point, createRoot, Functional Components, Import/Export, declarative programming and component hierarchy.
- **TODO:** Apply these concepts to the Weather Dashboard.

## 2026-12-12 — State and functional components

- **Did:** Practiced useState by creating a temperature counter with increment and decrement buttons. Created a separate Temperature.tsx component and practiced passing temperature through typed Props.
- **Concepts explained:** State, Setter, Events, Re-rendering, Props, Type Inference, Object Destructuring and One-way Data Flow.
- **TODO:** Verify the final exercise in the browser and replace the training counter with the Weather Dashboard interface.

## 2026-12-13 — Knowledge reinforcement

- **Did:** Reviewed React fundamentals and completed a targeted reinforcement quiz on State, Props and Destructuring with a score of 5/5.
- **Concepts explained:** Local State, Props without useState, component responsibilities and the difference between storing and receiving data.
- **TODO:** Apply the acquired knowledge to the search interface.

## 2026-12-13 — SearchBar state ownership

- **Did:** Discussed the SearchBar architecture and the ownership of the city input state.
- **Options considered:**
  - Option A: Store the input state in App and pass it to SearchBar through Props.
  - Option B: Store the input state locally in SearchBar and pass the submitted city to App through a callback.
- **Decision & justification:** Selected Option B because the draft city input is not currently reused by other components.
- **Concepts explained:** Local State, Scope, Lifting State Up, Callback Props and similarities between React Local State and Power Apps Context Variables.
- **TODO:** Implement SearchBar with a controlled city input using useState, add a units selector and connect the search submission to App.

## 2026-12-13 — SearchBar implementation

- **Did:** Created the SearchBar functional component with a controlled city input, a default city value of Moscow, and a Search button.
- **Concepts explained:** Controlled Input, Local State, JSX attributes, event handlers, inline styles, margin and component scope.
- **TODO:** Connect the Search button to the parent component.

## 2026-12-13 — Units selector

- **Did:** Added a units selector with Celsius and Fahrenheit options. Implemented a separate useState and a TypeScript Union Type to restrict allowed values. Connected the dropdown to State through onChange.
- **Options considered:**
  - Option A: Store units locally in SearchBar.
  - Option B: Store units in App and pass them through Props.
- **Decision:** Selected Option A.
- **Justification:** Pending.
- **Concepts explained:** Multiple State variables, Union Types, TypeScript Generics, controlled select, event.target.value, conditional statements and type narrowing.
- **TODO:** Pass the selected units to App.

## 2026-12-13 — Open-Meteo API exploration

- **Did:** Manually tested the Open-Meteo Geocoding API using Moscow as the search parameter. Successfully received city information and geographical coordinates.
- **Decision & justification:** Keep the weather interface minimal and display only relevant city and weather information.
- **Concepts explained:** API endpoints, query parameters, JSON responses, latitude and longitude.
- **TODO:** Connect Geocoding API and Weather Forecast API to the application.

## 2026-12-13 — Callback Props architecture

- **Did:** Discussed transferring search parameters from SearchBar to App through Callback Props.
- **Options considered:**
  - Option A: Pass city and units as separate arguments.
  - Option B: Pass city and units as a single object.
- **Decision:** Selected Option B.
- **Justification:** Pending.
- **Concepts explained:** Callback Props, parent-child communication and object-based parameter passing.
- **TODO:** Define SearchParams and SearchBarProps types, implement the search callback and connect it to App.

## 2026-12-14 — API integration and stale response handling

- **Did:** Defined the City and GeocodingResponse types, implemented the geocoding request, created the WeatherCard component, and connected it to App through Props and conditional rendering.

- **Options considered:**
  - Option A: Abort previous HTTP requests using AbortController.
  - Option B: Ignore stale responses using the useEffect cleanup function.

- **Decision & justification:** Selected Option B. At this stage, I prefer a simpler implementation that ensures only the latest search result updates the application state. I understand that previous HTTP requests will continue running, but their outdated responses will not affect the displayed data.

- **Concepts explained:**
  - TypeScript Types and optional properties.
  - JSON response structure.
  - HTTP response validation.
  - Async functions and Promises.
  - State and Props.
  - Conditional Rendering.
  - useEffect and Dependency Array.
  - Cleanup Function.
  - Race Conditions and stale responses.

- **TODO:**
  - Complete the asynchronous API call inside useEffect.
  - Implement stale response handling.
  - Add loading and error states.
  - Validate the API response at runtime.
  - Verify real API data in WeatherCard.
  - Integrate the Weather Forecast API.

  ## 2026-12-14 — Geocoding API integration

- **Did:** Connected the Open-Meteo Geocoding API to the application. Implemented city search and displayed the city name, country, population, latitude, and longitude in WeatherCard.
- **Concepts explained:** API requests, JSON response types, asynchronous functions, Promises, conditional rendering, State and Props.
- **Verification:** Successfully displayed real geographical data for Çorlu.

## 2026-12-14 — Current weather integration

- **Did:** Created Weather and WeatherResponse types and implemented the getWeather function. Connected the Open-Meteo Forecast API using geographical coordinates and selected measurement units.
- **Concepts explained:** Sequential API requests, async/await, metric and imperial units, Promise chaining.
- **TODO:** Verify both measurement systems and complete the weather card design.

## 2026-12-14 — Loading and error handling

- **Did:** Added loading and error states. Implemented loading indicators, error messages, and state reset when starting a new search.
- **Fixed:** Prevented infinite re-rendering by moving state updates into the handleSearch event handler.
- **Concepts explained:** React rendering lifecycle, event handlers, error handling, state transitions.
- **TODO:** Verify loading and error scenarios through automated tests.

## 2026-12-14 — Saved locations state management

- **Options considered:**
  - Option A: useState.
  - Option B: useReducer.
- **Decision & justification:** Selected useState because I am already familiar with this Hook and have limited implementation time.
- **Concepts explained:** State management, collection updates, useState versus useReducer, actions and reducers.
- **TODO:** Implement adding, removing, and refreshing saved locations. Keep collection update logic pure and testable.

## 2026-12-14 — Saved locations and persistence

- **Did:** Implemented adding, removing, and individually refreshing saved locations. Added duplicate prevention, per-location loading and error states, and metric/imperial temperature conversion.
- **Options considered:**
  - Option A: Generic useLocalStorage Hook.
  - Option B: Domain-specific useSavedLocations Hook.
- **Decision & justification:** Selected Option A because the generic Hook is reusable, independently testable, and suitable for different data types.
- **Concepts explained:** Custom Hooks, TypeScript Generics, LocalStorage, JSON serialization, lazy state initialization, immutable array updates, map, filter, and some.
- **TODO:** Verify persistence, handle interrupted refresh states, and add automated tests.

## 2026-12-14 — Error Boundary architecture

- **Options considered:**
  - Option A: Global Error Boundary around the entire application.
  - Option B: Local Error Boundaries around individual components.
- **Decision & justification:** Selected Option B because errors should affect only the damaged component. This makes it easier to isolate errors while keeping the remaining application functional.
- **Concepts explained:** Error Boundary, Class Components, componentDidCatch, getDerivedStateFromError, component isolation, Fallback UI.
- **TODO:** Implement fallback rendering, recovery, error trigger, and automated tests.

## 2026-12-14 — Testing strategy

- **Options considered:** Behavior Testing and Implementation Testing.
- **Decision & justification:** Selected Behavior Testing because each test focuses on a specific user action and its expected result.
- **Concepts explained:** React Testing Library, user interactions, assertions, test isolation.
- **TODO:** Test search, units, weather API, saved locations, persistence and Error Boundary.

## 2026-12-14 — Unit testing and coverage improvement

- **Did:** Expanded the test suite from 1 to 9 passing tests across two test files.
- **Decision & justification:** Selected behavior testing to verify specific user actions and their expected results.
- **Implemented tests:** Application rendering, city search, saving and removing locations, weather refresh, API error handling, Error Boundary recovery, imperial units and geocoding API.
- **Concepts explained:** Vitest, React Testing Library, mocking, assertions, test isolation and code coverage.
- **Coverage results:**
  - Statements: 28.20% → 82.90%
  - Branches: 12.50% → 65.00%
  - Functions: 22.22% → 88.88%
  - Lines: 28.97% → 85.98%
- **Result:** All configured coverage thresholds are met.
- **Deferred:** Detailed study of the implemented tests, additional custom hook tests, weather API error scenarios, stale response handling and UI improvements.

## 2026-12-14 — Temperature units behavior

- **Options considered:** Instant unit conversion or applying selected units on search submission.
- **Decision & justification:** Apply selected units on search submission because it is more logical to send a request with the desired measurement units.
- **Expected behavior:** Saved locations retain their original measurement units independently of subsequent searches.

## 2026-12-14 — Weather card and measurement units

- **Did:** Improved temperature and wind speed unit labels. Consolidated geographical information and current weather into WeatherCard.
- **Decision & justification:** Apply measurement units on search submission to send a request with the desired units.
- **Concepts explained:** Component decomposition, typed props, conditional rendering and separation of responsibilities.

## 2026-12-14 — Weather card refactoring and regression testing

- **Did:** Consolidated geographical information and weather data into the WeatherCard component.
- **Decision & justification:** Display all information about the selected city together for better usability.
- **Improved:** Temperature and wind speed measurement unit labels.
- **Testing:** Updated metric and imperial test assertions to reflect the new display format.
- **Concepts explained:** Component decomposition, typed props, separation of responsibilities and regression testing.
- **Deferred:** Visual design improvements.

## 2026-12-14 — Basic UI improvements

- **Did:** Added App.css and improved the application layout.
- **Improved:** Unified input, select and button heights, spacing, typography and saved city cards.
- **Decision & justification:** Used a separate CSS file to keep presentation separate from React logic.
- **Concepts explained:** CSS selectors, className, Flexbox, gap, margin, padding and box-sizing.
- **Scope:** UI improvements only. Application logic remains unchanged.
- **Deferred:** Full visual redesign.

## 2026-12-14 — Test isolation and UI regression fixes

- **Did:** Fixed duplicated action buttons in saved city cards.
- **Improved:** Test isolation using beforeEach, vi.resetAllMocks and localStorage.clear.
- **Decision & justification:** Reset mock implementations and stored data before each test to prevent interference between tests.
- **Concepts explained:** Test isolation, mock lifecycle and regression testing.
- **Result:** Coverage checks passed.
