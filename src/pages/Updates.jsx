import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";

import NavigationSidebar from "../components/layout/NavigationSidebar";
import UpdatesList from "../components/updates/UpdatesList";
import StatusViewer from "../components/updates/StatusViewer";

/*
 * ============================================================
 * DEFAULT STATUS DATA
 * ============================================================
 */

const initialStatuses = [
  {
    id: "pink-panda",
    name: "Pink Panda (Me)",
    avatar:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=300&q=85",
    time: "Just now",
    seen: false,
    own: true,

    /*
     * Start with no uploaded status.
     *
     * This is important:
     * We don't show duplicate images before
     * the user actually uploads something.
     */
    images: [],
    text: "",
  },

  {
    id: "dog-hat",
    name: "Dog Hat",
    avatar:
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=300&q=85",
    time: "50 min",
    seen: false,
    own: false,

    images: [
      "https://images.unsplash.com/photo-1511818966892-d7d671e672a2?auto=format&fit=crop&w=900&q=85",
      "https://images.unsplash.com/photo-1500534623283-312aade485b7?auto=format&fit=crop&w=900&q=85",
      "https://images.unsplash.com/photo-1518005020951-eccb494ad742?auto=format&fit=crop&w=900&q=85",
    ],

    text: "",
  },

  {
    id: "cute-turtle",
    name: "Cute Turtle",
    avatar:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=85",
    time: "2 hr",
    seen: false,
    own: false,

    images: [
      "https://images.unsplash.com/photo-1510798831971-661eb04b3739?auto=format&fit=crop&w=900&q=85",
    ],

    text: "",
  },

  {
    id: "cool-spirit",
    name: "Cool Spirit",
    avatar:
      "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=300&q=85",
    time: "3 hr",
    seen: true,
    own: false,

    images: [
      "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=900&q=85",
    ],

    text: "",
  },

  {
    id: "strange-cat",
    name: "Strange Cat",
    avatar:
      "https://images.unsplash.com/photo-1507591064344-4c6ce005b128?auto=format&fit=crop&w=300&q=85",
    time: "Yesterday",
    seen: true,
    own: false,

    images: [
      "https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=900&q=85",
    ],

    text: "",
  },
];

/*
 * ============================================================
 * COMPONENT
 * ============================================================
 */

