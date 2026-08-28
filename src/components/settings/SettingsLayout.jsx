import { useEffect, useState } from "react";

import {
  ArrowLeft,
  Bell,
  Lock,
  KeyRound,
  Palette,
  Image as ImageIcon,
  FileText,
  Keyboard,
  CircleHelp,
  ChevronRight,
  Check,
} from "lucide-react";

import { useProfile } from "../../context/ProfileContext";

import EmptyState from "../common/EmptyState";
import emptyStateImage from "../../assets/images/empty-state.png";

import RadioSettingView from "./RadioSettingView";
import BlockedContacts from "./BlockedContacts";
import BlockNewContactModal from "./BlockNewContactModal";
import SecuritySettings from "./SecuritySettings";
import ThemeModal from "./ThemeModal";
import ChatWallpaper from "./ChatWallpaper";
import RequestAccountInfo from "./RequestAccountInfo";
import WallpaperPreview from "./WallpaperPreview";
import Help from "./Help";
import KeyboardShortcutsModal from "./KeyboardShortcutsModal";

/* =========================================================
   SETTINGS ITEMS
========================================================= */

const settingsItems = [
  {
    id: "notifications",
    label: "Notifications",
    icon: Bell,
  },
  {
    id: "privacy",
    label: "Privacy",
    icon: Lock,
  },
  {
    id: "security",
    label: "Security",
    icon: KeyRound,
  },
  {
    id: "theme",
    label: "Theme",
    icon: Palette,
  },
  {
    id: "wallpaper",
    label: "Chat Wallpaper",
    icon: ImageIcon,
  },
  {
    id: "request-info",
    label: "Request Account Info",
    icon: FileText,
  },
  {
    id: "keyboard-shortcuts",
    label: "Keyboard shortcuts",
    icon: Keyboard,
  },
  {
    id: "help",
    label: "Help",
    icon: CircleHelp,
  },
];

/* =========================================================
   NOTIFICATIONS
========================================================= */

const initialNotifications = [
  {
    id: "notifications",
    label: "Notifications",
    description: "Show notifications for new messages",
    checked: true,
  },
  {
    id: "show-previews",
    label: "Show Previews",
    description: "",
    checked: true,
  },
  {
    id: "reaction-notifications",
    label: "Show Reaction Notifications",
    description: "",
    checked: false,
  },
  {
    id: "incoming-ringtone",
    label: "Incoming call ringtone",
    description: "",
    checked: false,
  },
  {
    id: "sounds",
    label: "Sounds",
    description: "Play sounds for incoming messages",
    checked: true,
  },
];

/* =========================================================
   PRIVACY RADIO OPTIONS
========================================================= */

const privacyOptions = [
  {
    label: "Everyone",
    value: "everyone",
  },
  {
    label: "My Contacts",
    value: "contacts",
  },
  {
    label: "Nobody",
    value: "nobody",
  },
];

/* =========================================================
   SAMPLE CONTACTS
========================================================= */

const contacts = [
  {
    id: 1,
    name: "Dinesh",
    status: "Enjoy life to the fullest",
    avatar:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=85",
  },
  {
    id: 2,
    name: "Dog Hat",
    status: "You can call me at random..",
    avatar:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=85",
  },
  {
    id: 3,
    name: "Cute Turtle",
    status: "Almost there",
    avatar:
      "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=200&q=85",
  },
  {
    id: 4,
    name: "Cool spirit",
    status: "Fiddling with ideas",
    avatar:
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=200&q=85",
  },
  {
    id: 5,
    name: "Strange Cat",
    status: "Omw to discover myself",
    avatar:
      "https://images.unsplash.com/photo-1504257432389-52343af06ae3?auto=format&fit=crop&w=200&q=85",
  },
];

/* =========================================================
   MAIN SETTINGS VIEW
========================================================= */

