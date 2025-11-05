import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Smartphone } from "lucide-react";

export default function MobileViewLink() {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };

    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  if (!isMobile) return null;

  return (
    <Link
      to="/mobile"
      className="fixed bottom-4 right-4 z-50 bg-primary text-primary-foreground p-3 rounded-full shadow-lg flex items-center gap-2 text-sm font-semibold animate-bounce"
    >
      <Smartphone className="w-5 h-5" />
      <span className="hidden sm:inline">Mobile View</span>
    </Link>
  );
}
