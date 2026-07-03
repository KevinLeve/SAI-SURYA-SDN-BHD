import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import Seo from "../seo/Seo";

export default function NotFound() {
  return (
    <>
      <Seo
        title="Page Not Found"
        description="The page you are looking for could not be found on the SAI SURYA SDN BHD website."
        path="/404"
        noindex
      />
      <section className="min-h-screen flex items-center justify-center text-center container-px">
        <div>
          <p className="font-display text-8xl sm:text-9xl text-emerald-400/40 font-medium">404</p>
          <h1 className="h2 mt-4">Page Not Found</h1>
          <p className="lead mt-4 max-w-md mx-auto">
            The page you're looking for doesn't exist or may have been moved.
          </p>
          <Link to="/" className="btn-primary mt-8 inline-flex">
            <ArrowLeft size={16} /> Back to Home
          </Link>
        </div>
      </section>
    </>
  );
}
