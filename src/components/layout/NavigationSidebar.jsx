import { useNavigate } from "react-router-dom";

import { useTheme } from "../../context/ThemeContext.jsx";

import { useProfile } from "../../context/ProfileContext.jsx";

import {
  MessageCircle,
  UsersRound,
  Phone,
  Settings,
  UserRound,
  Moon,
  Sun,
} from "lucide-react";

const navigationItems = [
  {
    id: "profile",
    label: "Profile",
    icon: UserRound,
    path: "/profile",
  },
  {
    id: "chats",
    label: "Chats",
    icon: MessageCircle,
    path: "/chats",
  },
  {
    id: "groups",
    label: "Groups",
    icon: UsersRound,
    path: "/groups",
  },
  {
    id: "calls",
    label: "Call Log",
    icon: Phone,
    path: "/calls",
  },
  {
    id: "settings",
    label: "Settings",
    icon: Settings,
    path: "/settings",
  },
];

function NavigationSidebar({
  activeItem = "profile",
}) {
  const navigate = useNavigate();

  const { profile } = useProfile();

  const {
    theme,
    toggleTheme,
  } = useTheme();

  const handleNavigation = (item) => {
    navigate(item.path);
  };

  return (
    <aside
  className="
    fixed
    bottom-0
    left-0
    right-0
    z-[9999]
    flex
    h-[64px]
    w-full
    flex-shrink-0
    items-center
    border-t
    border-[#d9dde5]
    bg-[#eef3fb]
    transition-colors
    duration-300

    dark:border-[#293444]
    dark:bg-[#18202d]

    md:static
    md:h-screen
    md:w-[88px]
    md:flex-col
    md:justify-between
    md:border-r
    md:border-t-0
    md:px-3
    md:py-6

    lg:w-[100px]
    lg:px-4

    xl:w-[110px]

    2xl:w-[120px]
  "
>
      {/* =====================================================
          DESKTOP / TABLET
      ====================================================== */}

      <div
        className="
          hidden
          w-full
          flex-col
          items-center
          md:flex
        "
      >
        {/* Parrot */}
        <button
          type="button"
          onClick={() => navigate("/profile")}
          aria-label="Open profile"
          className="
            flex
            h-14
            w-14
            flex-shrink-0
            items-center
            justify-center
            rounded-[13px]
            bg-[#aebcf5]
            transition-all
            duration-200
            hover:scale-105
            hover:shadow-md
            active:scale-95

            lg:h-16
            lg:w-16
          "
        >
          <span className="text-[26px] leading-none lg:text-[28px]">
            🦜
          </span>
        </button>

        {/* Five navigation icons */}
        <nav
          className="
            mt-4
            flex
            w-full
            flex-col
            items-center
            gap-1

            lg:mt-4
            lg:gap-1.5
          "
        >
          {navigationItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeItem === item.id;

            return (
              <button
                key={item.id}
                type="button"
                aria-label={item.label}
                title={item.label}
                onClick={() => handleNavigation(item)}
                className={`
  group
  relative
  flex
  h-10
  w-10
  flex-shrink-0
  items-center
  justify-center
  rounded-[10px]
  transition-all
  duration-200

  lg:h-11
  lg:w-11

  ${
    isActive
      ? "bg-[#5792f5] text-white shadow-sm"
      : "text-[#111111] hover:bg-white hover:text-[#5792f5] hover:shadow-sm dark:text-white dark:hover:bg-white/10 dark:hover:text-[#5792f5]"
  }

  hover:scale-[1.04]
  active:scale-95
`}
              >
                <Icon
                  size={19}
                  strokeWidth={isActive ? 2.2 : 1.9}
                />

                {/* Tooltip */}
                <span
                  className="
                    pointer-events-none
                    absolute
                    left-[calc(100%+10px)]
                    top-1/2
                    z-[10000]
                    hidden
                    -translate-y-1/2
                    whitespace-nowrap
                    rounded-md
                    bg-[#222]
                    px-2
                    py-1
                    text-[11px]
                    font-semibold
                    text-white
                    opacity-0
                    shadow-md
                    transition-opacity
                    duration-200
                    group-hover:opacity-100
                    md:block
                  "
                >
                  {item.label}
                </span>
              </button>
            );
          })}
        </nav>
      </div>

      {/* =====================================================
          MOBILE
      ====================================================== */}

      <nav
        className="
          flex
          h-full
          w-full
          items-center
          justify-between
          px-2

          min-[360px]:px-3
          min-[400px]:px-5

          md:hidden
        "
      >
        {navigationItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeItem === item.id;

          return (
            <button
              key={item.id}
              type="button"
              aria-label={item.label}
              onClick={() => handleNavigation(item)}
        className={`
  flex
  h-10
  w-10
  flex-shrink-0
  items-center
  justify-center
  rounded-[10px]
  transition-all
  duration-200

  min-[360px]:h-11
  min-[360px]:w-11

  ${
    isActive
      ? "bg-[#5792f5] text-white shadow-sm"
      : "text-[#111111] hover:bg-white hover:text-[#5792f5] dark:text-white dark:hover:bg-white/10 dark:hover:text-[#5792f5]"
  }

  active:scale-90
`}
            >
              <Icon
                size={19}
                strokeWidth={isActive ? 2.2 : 1.9}
              />
            </button>
          );
        })}
      </nav>

      {/* =====================================================
          DESKTOP BOTTOM ACTIONS
      ====================================================== */}

      <div
        className="
          hidden
          flex-col
          items-center
          gap-6
          md:flex
        "
      >
        {/* Theme switch */}
      <button
  type="button"
  onClick={toggleTheme}
  aria-label={
    theme === "dark"
      ? "Switch to light mode"
      : "Switch to dark mode"
  }
  title={
    theme === "dark"
      ? "Light mode"
      : "Dark mode"
  }
  className="
    relative
    flex
    h-7
    w-14
    flex-shrink-0
    items-center
    rounded-full
    bg-[#5792f5]
    p-1
    transition-all
    duration-300
  "
>
  <span
    className={`
      flex
      h-5
      w-5
      items-center
      justify-center
      rounded-full
      bg-white
      shadow-sm
      transition-transform
      duration-300

      ${
        theme === "dark"
          ? "translate-x-7"
          : "translate-x-0"
      }
    `}
  >
    {theme === "dark" ? (
      <Sun
        size={12}
        className="text-[#5792f5]"
      />
    ) : (
      <Moon
        size={12}
        className="text-[#5792f5]"
      />
    )}
  </span>
</button>

        {/* Profile avatar */}
        <button
          type="button"
          onClick={() => navigate("/profile")}
          aria-label="Open profile"
          className="
            group
            h-10
            w-10
            flex-shrink-0
            overflow-hidden
            rounded-full
            border-2
            border-white
            transition-all
            duration-200

            lg:h-12
            lg:w-12

            hover:scale-105
            hover:border-[#5792f5]
            hover:shadow-[0_0_0_3px_rgba(87,146,245,0.18)]
            active:scale-95
          "
        >
         <img
  src={profile.image}
  alt={profile.name}
  className="
    h-12
    w-12
    rounded-full
    object-cover
  "
/>
        </button>
      </div>
    </aside>
  );
}

export default NavigationSidebar;