import { useState, useEffect } from "react";

const sections = [
  { id: "new-arrivals", title: "New Arrivals" },
  { id: "festive-specials", title: "Festive Specials" },
  { id: "collections", title: "Collections" },
  { id: "trending-products", title: "Trending" },
];

const HomePageNav = () => {
  const [activeSection, setActiveSection] = useState("new-arrivals");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: "-40% 0px -55% 0px" }
    );

    sections.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const handleLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    id: string
  ) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      window.scrollTo({
        top: element.offsetTop - 110,
        behavior: "smooth",
      });
    }
  };

  return (
    <div className="py-3 bg-[#F6F7F2]">
      <nav className="w-full px-3 sm:px-5 lg:px-6">
        <div className="flex justify-start md:justify-center items-center gap-2.5 overflow-x-auto scrollbar-hide py-1">
          {sections.map(({ id, title }) => (
            <a
              key={id}
              href={`#${id}`}
              onClick={(e) => handleLinkClick(e, id)}
              className={`flex-shrink-0 min-h-[44px] inline-flex items-center text-xs sm:text-sm font-semibold px-5 rounded-full transition-all duration-200 ${
                activeSection === id
                  ? "bg-[#15803D] text-white shadow-[0_4px_14px_rgba(21,128,61,0.25)]"
                  : "bg-[#EDF1EA] text-[#526058] hover:bg-[#DCFCE7] hover:text-[#15803D]"
              }`}
            >
              {title}
            </a>
          ))}
        </div>
      </nav>
    </div>
  );
};

export default HomePageNav;
