import { Link } from "react-router-dom";

function ErrorPage() {
  return (
    <main>
      <h1>404</h1>
      <p>Oops! The page you're looking for doesn't exist.</p>
      <Link to="/">Return to the home page</Link>
    </main>
  );
}

export default ErrorPage;
