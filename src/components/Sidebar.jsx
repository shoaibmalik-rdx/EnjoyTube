// Sidebar.jsx — StreamTube sidebar list (Tailwind CSS + inline SVG icons)

import { useSelector } from "react-redux";
import { Link } from "react-router";

const Icon = ({ children }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="h-6 w-6 shrink-0"
  >
    {children}
  </svg>
);

const icons = {
  Shorts: (
    <Icon>
      <circle cx="12" cy="12" r="9" />
      <path d="m15.5 8.5-2 5-5 2 2-5z" />
    </Icon>
  ),
  Subscriptions: (
    <Icon>
      <rect x="4" y="5" width="16" height="14" rx="2" />
      <path d="m10.5 9.5 4 2.5-4 2.5z" />
    </Icon>
  ),
  History: (
    <Icon>
      <path d="M3.5 12a8.5 8.5 0 1 0 2.6-6.1L3.5 8.5" />
      <path d="M3.5 4v4.5H8" />
      <path d="M12 8v4.5l3 1.5" />
    </Icon>
  ),
  Playlists: (
    <Icon>
      <path d="M4 7h12M4 11h12M4 15h7" />
      <path d="m15 14 5 3-5 3z" />
    </Icon>
  ),
  "Your videos": (
    <Icon>
      <rect x="4" y="4" width="16" height="16" rx="2" />
      <path d="m10.5 8.5 4 3.5-4 3.5z" />
    </Icon>
  ),
  "Watch later": (
    <Icon>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3.5 2" />
    </Icon>
  ),
  "Liked videos": (
    <Icon>
      <path d="M7 11v9H4v-9z" />
      <path d="M7 11l4-7c1.5 0 2.5 1 2.5 2.5V9H19a1.5 1.5 0 0 1 1.5 1.8l-1.3 7.5a2 2 0 0 1-2 1.7H7" />
    </Icon>
  ),
  Movies: (
    <Icon>
      <rect x="4" y="4" width="16" height="16" rx="1.5" />
      <path d="M8 4v16M16 4v16M4 9h4M4 15h4M16 9h4M16 15h4" />
    </Icon>
  ),
  Gaming: (
    <Icon>
      <path d="M7 8h10a4 4 0 0 1 4 4v2.5a2.5 2.5 0 0 1-4.3 1.7L15 14.5H9l-1.7 1.7A2.5 2.5 0 0 1 3 14.5V12a4 4 0 0 1 4-4z" />
      <path d="M8 10.5v3M6.5 12h3" />
      <circle cx="15.5" cy="11.5" r=".6" />
      <circle cx="17.5" cy="12.5" r=".6" />
    </Icon>
  ),
  News: (
    <Icon>
      <path d="M6 5h12a1 1 0 0 1 1 1v13H7a2 2 0 0 1-2-2V6a1 1 0 0 1 1-1z" />
      <path d="M5 8H3v9a2 2 0 0 0 2 2" />
      <path d="M9 9h6M9 12.5h6M9 16h4" />
    </Icon>
  ),
  Sports: (
    <Icon>
      <path d="M8 4h8v6a4 4 0 0 1-8 0z" />
      <path d="M8 6H4v1.5A3.5 3.5 0 0 0 8 11M16 6h4v1.5A3.5 3.5 0 0 1 16 11" />
      <path d="M12 14v4M8.5 20h7" />
    </Icon>
  ),
  Learning: (
    <Icon>
      <path d="M9 17h6M10 20h4" />
      <path d="M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z" />
    </Icon>
  ),
  "Fashion & Beauty": (
    <Icon>
      <path d="M9 4 3 7l2 4 2-1v10h10V10l2 1 2-4-6-3a3 3 0 0 1-6 0z" />
    </Icon>
  ),
  Music: (
    <Icon>
      <path d="M9 18V5l10-2v13" />
      <circle cx="6.5" cy="18" r="2.5" />
      <circle cx="16.5" cy="16" r="2.5" />
    </Icon>
  ),
  Live: (
    <Icon>
      <circle cx="12" cy="12" r="2" />
      <path d="M8.5 8.5a5 5 0 0 0 0 7M15.5 8.5a5 5 0 0 1 0 7" />
      <path d="M5.6 5.6a9 9 0 0 0 0 12.8M18.4 5.6a9 9 0 0 1 0 12.8" />
    </Icon>
  ),
};