function Updates() {
  const navigate = useNavigate();

  /*
   * ==========================================================
   * STATUS LIST
   * ==========================================================
   */

  const [statuses, setStatuses] =
    useState(initialStatuses);

  /*
   * ==========================================================
   * VIEWER
   *
   * empty
   * viewing
   * editing
   * ==========================================================
   */

  const [viewerState, setViewerState] =
    useState("empty");

  /*
   * Currently opened status.
   */

  const [selectedStatus, setSelectedStatus] =
    useState(null);

  /*
   * Current image in a status.
   */

  const [currentImageIndex, setCurrentImageIndex] =
    useState(0);

  /*
   * ==========================================================
   * MY STATUS DRAFT
   * ==========================================================
   */

  const [draftImages, setDraftImages] =
    useState([]);

  const [draftText, setDraftText] =
    useState("");

  /*
   * ==========================================================
   * CURRENT MY STATUS
   *
   * Only one "Pink Panda (Me)" item exists.
   * New uploads replace/update this status.
   * ==========================================================
   */

  const myStatus = useMemo(
    () =>
      statuses.find(
        (status) => status.own
      ),
    [statuses]
  );

  /*
   * ==========================================================
   * UPLOAD STATUS
   *
   * + button calls this through UpdatesList.
   *
   * Multiple selected images are placed into the
   * editing state.
   * ==========================================================
   */

  const handleUploadStatus = (files) => {
    if (!files?.length) {
      return;
    }

    const imageFiles = Array.from(files).filter(
      (file) =>
        file.type.startsWith("image/")
    );

    if (!imageFiles.length) {
      return;
    }

    const uploadedImages =
      imageFiles.map((file) => ({
        id: `${Date.now()}-${Math.random()}`,
        file,
        url: URL.createObjectURL(file),
      }));

    /*
     * Add newly selected images to the existing
     * draft instead of displaying them twice.
     */

    setDraftImages((previous) => [
      ...previous,
      ...uploadedImages,
    ]);

    setDraftText("");

    setCurrentImageIndex(0);

    /*
     * Show the uploader immediately
     * in the RIGHT COLUMN.
     */

    setViewerState("editing");

    /*
     * Temporary draft status.
     */

    setSelectedStatus({
      id: "pink-panda-draft",
      name: "Pink Panda (Me)",
      avatar:
        "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=300&q=85",
      time: "Just now",
      seen: false,
      own: true,
      images: uploadedImages.map(
        (image) => image.url
      ),
      text: "",
    });
  };

  /*
   * ==========================================================
   * OPEN SOMEONE'S STATUS
   * ==========================================================
   */

  const handleOpenStatus = (status) => {
    if (!status?.images?.length) {
      return;
    }

    /*
     * Mark the status as seen.
     */

    if (!status.own) {
      setStatuses((previous) =>
        previous.map((item) =>
          item.id === status.id
            ? {
                ...item,
                seen: true,
              }
            : item
        )
      );
    }

    setSelectedStatus(status);
    setCurrentImageIndex(0);
    setViewerState("viewing");
  };

  /*
   * ==========================================================
   * OPEN MY STATUS FOR VIEWING
   * ==========================================================
   */

  const handleEditStatus = () => {
    if (
      !myStatus ||
      !myStatus.images?.length
    ) {
      /*
       * If there is no uploaded status yet,
       * clicking Me simply does nothing.
       *
       * User should use + to upload.
       */

      return;
    }

    setSelectedStatus(myStatus);
    setCurrentImageIndex(0);
    setViewerState("viewing");
  };

  /*
   * ==========================================================
   * REMOVE ONE DRAFT IMAGE
   * ==========================================================
   */

  const handleRemoveDraftImage = (imageId) => {
    setDraftImages((previous) => {
      const imageToRemove =
        previous.find(
          (image) => image.id === imageId
        );

      if (imageToRemove?.url) {
        URL.revokeObjectURL(
          imageToRemove.url
        );
      }

      const remaining =
        previous.filter(
          (image) =>
            image.id !== imageId
        );

      /*
       * If there are no images left,
       * leave editing mode.
       */

      if (!remaining.length) {
        setViewerState("empty");
        setSelectedStatus(null);
        setCurrentImageIndex(0);
      }

      return remaining;
    });
  };

  /*
   * ==========================================================
   * PUBLISH MY STATUS
   *
   * THIS IS THE IMPORTANT SEND FUNCTION.
   * ==========================================================
   */

  const handlePublishStatus = () => {
    /*
     * Don't publish an empty status.
     */

    if (!draftImages.length) {
      return;
    }

    const publishedImages =
      draftImages.map(
        (image) => image.url
      );

    const publishedStatus = {
      id: "pink-panda",
      name: "Pink Panda (Me)",
      avatar:
        "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=300&q=85",
      time: "Just now",
      seen: false,
      own: true,

      images: publishedImages,

      text: draftText.trim(),
      createdAt: Date.now(),
    };

    /*
     * ======================================================
     * UPDATE THE EXISTING MY STATUS.
     *
     * We DO NOT add another Pink Panda item.
     *
     * This prevents:
     *
     * Pink Panda
     * Pink Panda
     *
     * from appearing twice.
     * ======================================================
     */

    setStatuses((previous) =>
      previous.map((status) =>
        status.own
          ? publishedStatus
          : status
      )
    );

    /*
     * ======================================================
     * SHOW THE NEWLY PUBLISHED STATUS
     * IN THE SAME RIGHT COLUMN.
     * ======================================================
     */

    setSelectedStatus(
      publishedStatus
    );

    setCurrentImageIndex(0);

    setViewerState("viewing");

    /*
     * Clear ONLY the draft.
     *
     * The published status still contains
     * the image URLs.
     */

    setDraftImages([]);
    setDraftText("");
  };

  /*
   * ==========================================================
   * CLOSE VIEWER
   * ==========================================================
   */

  const handleCloseViewer = () => {
    setViewerState("empty");
    setSelectedStatus(null);
    setCurrentImageIndex(0);

    /*
     * Don't clear published status here.
     */
  };

  /*
   * ==========================================================
   * PREVIOUS IMAGE
   * ==========================================================
   */

  const handlePrevious = () => {
    if (
      !selectedStatus?.images?.length
    ) {
      return;
    }

    setCurrentImageIndex(
      (previous) =>
        previous === 0
          ? selectedStatus.images
              .length - 1
          : previous - 1
    );
  };

  /*
   * ==========================================================
   * NEXT IMAGE
   * ==========================================================
   */

  const handleNext = () => {
    if (
      !selectedStatus?.images?.length
    ) {
      return;
    }

    setCurrentImageIndex(
      (previous) =>
        previous ===
        selectedStatus.images.length - 1
          ? 0
          : previous + 1
    );
  };

  /*
   * ==========================================================
   * 30 SECOND WHATSAPP-STYLE STATUS TIMER
   *
   * Every image automatically moves to the next
   * image after 30 seconds.
   *
   * If it is the final image, the viewer closes.
   * ==========================================================
   */

  useEffect(() => {
    if (
      viewerState !== "viewing" ||
      !selectedStatus?.images?.length
    ) {
      return;
    }

    const timer = setTimeout(() => {
      if (
        currentImageIndex <
        selectedStatus.images.length - 1
      ) {
        setCurrentImageIndex(
          (previous) => previous + 1
        );
      } else {
        /*
         * Final image completed.
         */

        setViewerState("empty");
        setSelectedStatus(null);
        setCurrentImageIndex(0);
      }
    }, 30000);

    return () => {
      clearTimeout(timer);
    };
  }, [
    viewerState,
    selectedStatus,
    currentImageIndex,
  ]);

  /*
   * ==========================================================
   * CLEAN UP OBJECT URLS
   * ==========================================================
   */

  useEffect(() => {
    return () => {
      draftImages.forEach((image) => {
        if (image.url) {
          URL.revokeObjectURL(
            image.url
          );
        }
      });
    };
  }, []);

  /*
   * ==========================================================
   * BACK BUTTON
   * ==========================================================
   */

  const handleBack = () => {
    /*
     * If opened from /updates,
     * return to previous page.
     */

    navigate(-1);
  };

  /*
   * ==========================================================
   * RENDER
   * ==========================================================
   */

  return (
    <main
      className="
        flex
        h-screen
        w-full
        min-h-0
        overflow-hidden
        bg-white
      "
    >
      {/* =====================================================
          MAIN NAVIGATION
      ===================================================== */}

      <NavigationSidebar
        activeItem="chats"
      />

      {/* =====================================================
          UPDATES APPLICATION
      ===================================================== */}

      <div
        className="
          flex
          min-h-0
          min-w-0
          flex-1
          overflow-hidden
          pb-[64px]

          md:pb-0
        "
      >
        <div
          className="
            relative
            flex
            h-full
            min-h-0
            min-w-0
            flex-1
            overflow-hidden
          "
        >
          {/* =================================================
              LEFT STATUS LIST
          ================================================= */}

          <div
            className={`
              h-full
              min-h-0
              w-full
              min-w-0
              flex-shrink-0

              md:w-[300px]

              lg:w-[320px]

              xl:w-[340px]

              2xl:w-[360px]

              ${
                viewerState !== "empty"
                  ? "hidden md:block"
                  : "block"
              }
            `}
          >
            <UpdatesList
              statuses={statuses}
              onOpenStatus={
                handleOpenStatus
              }
              onEditStatus={
                handleEditStatus
              }
              onUploadStatus={
                handleUploadStatus
              }
            />
          </div>

          {/* =================================================
              RIGHT STATUS VIEWER
          ================================================= */}

          <div
            className={`
              relative
              h-full
              min-h-0
              min-w-0
              flex-1
              overflow-hidden

              ${
                viewerState === "empty"
                  ? "hidden md:block"
                  : "block"
              }
            `}
          >
            <StatusViewer
              viewerState={
                viewerState
              }

              status={
                selectedStatus
              }

              currentImageIndex={
                currentImageIndex
              }

              draftImages={
                draftImages
              }

              draftText={
                draftText
              }

              setDraftText={
                setDraftText
              }

              onPublish={
                handlePublishStatus
              }

              onRemoveDraftImage={
                handleRemoveDraftImage
              }

              onClose={
                handleCloseViewer
              }

              onPrevious={
                handlePrevious
              }

              onNext={
                handleNext
              }
            />
          </div>

          {/* =================================================
              MOBILE VIEWER

              The viewer already takes over the screen
              through StatusViewer.
          ================================================= */}
        </div>
      </div>
    </main>
  );
}

export default Updates;