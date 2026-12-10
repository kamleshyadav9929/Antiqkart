import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { supabase } from "../lib/supabaseClient";

interface State {
  id: string;
  name: string;
  image: string;
}

const StateSkeleton = () => (
  <div className="animate-pulse bg-[#EDF1EA] rounded-xl aspect-[4/5]" />
);

const StatesGrid = () => {
  const [states, setStates] = useState<State[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStates = async () => {
      setLoading(true);
      const { data, error } = await supabase
        .from("states")
        .select("id, name, image")
        .order("name", { ascending: true });

      if (error) {
        console.error("Error fetching states:", error.message);
      } else {
        setStates(data || []);
      }
      setLoading(false);
    };

    fetchStates();
  }, []);

  const stateCard = (state: State) => (
    <Link
      key={state.id}
      to={`/states/${state.name.toLowerCase().replace(/\s+/g, "-")}`}
      className="group relative block overflow-hidden rounded-xl bg-[#EDF1EA] aspect-[4/5] shadow-[var(--shadow-card)] transition-all duration-200 hover:shadow-[0_14px_32px_rgba(15,23,42,0.12)] active:scale-[0.99]"
    >
      <img
        src={state.image}
        alt={state.name}
        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#0A110E]/85 via-[#0A110E]/20 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 p-4">
        <h3 className="font-display font-bold text-white text-base sm:text-lg leading-snug truncate">
          {state.name}
        </h3>
        <span className="mt-1 inline-flex items-center gap-1 text-xs font-semibold text-[#DCFCE7] opacity-90 group-hover:opacity-100 transition-opacity">
          <span>Explore heritage</span>
          <ArrowRight
            size={13}
            className="transition-transform duration-200 group-hover:translate-x-0.5"
          />
        </span>
      </div>
    </Link>
  );

  return (
    <div className="relative z-10">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
        <div>
          <span className="font-hand text-2xl font-bold text-[#15803D] block mb-0.5">
            regional craft map
          </span>
          <h2 className="text-3xl md:text-4xl font-display font-extrabold text-[#0F172A]">
            From Every Corner of India
          </h2>
          <p className="mt-1.5 text-sm sm:text-base text-[#526058]">
            Explore unique regional craftsmanship, one state at a time.
          </p>
        </div>
        <Link
          to="/states"
          className="inline-flex items-center gap-2 min-h-[48px] px-5 rounded-full bg-[#EDF1EA] text-sm font-display font-bold text-[#15803D] hover:bg-[#DCFCE7] transition-colors flex-shrink-0 self-start sm:self-auto"
        >
          <span>View all states</span>
          <ArrowRight size={16} />
        </Link>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4 sm:gap-5">
        {loading
          ? Array.from({ length: 12 }).map((_, index) => (
              <StateSkeleton key={index} />
            ))
          : states.map(stateCard)}
      </div>
    </div>
  );
};

export default StatesGrid;
