import { useState } from "react";
import { ChevronLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";

import FloatingInput from "./FloatingInput";
import FloatingTextarea from "./FloatingTextarea";

import { useProfile } from "../../context/ProfileContext";

function ProfilePanel() {
  const navigate = useNavigate();

  const {
    profile,
    updateProfileName,
    updateProfileImage,
    updateProfileAbout,
  } = useProfile();

  const [name, setName] = useState(
    profile.name || ""
  );

  const [about, setAbout] = useState(
    profile.about || ""
  );

  const [saved, setSaved] = useState(false);

  /* =========================================================
     NAME CHANGE
  ========================================================= */

  const handleNameChange = (event) => {
    setName(event.target.value);
    setSaved(false);
  };

  /* =========================================================
     ABOUT CHANGE
  ========================================================= */

  const handleAboutChange = (event) => {
    setAbout(event.target.value);
    setSaved(false);
  };

  /* =========================================================
     SAVE PROFILE
  ========================================================= */

  const handleSave = () => {
    const updatedName = name.trim();
    const updatedAbout = about.trim();

    updateProfileName(updatedName);
    updateProfileAbout(updatedAbout);

    setName(updatedName);
    setAbout(updatedAbout);

    setSaved(true);

    setTimeout(() => {
      setSaved(false);
    }, 2000);
  };

  /* =========================================================
     BACK
  ========================================================= */

  const handleBack = () => {
    if (window.history.length > 1) {
      navigate(-1);
    } else {
      navigate("/");
    }
  };

  /* =========================================================
     PROFILE IMAGE
  ========================================================= */

  const handleImageChange = (event) => {
    const file = event.target.files?.[0];

    if (!file) {
      return;
    }

    const reader = new FileReader();

    reader.onloadend = () => {
      updateProfileImage(reader.result);
    };

    reader.readAsDataURL(file);

    setSaved(false);
  };

  return (
    <section
      className="
        flex
        h-[calc(100vh-64px)]
        w-full
        flex-col
        overflow-hidden

        bg-[#f7f9fd]
        dark:bg-[#11161d]

        transition-colors
        duration-300

        md:h-screen
        md:w-[385px]
        md:flex-shrink-0

        md:border-r
        md:border-[#d9dde5]
        md:dark:border-[#293444]
      "
    >
      {/* =====================================================
          HEADER
      ===================================================== */}

      <header
        className="
          flex
          h-[82px]
          shrink-0
          items-center
          gap-4
          px-6

          transition-colors
          duration-300

          md:h-[104px]
          md:gap-5
          md:px-7
        "
      >
        <button
          type="button"
          onClick={handleBack}
          aria-label="Go back"
          className="
            flex
            h-9
            w-9
            shrink-0
            items-center
            justify-center
            text-[#4c515a]
            dark:text-[#c3cad4]
            transition-colors
            hover:text-[#5792f5]
          "
        >
          <ChevronLeft
            size={31}
            strokeWidth={2.5}
          />
        </button>

        <h1
          className="
            text-[27px]
            font-extrabold
            leading-none
            tracking-[-0.6px]

            text-black
            dark:text-white

            transition-colors
            duration-300

            md:text-[30px]
          "
        >
          Profile
        </h1>
      </header>

      {/* =====================================================
          PROFILE CONTENT
      ===================================================== */}

      <div
        className="
          min-h-0
          flex-1
          overflow-y-auto
          overflow-x-hidden
          px-5
          pb-8

          [scrollbar-width:none]
          [-ms-overflow-style:none]
          [&::-webkit-scrollbar]:hidden

          md:px-[40px]
        "
      >
        <div
          className="
            mx-auto
            flex
            w-full
            max-w-[320px]
            flex-col
            items-center

            md:max-w-none
          "
        >
          {/* =================================================
              AVATAR
          ================================================== */}

          <div
            className="
              relative
              mt-[8px]
              h-[104px]
              w-[104px]
              shrink-0
              overflow-hidden
              rounded-full

              md:mt-[14px]
              md:h-[120px]
              md:w-[120px]
            "
          >
            {profile.image ? (
              <img
                src={profile.image}
                alt={
                  profile.name ||
                  "Profile"
                }
                className="
                  h-full
                  w-full
                  object-cover
                "
              />
            ) : (
              <div
                className="
                  flex
                  h-full
                  w-full
                  items-center
                  justify-center
                  bg-[#5792f5]
                  text-3xl
                  font-bold
                  text-white
                "
              >
                {profile.name
                  ?.charAt(0)
                  ?.toUpperCase() || "Y"}
              </div>
            )}

            {/* Hidden file input */}

            <input
              id="profile-image"
              type="file"
              accept="image/*"
              onChange={handleImageChange}
              className="hidden"
            />
          </div>

          {/* =================================================
              CHANGE PHOTO
          ================================================== */}

          <label
            htmlFor="profile-image"
            className="
              mt-3
              cursor-pointer
              text-[12px]
              font-semibold
              text-[#5792f5]
              transition-colors
              hover:text-[#3567f6]

              md:text-[13px]
            "
          >
            Change photo
          </label>

          {/* =================================================
              NAME
          ================================================== */}

          <div
            className="
              mt-[22px]
              w-full

              md:mt-[22px]
            "
          >
            <FloatingInput
              label="Name"
              value={name}
              onChange={handleNameChange}
              active
            />

            <p
              className="
                mt-[12px]
                text-[13px]
                font-medium
                leading-[18px]

                text-[#777b82]
                dark:text-[#9aa5b4]

                transition-colors
                duration-300

                md:mt-[17px]
                md:text-[14px]
                md:leading-[20px]
              "
            >
              This name is visible to your contacts
            </p>
          </div>

          {/* =================================================
              ABOUT
          ================================================== */}

          <div
            className="
              mt-[18px]
              w-full

              md:mt-[24px]
            "
          >
            <FloatingTextarea
              label="About"
              value={about}
              onChange={handleAboutChange}
            />
          </div>

          {/* =================================================
              SAVE ROW
          ================================================== */}

          <div
            className="
              mt-[12px]
              flex
              w-full
              items-center
              justify-between
              gap-3

              md:mt-[22px]
            "
          >
            {/* Success message */}

            <span
              className={`
                min-w-0
                flex-1
                text-[11px]
                font-semibold
                transition-opacity

                ${
                  saved
                    ? "opacity-100 text-[#5792f5]"
                    : "opacity-0"
                }

                sm:text-[12px]
              `}
            >
              Saved successfully
            </span>

            {/* Save button */}

            <button
              type="button"
              onClick={handleSave}
              className="
                h-[38px]
                w-[120px]
                shrink-0
                rounded-[8px]
                border
                border-[#5792f5]
                bg-transparent
                text-[15px]
                font-bold
                text-[#5792f5]
                transition-all
                duration-200

                hover:bg-[#5792f5]
                hover:text-white

                active:scale-[0.98]

                md:h-[49px]
                md:w-[150px]
              "
            >
              Save
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ProfilePanel;