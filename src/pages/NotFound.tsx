import { Link } from "react-router-dom";
import PageHeader from "../components/PageHeader";

export default function NotFound() {
  return (
    <>
      <PageHeader
        title="Page not found"
        intro="The address may be wrong, or the page has moved."
      />
      <Link to="/" className="btn btn-primary">
        Go to home
      </Link>
    </>
  );
}
