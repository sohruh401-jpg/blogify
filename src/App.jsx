import { createBrowserRouter, RouterProvider } from "react-router-dom";

// layouts
import PublicLayout from "./layouts/PublicLayout";
import AuthLayout from "./layouts/AuthLayout";
import AdminLayout from "./layouts/AdminLayout";

// pages
import Home from "./pages/public/Home";
import Posts from "./pages/public/Posts";
import PostDetail from "./pages/public/PostDetail";
import NotFound from "./pages/public/NotFound";
import Login from "./pages/auth/Login";
import SignUp from "./pages/auth/SignUp";
import Dashboard from "./pages/admin/Dashboard";
import AdminPosts from "./pages/admin/AdminPosts";
import CreatePost, { EditPost } from "./pages/admin/CreatePost";

const routes = createBrowserRouter([
  {
    path: "/",
    element: <PublicLayout />,
    children: [
      { index: true, element: <Home /> },
      { path: "posts", element: <Posts /> },
      { path: "posts/:id", element: <PostDetail /> },
      { path: "*", element: <NotFound /> },
    ],
  },
  {
    element: <AuthLayout />,
    children: [
      { path: "/login", element: <Login /> },
      { path: "/signup", element: <SignUp /> },
    ],
  },
  {
    path: "/admin",
    element: <AdminLayout />,
    children: [
      { index: true, element: <Dashboard /> },
      { path: "posts", element: <AdminPosts /> },
      { path: "create", element: <CreatePost /> },
      { path: "edit/:id", element: <EditPost /> },
    ],
  },
]);

function App() {
  return <RouterProvider router={routes} />;
}

export default App;
