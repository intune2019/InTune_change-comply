import { Link, useParams } from "react-router-dom";

export default function Placeholder({ title }: { title?: string }) {
  const params = useParams();
  const name = params.slug?.replace(/-/g, " ") ?? "page";
  return (
    <div className="container mx-auto py-20">
      <h1 className="text-3xl sm:text-4xl font-extrabold capitalize">
        {title ?? "Page"}: {name}
      </h1>
      <p className="mt-4 max-w-2xl text-white/70">
        This is a placeholder. Tell me to fill in this page with detailed
        content, or provide links/APIs to connect Odoo and surface documents
        here.
      </p>
      <div className="mt-8">
        <Link
          to="/trust"
          className="rounded-md bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground"
        >
          Go to Trust Center
        </Link>
      </div>
    </div>
  );
}
