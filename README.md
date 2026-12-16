# COMP-4002 - Lab 5.2
## Server-State Management with TanStack Query

This lab improves the frontend's data management by introducing TanStack Query to handle server-side data fetching, caching, and updates.

---

## 1. What Change Did I want to Make?

For this lab, I wanted to improve how the application retrieves and manages data from the backend. Before this change, the application used React's `useState` and `useEffect` hooks to fetch department and organization data manually. I wanted to simplify this process by introducing TanStack Query, which provides a more organized way to manage server data, caching, loading states, and data updates.

## 2. What Tools Did I Use?

I used **TanStack Query** (`@tanstack/react-query`) to manage server-side data in the React frontend. I configured a `QueryClient` and wrapped the application with `QueryClientProvider` in `main.tsx`. In `App.tsx`, I used `useQuery` to retrieve department and organization data, `useMutation` to handle creating new records, and `useQueryClient` with `invalidQueries` to refresh cached data after successful changes. I also kept the existing API services and Clerk authentication. 

## 3. How Does This Change Affect the User Experience?

This change improves the user experince by making data retrieval and updates more organized and efficient. TanStack Query automatically caches previously retrieved data, which can reduce unncessary requests when the same data is needed again. Loading and error states also provide feedback while information is being retrieved. When a user adds an employee or organization record, the application invalidates the relevant query so that updated information can be retrieved and displayed without manually refreshing the page.

## 4. How Does This Change Affect My Understanding of the Application?

This lab helped me understand the difference between server state and local component state. Server state represents information retrieved from the backend, such as departments and organization records, while local state is used for temporary interface interactions. I learned how TanStack Query manages server state through query keys, queries, mutations, and cache invalidation. This makes the application easier to maintain because data retrieval and updates are handled through a dedicated server-state management library instead of manually coordinating multiple React effects and variables.

---

## Technologies Used

- React
- TypeScript
- TanStack Query
- Express
- Prisma
- PostgreSQL
- Clerk Authentication
- Vite