function MainSettings({
  onBack,
  onSelectSetting,
}) {
  const { profile } = useProfile();

  return (
    <div
      className="
        flex
        h-full
        min-h-0
        w-full
        min-w-0
        flex-col
        overflow-hidden

        bg-[#f7f9fd]
        dark:bg-[#11161d]

        transition-colors
        duration-300
      "
    >
      {/* HEADER */}

      <header
        className="
          flex
          min-h-[58px]
          shrink-0
          items-center
          gap-1
          px-4
          pt-3

          min-[360px]:px-5

          sm:min-h-[70px]
          sm:px-6
          sm:pt-4

          lg:px-7
        "
      >
        <button
          type="button"
          onClick={onBack}
          aria-label="Go back"
          className="
            flex
            h-9
            w-9
            shrink-0
            items-center
            justify-center
            rounded-full

            text-[#555b63]
            dark:text-[#c4ccd7]

            transition-all
            duration-200

            hover:bg-white
            dark:hover:bg-[#293545]

            hover:text-[#5792f5]

            active:scale-95
          "
        >
          <ArrowLeft
            size={23}
            strokeWidth={1.8}
          />
        </button>

        <h1
          className="
            truncate
            text-[22px]
            font-extrabold
            tracking-[-0.5px]

            text-[#111111]
            dark:text-white

            transition-colors
            duration-300

            min-[360px]:text-[23px]

            sm:text-[26px]

            lg:text-[28px]
          "
        >
          Settings
        </h1>
      </header>

      {/* PROFILE */}

      <div
        className="
          flex
          min-h-[76px]
          shrink-0
          items-center
          gap-3
          px-4
          py-2

          min-[360px]:min-h-[80px]
          min-[360px]:px-5

          sm:min-h-[88px]
          sm:gap-4
          sm:px-6
          sm:py-3

          lg:px-7
        "
      >
        <img
          src={profile.image}
          alt={profile.name}
          className="
            h-12
            w-12
            shrink-0
            rounded-full
            object-cover

            min-[360px]:h-14
            min-[360px]:w-14

            sm:h-[58px]
            sm:w-[58px]
          "
        />

        <div className="min-w-0 flex-1">
          <p
            className="
              truncate
              text-[13px]
              font-semibold

              text-[#4d5157]
              dark:text-[#d7dee8]

              transition-colors
              duration-300

              min-[360px]:text-[14px]

              sm:text-[15px]
            "
          >
            {profile.name}
          </p>

          <p
            className="
              mt-0.5
              truncate
              text-[11px]

              text-[#777c83]
              dark:text-[#9da8b7]

              transition-colors
              duration-300

              min-[360px]:text-[12px]

              sm:text-[13px]
            "
          >
            {profile.about}
          </p>
        </div>
      </div>

      {/* SETTINGS LIST */}

      <div
        className="
          min-h-0
          flex-1
          overflow-x-hidden
          overflow-y-auto
          px-3
          pb-6

          [scrollbar-width:none]
          [-ms-overflow-style:none]
          [&::-webkit-scrollbar]:hidden

          min-[360px]:px-4
          min-[360px]:pb-8

          sm:px-5
          sm:pb-6

          lg:px-6
          xl:px-7
        "
      >
        {settingsItems.map((item) => {
          const Icon = item.icon;

          return (
            <button
              key={item.id}
              type="button"
              onClick={() =>
                onSelectSetting(item.id)
              }
              className="
                flex
                min-h-[56px]
                w-full
                shrink-0
                items-center
                gap-3

                border-b
                border-[#c9cdd3]
                dark:border-[#303b4a]

                px-1
                py-2.5
                text-left

                transition-all
                duration-200

                hover:bg-[#eef2f8]
                dark:hover:bg-[#1d2734]

                active:bg-[#e7ecf5]
                dark:active:bg-[#253142]

                min-[360px]:min-h-[60px]
                min-[360px]:gap-4

                sm:min-h-[64px]
                sm:py-3

                lg:min-h-[66px]
              "
            >
              <Icon
                size={19}
                strokeWidth={1.7}
                className="
                  shrink-0

                  text-[#777c83]
                  dark:text-[#aab4c2]

                  transition-colors
                  duration-300

                  sm:h-5
                  sm:w-5
                "
              />

              <span
                className="
                  min-w-0
                  flex-1
                  truncate
                  text-[12px]
                  font-medium

                  text-[#55595f]
                  dark:text-[#c4ccd7]

                  transition-colors
                  duration-300

                  min-[360px]:text-[13px]

                  sm:text-[14px]
                "
              >
                {item.label}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

/* =========================================================
   CUSTOM CHECKBOX
========================================================= */

function CustomCheckbox({
  checked,
  onToggle,
}) {
  return (
    <button
      type="button"
      role="checkbox"
      aria-checked={checked}
      onClick={onToggle}
      className={`
        flex
        h-5
        w-5
        flex-shrink-0
        items-center
        justify-center
        rounded-sm
        border
        transition
        active:scale-90

        ${
          checked
            ? "border-[#5792f5] bg-[#5792f5]"
            : "border-[#5792f5] bg-transparent"
        }
      `}
    >
      {checked && (
        <Check
          size={14}
          strokeWidth={3}
          className="text-white"
        />
      )}
    </button>
  );
}

/* =========================================================
   NOTIFICATIONS VIEW
========================================================= */

function NotificationsSettings({
  notifications,
  onBack,
  onToggle,
}) {
  return (
    <div
      className="
        flex
        h-full
        min-h-0
        w-full
        flex-col
        overflow-hidden

        bg-[#f7f9fd]
        dark:bg-[#11161d]
      "
    >
      {/* HEADER */}

      <header
        className="
          flex
          flex-shrink-0
          items-center
          gap-1
          px-4
          pb-4
          pt-4

          min-[360px]:px-5

          sm:px-6
          sm:pb-5
          sm:pt-5

          lg:px-7
        "
      >
        <button
          type="button"
          onClick={onBack}
          aria-label="Back to settings"
          className="
            flex
            h-9
            w-9
            flex-shrink-0
            items-center
            justify-center
            rounded-full

            text-[#555b63]
            dark:text-[#c4ccd7]

            transition

            hover:bg-white
            dark:hover:bg-[#293545]

            hover:text-[#5792f5]

            active:scale-95
          "
        >
          <ArrowLeft
            size={24}
            strokeWidth={1.8}
          />
        </button>

        <h1
          className="
            truncate
            text-[20px]
            font-extrabold
            tracking-[-0.4px]

            text-[#111111]
            dark:text-white

            sm:text-[23px]
          "
        >
          Notifications
        </h1>
      </header>

      {/* LIST */}

      <div
        className="
          min-h-0
          flex-1
          overflow-x-hidden
          overflow-y-auto
          px-4
          pb-3

          min-[360px]:px-5

          sm:px-6

          lg:px-7

          [scrollbar-width:none]
          [&::-webkit-scrollbar]:hidden
        "
      >
        {notifications.map((item) => (
          <div
            key={item.id}
            className="
              flex
              min-h-[60px]
              w-full
              items-center
              justify-between
              gap-4

              border-b
              border-[#cfd3d8]
              dark:border-[#303b4a]

              py-3
            "
          >
            <div className="min-w-0 flex-1">
              <p
                className="
                  truncate
                  text-[13px]
                  font-semibold

                  text-[#555a60]
                  dark:text-[#c4ccd7]

                  sm:text-[15px]
                "
              >
                {item.label}
              </p>

              {item.description && (
                <p
                  className="
                    mt-1
                    max-w-[260px]
                    text-[10px]
                    leading-[14px]

                    text-[#777c83]
                    dark:text-[#9da8b7]

                    sm:text-[12px]
                    sm:leading-[16px]
                  "
                >
                  {item.description}
                </p>
              )}
            </div>

            <CustomCheckbox
              checked={item.checked}
              onToggle={() =>
                onToggle(item.id)
              }
            />
          </div>
        ))}
      </div>
    </div>
  );
}

/* =========================================================
   PRIVACY VIEW
========================================================= */

function PrivacySettings({
  privacyValues,
  readReceipts,
  blockedContacts,
  onBack,
  onOpenRadio,
  onToggleReadReceipts,
  onOpenBlocked,
}) {
  const getLabel = (value) => {
    if (value === "contacts") {
      return "My Contacts";
    }

    if (value === "nobody") {
      return "Nobody";
    }

    return "Everyone";
  };

  const rows = [
    {
      id: "lastSeen",
      title: "Last Seen",
      value: getLabel(
        privacyValues.lastSeen
      ),
      view: "privacy-radio-last-seen",
    },
    {
      id: "profilePhoto",
      title: "Profile Photo",
      value: getLabel(
        privacyValues.profilePhoto
      ),
      view: "privacy-radio-profile-photo",
    },
    {
      id: "about",
      title: "About",
      value: getLabel(
        privacyValues.about
      ),
      view: "privacy-radio-about",
    },
    {
      id: "groups",
      title: "Groups",
      value: getLabel(
        privacyValues.groups
      ),
      view: "privacy-radio-groups",
    },
  ];

  return (
    <div
      className="
        flex
        h-full
        min-h-0
        w-full
        flex-col
        overflow-hidden

        bg-[#f7f9fd]
        dark:bg-[#11161d]
      "
    >
      {/* HEADER */}

      <header
        className="
          flex
          flex-shrink-0
          items-center
          gap-1
          px-4
          pb-4
          pt-4

          min-[360px]:px-5

          sm:px-6
          sm:pb-5
          sm:pt-5

          lg:px-7
        "
      >
        <button
          type="button"
          onClick={onBack}
          aria-label="Back to settings"
          className="
            flex
            h-9
            w-9
            flex-shrink-0
            items-center
            justify-center
            rounded-full

            text-[#555b63]
            dark:text-[#c4ccd7]

            transition

            hover:bg-white
            dark:hover:bg-[#293545]

            hover:text-[#5792f5]

            active:scale-95
          "
        >
          <ArrowLeft
            size={24}
            strokeWidth={1.8}
          />
        </button>

        <h1
          className="
            text-[21px]
            font-extrabold
            tracking-[-0.4px]

            text-[#111111]
            dark:text-white

            sm:text-[23px]
          "
        >
          Privacy
        </h1>
      </header>

      {/* PRIVACY LIST */}

      <div
        className="
          min-h-0
          flex-1
          overflow-x-hidden
          overflow-y-auto
          px-4
          pb-4

          min-[360px]:px-5

          sm:px-6

          lg:px-7

          [scrollbar-width:none]
          [&::-webkit-scrollbar]:hidden
        "
      >
        {/* RADIO SETTINGS */}

        {rows.map((row) => (
          <button
            key={row.id}
            type="button"
            onClick={() =>
              onOpenRadio(row.view)
            }
            className="
              flex
              w-full
              items-center
              justify-between
              gap-4

              border-b
              border-[#cfd3d8]
              dark:border-[#303b4a]

              py-5
              text-left

              transition

              hover:bg-white
              dark:hover:bg-[#1b2531]

              active:bg-[#eef4fd]
              dark:active:bg-[#253142]
            "
          >
            <div className="min-w-0">
              <p
                className="
                  truncate
                  text-[14px]
                  font-semibold

                  text-[#55595f]
                  dark:text-[#c4ccd7]

                  sm:text-[15px]
                "
              >
                {row.title}
              </p>

              <p
                className="
                  mt-1
                  text-[12px]

                  text-[#777c83]
                  dark:text-[#9da8b7]

                  sm:text-[13px]
                "
              >
                {row.value}
              </p>
            </div>

            <ChevronRight
              size={23}
              strokeWidth={1.8}
              className="
                flex-shrink-0

                text-[#555b63]
                dark:text-[#aab4c2]
              "
            />
          </button>
        ))}

        {/* READ RECEIPTS */}

        <div
          className="
            flex
            items-start
            justify-between
            gap-4

            border-b
            border-[#cfd3d8]
            dark:border-[#303b4a]

            py-5
          "
        >
          <div className="min-w-0 flex-1">
            <p
              className="
                text-[14px]
                font-semibold

                text-[#55595f]
                dark:text-[#c4ccd7]

                sm:text-[15px]
              "
            >
              Read receipts
            </p>

            <p
              className="
                mt-2
                max-w-[280px]
                text-[11px]
                leading-[17px]

                text-[#777c83]
                dark:text-[#9da8b7]

                sm:text-[12px]
                sm:leading-[18px]
              "
            >
              If turned off, you won't be able
              to send or receive read receipts.
              Read receipts are always sent for
              group chats.
            </p>
          </div>

          <button
            type="button"
            onClick={onToggleReadReceipts}
            aria-label="Toggle read receipts"
            className={`
              relative
              mt-1
              h-5
              w-9
              flex-shrink-0
              rounded-full
              transition-colors

              ${
                readReceipts
                  ? "bg-[#5792f5]"
                  : "bg-[#c5c8cc] dark:bg-[#4a5564]"
              }
            `}
          >
            <span
              className={`
                absolute
                top-0.5
                h-4
                w-4
                rounded-full
                bg-white
                shadow-sm
                transition-transform

                ${
                  readReceipts
                    ? "translate-x-[18px]"
                    : "translate-x-0.5"
                }
              `}
            />
          </button>
        </div>

        {/* BLOCKED CONTACTS */}

        <button
          type="button"
          onClick={onOpenBlocked}
          className="
            flex
            w-full
            items-center
            justify-between
            gap-4

            border-b
            border-[#cfd3d8]
            dark:border-[#303b4a]

            py-5
            text-left

            transition

            hover:bg-white
            dark:hover:bg-[#1b2531]

            active:bg-[#eef4fd]
            dark:active:bg-[#253142]
          "
        >
          <div className="min-w-0">
            <p
              className="
                text-[14px]
                font-semibold

                text-[#55595f]
                dark:text-[#c4ccd7]

                sm:text-[15px]
              "
            >
              Blocked contacts
            </p>

            <p
              className="
                mt-1
                text-[12px]

                text-[#777c83]
                dark:text-[#9da8b7]

                sm:text-[13px]
              "
            >
              {blockedContacts.length}
            </p>
          </div>

          <ChevronRight
            size={23}
            strokeWidth={1.8}
            className="
              flex-shrink-0

              text-[#555b63]
              dark:text-[#aab4c2]
            "
          />
        </button>
      </div>
    </div>
  );
}

/* =========================================================
   SETTINGS LAYOUT
========================================================= */

function SettingsLayout({ onBack }) {
  const { profile } = useProfile();

  const [
    activeSettingView,
    setActiveSettingView,
  ] = useState("main");

  const [selectedColor, setSelectedColor] =
    useState("#4B4972");

  const [
    isThemeModalOpen,
    setIsThemeModalOpen,
  ] = useState(false);

  const [selectedTheme, setSelectedTheme] =
    useState(() => {
      const savedTheme =
        localStorage.getItem(
          "chat-app-theme"
        );

      if (
        savedTheme === "light" ||
        savedTheme === "dark" ||
        savedTheme === "system"
      ) {
        return savedTheme;
      }

      return "light";
    });

  const [notifications, setNotifications] =
    useState(initialNotifications);

  const [privacyValues, setPrivacyValues] =
    useState({
      lastSeen: "everyone",
      profilePhoto: "everyone",
      about: "everyone",
      groups: "everyone",
    });

  const [readReceipts, setReadReceipts] =
    useState(true);

  const [blockedContacts, setBlockedContacts] =
    useState(contacts.slice(0, 5));

  const [
    isBlockModalOpen,
    setIsBlockModalOpen,
  ] = useState(false);

  const [
    isShortcutsModalOpen,
    setIsShortcutsModalOpen,
  ] = useState(false);

  /* =======================================================
     MAIN SETTING NAVIGATION
  ======================================================= */

  const handleSettingClick = (
    settingId
  ) => {
    if (settingId === "notifications") {
      setActiveSettingView(
        "notifications"
      );
      return;
    }

    if (settingId === "privacy") {
      setActiveSettingView("privacy");
      return;
    }

    if (settingId === "security") {
      setActiveSettingView("security");
      return;
    }

    if (settingId === "theme") {
      setIsThemeModalOpen(true);
      return;
    }

    if (settingId === "wallpaper") {
      setActiveSettingView("wallpaper");
      return;
    }

    if (settingId === "request-info") {
      setActiveSettingView(
        "request-info"
      );
      return;
    }

    if (
      settingId ===
      "keyboard-shortcuts"
    ) {
      setIsShortcutsModalOpen(true);
      return;
    }

    if (settingId === "help") {
      setActiveSettingView("help");
      return;
    }

    setActiveSettingView(settingId);
  };

  /* =======================================================
     NOTIFICATION TOGGLE
  ======================================================= */

  const handleNotificationToggle = (
    id
  ) => {
    setNotifications((previous) =>
      previous.map((item) =>
        item.id === id
          ? {
              ...item,
              checked: !item.checked,
            }
          : item
      )
    );
  };

  /* =======================================================
     PRIVACY RADIO CHANGE
  ======================================================= */

  const updatePrivacyValue = (
    key,
    value
  ) => {
    setPrivacyValues((previous) => ({
      ...previous,
      [key]: value,
    }));
  };

  /* =======================================================
     BLOCK CONTACT
  ======================================================= */

  const handleBlockContact = (
    person
  ) => {
    setBlockedContacts((previous) => {
      const alreadyBlocked =
        previous.some(
          (item) =>
            item.id === person.id
        );

      if (alreadyBlocked) {
        return previous;
      }

      return [...previous, person];
    });

    setIsBlockModalOpen(false);
  };

  /* =======================================================
     UNBLOCK CONTACT
  ======================================================= */

  const handleUnblockContact = (
    id
  ) => {
    setBlockedContacts((previous) =>
      previous.filter(
        (person) =>
          person.id !== id
      )
    );
  };

  /* =======================================================
     RADIO VIEW PROPS
  ======================================================= */

  const radioViews = {
    "privacy-radio-last-seen": {
      title: "Last Seen",
      helperText:
        "Who can see my last seen",
      key: "lastSeen",
    },

    "privacy-radio-profile-photo": {
      title: "Profile Photo",
      helperText:
        "Who can see my profile photo",
      key: "profilePhoto",
    },

    "privacy-radio-about": {
      title: "About",
      helperText:
        "Who can see my about",
      key: "about",
    },

    "privacy-radio-groups": {
      title: "Groups",
      helperText:
        "Who can add me to groups",
      key: "groups",
    },
  };

  const currentRadioView =
    radioViews[activeSettingView];

  /* =========================================================
     APPLY THEME
  ========================================================= */

  useEffect(() => {
    const root =
      document.documentElement;

    const applyTheme = (theme) => {
      let isDark = false;

      if (theme === "dark") {
        isDark = true;
      }

      if (theme === "system") {
        isDark =
          window.matchMedia(
            "(prefers-color-scheme: dark)"
          ).matches;
      }

      root.classList.toggle(
        "dark",
        isDark
      );

      root.style.colorScheme =
        isDark ? "dark" : "light";
    };

    applyTheme(selectedTheme);

    localStorage.setItem(
      "chat-app-theme",
      selectedTheme
    );

    /* Listen for system theme changes */

    const mediaQuery =
      window.matchMedia(
        "(prefers-color-scheme: dark)"
      );

    const handleSystemThemeChange = () => {
      if (
        selectedTheme === "system"
      ) {
        applyTheme("system");
      }
    };

    mediaQuery.addEventListener(
      "change",
      handleSystemThemeChange
    );

    return () => {
      mediaQuery.removeEventListener(
        "change",
        handleSystemThemeChange
      );
    };
  }, [selectedTheme]);

  /* =========================================================
     THEME APPLY
  ========================================================= */

  const handleThemeApply = (
    theme
  ) => {
    setSelectedTheme(theme);
    setIsThemeModalOpen(false);
  };

  /* =========================================================
     RENDER
  ========================================================= */

  return (
    <div
      className="
        flex
        h-full
        min-h-0
        w-full
        min-w-0
        overflow-hidden

        bg-white
        dark:bg-[#11161d]

        font-[Manrope]

        transition-colors
        duration-300
      "
    >
      {/* =================================================
          LEFT SETTINGS PANEL
      ================================================= */}

      <aside
        className="
          flex
          h-full
          min-h-0
          w-full
          min-w-0
          shrink-0
          flex-col
          overflow-hidden

          bg-[#f7f9fd]
          dark:bg-[#11161d]

          transition-colors
          duration-300

          md:w-[285px]

          lg:w-[305px]

          xl:w-[325px]

          2xl:w-[345px]
        "
      >
        {/* MAIN SETTINGS */}

        {activeSettingView ===
          "main" && (
          <MainSettings
            onBack={
              onBack ||
              (() =>
                window.history.back())
            }
            onSelectSetting={
              handleSettingClick
            }
          />
        )}

        {/* NOTIFICATIONS */}

        {activeSettingView ===
          "notifications" && (
          <NotificationsSettings
            notifications={
              notifications
            }
            onBack={() =>
              setActiveSettingView(
                "main"
              )
            }
            onToggle={
              handleNotificationToggle
            }
          />
        )}

        {/* PRIVACY */}

        {activeSettingView ===
          "privacy" && (
          <PrivacySettings
            privacyValues={
              privacyValues
            }
            readReceipts={
              readReceipts
            }
            blockedContacts={
              blockedContacts
            }
            onBack={() =>
              setActiveSettingView(
                "main"
              )
            }
            onOpenRadio={(view) =>
              setActiveSettingView(
                view
              )
            }
            onToggleReadReceipts={() =>
              setReadReceipts(
                (previous) =>
                  !previous
              )
            }
            onOpenBlocked={() =>
              setActiveSettingView(
                "privacy-blocked"
              )
            }
          />
        )}

        {/* PRIVACY RADIO VIEWS */}

        {currentRadioView && (
          <RadioSettingView
            title={
              currentRadioView.title
            }
            helperText={
              currentRadioView.helperText
            }
            options={
              privacyOptions
            }
            currentValue={
              privacyValues[
                currentRadioView.key
              ]
            }
            onChange={(value) =>
              updatePrivacyValue(
                currentRadioView.key,
                value
              )
            }
            onBack={() =>
              setActiveSettingView(
                "privacy"
              )
            }
          />
        )}

        {/* BLOCKED CONTACTS */}

        {activeSettingView ===
          "privacy-blocked" && (
          <BlockedContacts
            blockedContacts={
              blockedContacts
            }
            onBack={() =>
              setActiveSettingView(
                "privacy"
              )
            }
            onOpenModal={() =>
              setIsBlockModalOpen(
                true
              )
            }
            onUnblock={
              handleUnblockContact
            }
          />
        )}

        {/* SECURITY */}

        {activeSettingView ===
          "security" && (
          <SecuritySettings
            onBack={() =>
              setActiveSettingView(
                "main"
              )
            }
          />
        )}

        {/* CHAT WALLPAPER */}

        {activeSettingView ===
          "wallpaper" && (
          <ChatWallpaper
            selectedColor={
              selectedColor
            }
            setSelectedColor={
              setSelectedColor
            }
            onBack={() =>
              setActiveSettingView(
                "main"
              )
            }
          />
        )}

        {/* REQUEST ACCOUNT INFO */}

        {activeSettingView ===
          "request-info" && (
          <RequestAccountInfo
            onBack={() =>
              setActiveSettingView(
                "main"
              )
            }
          />
        )}

        {/* HELP */}

        {activeSettingView ===
          "help" && (
          <Help
            onBack={() =>
              setActiveSettingView(
                "main"
              )
            }
          />
        )}
      </aside>

      {/* =================================================
          RIGHT PANEL
      ================================================= */}

      <section
        className="
          relative
          hidden
          h-full
          min-h-0
          min-w-0
          flex-1
          overflow-hidden

          bg-white
          dark:bg-[#11161d]

          transition-colors
          duration-300

          md:flex
        "
      >
        {/* WALLPAPER PREVIEW */}

        {activeSettingView ===
        "wallpaper" ? (
          <WallpaperPreview
            color={selectedColor}
          />
        ) : (
          <div
            className="
              flex
              h-full
              min-h-0
              w-full
              min-w-0
              items-center
              justify-center
              overflow-hidden

              bg-white
              dark:bg-[#11161d]
            "
          >
            <EmptyState
              imgPath={
                emptyStateImage
              }
            />
          </div>
        )}

        {/* BLUE BOTTOM LINE */}

        <div
          className="
            absolute
            bottom-0
            left-0
            right-0
            z-20
            h-[5px]
            bg-[#5792f5]
          "
        />
      </section>

      {/* =================================================
          BLOCK NEW CONTACT MODAL
      ================================================= */}

      {isBlockModalOpen && (
        <BlockNewContactModal
          contacts={contacts}
          blockedContacts={
            blockedContacts
          }
          onClose={() =>
            setIsBlockModalOpen(
              false
            )
          }
          onBlock={
            handleBlockContact
          }
        />
      )}

      {/* =================================================
          THEME MODAL
      ================================================= */}

      {isThemeModalOpen && (
        <ThemeModal
          currentTheme={
            selectedTheme
          }
          onClose={() =>
            setIsThemeModalOpen(
              false
            )
          }
          onApply={
            handleThemeApply
          }
        />
      )}

      {/* =================================================
          KEYBOARD SHORTCUTS MODAL
      ================================================= */}

      {isShortcutsModalOpen && (
        <KeyboardShortcutsModal
          onClose={() =>
            setIsShortcutsModalOpen(
              false
            )
          }
        />
      )}
    </div>
  );
}

export default SettingsLayout;