const mainItems = ["Shorts", "Subscriptions"];
const youItems = [
  "History",
  "Playlists",
  "Your videos",
  "Watch later",
  "Liked videos",
];
const channels = [
  "Code with Harry",
  "Chai aur Code",
  "Akshay Saini",
  "Thapa Technical",
];
const exploreItems = [
  "Movies",
  "Gaming",
  "News",
  "Sports",
  "Learning",
  "Fashion & Beauty",
  "Music",
  "Live",
];

const footerRow1 = [
  "About",
  "Press",
  "Copyright",
  "Contact us",
  "Creators",
  "Advertise",
  "Developers",
];
const footerRow2 = [
  "Terms",
  "Privacy",
  "Policy & Safety",
  "How YouTube works",
  "Test new features",
];

const Divider = () => <hr className="my-3 border-t border-white/20" />;

const NavItem = ({ label }) => (
  <li>
    <Link
      to="/"
      className={`flex items-center gap-5 rounded-xl px-3 py-2.5 text-[15px] text-white transition-colors hover:bg-cyan-950
       "bg-gray-800
      `}
    >
      {icons[label]}
      <span>{label}</span>
    </Link>
  </li>
);

const ChannelItem = ({ name }) => (
  <li>
    <a
      href="#"
      className="flex items-center gap-5 rounded-xl px-3 py-2.5 text-[15px] text-white transition-colors hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
    >
      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-slate-300 text-xs font-medium text-slate-700">
        {name[0]}
      </span>
      <span>{name}</span>
    </a>
  </li>
);

export default function Sidebar() {
  const isMenuOpen = useSelector((store) => store.app.isMenuOpen);
  if (!isMenuOpen) return null;

  return (
    <aside className="sticky top-16 z-20 md:block hidden h-[calc(100dvh-4rem)] w-16 shrink-0 overflow-x-hidden overflow-y-auto bg-[#0b0c0d] px-1.5 py-3 text-white sm:w-60 sm:px-3">
      {/* Main */}
      <ul>
        <div className="flex pl-3 py-2 gap-x-4 bg-gray-600 rounded-xl">
          <Icon>
            <path d="M4 10.5 12 4l8 6.5V20H4z" />
            <path d="M10 20v-6h4v6" />
          </Icon>
          <li>Home</li>
        </div>
        {mainItems.map((item, i) => (
          <NavItem key={item} label={item} active={i === 0} />
        ))}
      </ul>

      <Divider />

      {/* You */}
      <a
        href="#"
        className="flex items-center gap-1 px-3 py-2 text-base font-medium"
      >
        You
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="h-4 w-4"
        >
          <path d="m9 6 6 6-6 6" />
        </svg>
      </a>
      <ul>
        {youItems.map((item) => (
          <NavItem key={item} label={item} />
        ))}
      </ul>

      <Divider />

      {/* Subscribed channels */}
      <ul>
        {channels.map((name) => (
          <ChannelItem key={name} name={name} />
        ))}
      </ul>

      <Divider />

      {/* Explore */}
      <h3 className="px-3 py-2 text-base font-medium">Explore</h3>
      <ul>
        {exploreItems.map((item) => (
          <NavItem key={item} label={item} />
        ))}
      </ul>

      <Divider />

      {/* Footer */}
      <footer className="px-3 pb-6 pt-1 text-[13px] font-medium text-white/80">
        <p className="mb-3 flex flex-wrap gap-x-2 gap-y-1">
          {footerRow1.map((l) => (
            <a key={l} href="#" className="hover:text-white">
              {l}
            </a>
          ))}
        </p>
        <p className="mb-3 flex flex-wrap gap-x-2 gap-y-1">
          {footerRow2.map((l) => (
            <a key={l} href="#" className="hover:text-white">
              {l}
            </a>
          ))}
        </p>
        <p className="mt-5 font-normal text-white/60">© 2026 Google LLC</p>
      </footer>
    </aside>
  );
}
