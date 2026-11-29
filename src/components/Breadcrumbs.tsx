import { ChevronRight, Home } from "lucide-react";
import { Page } from "../types";

interface BreadcrumbItem {
  label: string;
  page?: Page;
  courseId?: string;
}

interface BreadcrumbsProps {
  items: BreadcrumbItem[];
  setCurrentPage: (page: Page) => void;
  setSelectedCourseId?: (id: string) => void;
}

export function generateBreadcrumbSchema(items: BreadcrumbItem[]) {
  const itemListElement = [
    {
      "@type": "ListItem",
      position: 1,
      name: "Home",
      item: "/",
    },
    ...items.map((item, index) => {
      let path = "";
      if (item.page === "services" && item.courseId) {
        path = `/services/${item.courseId}`;
      } else if (item.page) {
        path = `/${item.page}`;
      }
      return {
        "@type": "ListItem",
        position: index + 2,
        name: item.label,
        item: path,
      };
    }),
  ];

  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: itemListElement,
  };
}

export default function Breadcrumbs({
  items,
  setCurrentPage,
  setSelectedCourseId,
}: BreadcrumbsProps) {
  const handleNavigate = (page?: Page, courseId?: string) => {
    if (page) {
      if (courseId && setSelectedCourseId) {
        setSelectedCourseId(courseId);
      }
      setCurrentPage(page);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <nav
      aria-label="Breadcrumb"
      className="w-full bg-[#080B10]/90 border-b border-white/10 py-3 px-4 md:px-12 text-xs"
    >
      <div className="max-w-7xl mx-auto flex items-center flex-wrap gap-2 text-white/60">
        <button
          onClick={() => handleNavigate("home")}
          className="flex items-center gap-1 hover:text-[#39A1FF] transition-colors focus:outline-none focus:ring-1 focus:ring-[#168BFF] px-1 py-0.5 rounded cursor-pointer"
          aria-label="Go to Home"
        >
          <Home size={14} className="text-[#39A1FF]" />
          <span>Home</span>
        </button>

        {items.map((item, index) => {
          const isLast = index === items.length - 1;
          return (
            <div key={index} className="flex items-center gap-2">
              <ChevronRight size={12} className="text-white/30" />
              {isLast ? (
                <span
                  className="text-[#39A1FF] font-semibold"
                  aria-current="page"
                >
                  {item.label}
                </span>
              ) : (
                <button
                  onClick={() => handleNavigate(item.page, item.courseId)}
                  className="hover:text-[#39A1FF] transition-colors focus:outline-none focus:ring-1 focus:ring-[#168BFF] px-1 py-0.5 rounded cursor-pointer"
                >
                  {item.label}
                </button>
              )}
            </div>
          );
        })}
      </div>
    </nav>
  );
}
