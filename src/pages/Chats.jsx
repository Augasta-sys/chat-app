import { useEffect, useState } from "react";

import NavigationSidebar from "../components/layout/NavigationSidebar";
import ChatList from "../components/chat/ChatList";
import ActiveChat from "../components/chat/ActiveChat";
import EmptyChatState from "../components/chat/EmptyChatState";

import AudioCallModal from "../components/chat/AudioCallModal";
import VideoCallModal from "../components/chat/VideoCallModal";

import ContactInfo from "../components/chat/ContactInfo";
import StarredMessagesPanel from "../components/chat/StarredMessagesPanel";
import SharedMediaPanel from "../components/chat/SharedMediaPanel";

import { useProfile } from "../context/ProfileContext";

import {
  chats as initialChats,
  initialMessages,
} from "../data/chatData";

function Chats() {
  /* =====================================================
     PROFILE
  ====================================================== */

  const { profile } = useProfile();

  /* =====================================================
     ACTIVE CHAT
  ====================================================== */

  const [chats, setChats] = useState(initialChats);

  const [activeChat, setActiveChat] =
    useState(null);

  /* =====================================================
     MESSAGES
  ====================================================== */

  const [messagesByChat, setMessagesByChat] =
    useState(initialMessages);

  /* =====================================================
     AUDIO CALL
  ====================================================== */

  const [callStatus, setCallStatus] =
    useState("idle");

  const [audioCallChat, setAudioCallChat] =
    useState(null);

  /* =====================================================
     VIDEO CALL
  ====================================================== */

  const [isVideoCallActive, setIsVideoCallActive] =
    useState(false);

  const [videoCallChat, setVideoCallChat] =
    useState(null);

  /* =====================================================
     CONTACT INFO
  ====================================================== */

  const [isContactInfoOpen, setIsContactInfoOpen] =
    useState(false);

  /* =====================================================
     STARRED MESSAGES
  ====================================================== */

  const [
    isStarredMessagesOpen,
    setIsStarredMessagesOpen,
  ] = useState(false);

  /* =====================================================
     SHARED MEDIA / LINKS / DOCS
  ====================================================== */

  const [
    isSharedMediaOpen,
    setIsSharedMediaOpen,
  ] = useState(false);

  const [sharedMediaTab, setSharedMediaTab] =
    useState("media");

  /* =====================================================
     MUTED CONTACTS
  ====================================================== */

  const [mutedChats, setMutedChats] =
    useState({});

  /* =====================================================
     BLOCKED CONTACTS
  ====================================================== */

  const [blockedChats, setBlockedChats] =
    useState({});

  /* =====================================================
     SEND MESSAGE
  ====================================================== */

  const handleSendMessage = (
    text,
    attachment = null
  ) => {
    if (!activeChat) return;

    if (blockedChats[activeChat.id]) {
      return;
    }

    const newMessage = {
      id: Date.now(),
      type: attachment
        ? "file"
        : "sent",
      text,
      fileName: attachment?.name,
      time: new Date().toLocaleTimeString(
        [],
        {
          hour: "2-digit",
          minute: "2-digit",
        }
      ),
    };

    setMessagesByChat((previous) => ({
      ...previous,

      [activeChat.id]: [
        ...(previous[activeChat.id] || []),
        newMessage,
      ],
    }));
  };

  /* =====================================================
     ACTIVE MESSAGES
  ====================================================== */

  const activeMessages = activeChat
    ? messagesByChat[activeChat.id] || []
    : [];

  /* =====================================================
     SELECT CHAT
  ====================================================== */

  const handleSelectChat = (chat) => {
    // Don't change conversations while a call is active
    if (
      callStatus !== "idle" ||
      isVideoCallActive
    ) {
      return;
    }

    // Open conversation
    setActiveChat(chat);

    // Mark conversation as READ
    setChats((previousChats) =>
      previousChats.map((item) =>
        item.id === chat.id
          ? {
              ...item,
              unread: 0,
            }
          : item
      )
    );

    // Make sure conversation has messages
    setMessagesByChat((previous) => {
      if (previous[chat.id]) {
        return previous;
      }

      return {
        ...previous,

        [chat.id]: [
          {
            id: Date.now(),
            type: "received",
            text:
              chat.message ||
              "Hi 👋",
            time:
              chat.time ||
              "9:36",
          },
          {
            id: Date.now() + 1,
            type: "sent",
            text:
              "Hi! Nice to hear from you.",
            time: "9:37",
          },
        ],
      };
    });
  };

  /* =====================================================
     OPEN CONTACT INFO
  ====================================================== */

  const handleOpenContactInfo = () => {
    if (!activeChat) return;

    setIsStarredMessagesOpen(false);
    setIsSharedMediaOpen(false);

    setIsContactInfoOpen(true);
  };

  /* =====================================================
     CLOSE CONTACT INFO
  ====================================================== */

  const handleCloseContactInfo = () => {
    setIsContactInfoOpen(false);
  };

  /* =====================================================
     OPEN STARRED MESSAGES
  ====================================================== */

  const handleOpenStarredMessages = () => {
    if (!activeChat) return;

    setIsContactInfoOpen(false);
    setIsSharedMediaOpen(false);

    setIsStarredMessagesOpen(true);
  };

  /* =====================================================
     BACK FROM STARRED → CONTACT INFO
  ====================================================== */

  const handleBackFromStarredMessages = () => {
    setIsStarredMessagesOpen(false);
    setIsSharedMediaOpen(false);

    setIsContactInfoOpen(true);
  };

  /* =====================================================
     OPEN MEDIA / LINKS / DOCS
  ====================================================== */

  const handleOpenSharedContent = (
    type = "media"
  ) => {
    if (!activeChat) return;

    setSharedMediaTab(type);

    setIsContactInfoOpen(false);
    setIsStarredMessagesOpen(false);

    setIsSharedMediaOpen(true);
  };

  /* =====================================================
     BACK FROM MEDIA / LINKS / DOCS
     → CONTACT INFO
  ====================================================== */

  const handleBackFromSharedMedia = () => {
    setIsSharedMediaOpen(false);
    setIsContactInfoOpen(true);
  };

  /* =====================================================
     MUTE / UNMUTE
  ====================================================== */

  const handleToggleMute = () => {
    if (!activeChat) return;

    setMutedChats((previous) => ({
      ...previous,

      [activeChat.id]:
        !previous[activeChat.id],
    }));
  };

  /* =====================================================
     BLOCK CONTACT
  ====================================================== */

  const handleBlockContact = () => {
    if (!activeChat) return;

    setBlockedChats((previous) => ({
      ...previous,

      [activeChat.id]: true,
    }));

    setIsContactInfoOpen(false);
  };

  /* =====================================================
     DELETE CHAT / MESSAGES
  ====================================================== */

  const handleDeleteChat = () => {
    if (!activeChat) return;

    setMessagesByChat((previous) => ({
      ...previous,

      [activeChat.id]: [],
    }));

    setIsContactInfoOpen(false);
  };

  /* =====================================================
     START AUDIO CALL

     Works from:
     1. ChatHeader
     2. ContactInfo
  ====================================================== */

  const handleStartAudioCall = (
    person = activeChat
  ) => {
    if (!person) return;

    if (callStatus !== "idle") {
      return;
    }

    if (isVideoCallActive) {
      return;
    }

    // Store exact person being called
    setAudioCallChat(person);

    // Close other panels
    setIsContactInfoOpen(false);
    setIsStarredMessagesOpen(false);
    setIsSharedMediaOpen(false);

    // Start call
    setCallStatus("connecting");
  };

  /* =====================================================
     AUDIO CONNECTING → CONNECTED
  ====================================================== */

  useEffect(() => {
    if (callStatus !== "connecting") {
      return;
    }

    const timer = setTimeout(() => {
      setCallStatus("connected");
    }, 2000);

    return () => {
      clearTimeout(timer);
    };
  }, [callStatus]);

  /* =====================================================
     HANG UP AUDIO
  ====================================================== */

  const handleHangUpAudioCall = () => {
    setCallStatus("idle");
    setAudioCallChat(null);
  };

  /* =====================================================
     START VIDEO CALL

     Works from:
     1. ChatHeader
     2. ContactInfo
  ====================================================== */

  const handleStartVideoCall = (
    person = activeChat
  ) => {
    if (!person) return;

    if (isVideoCallActive) {
      return;
    }

    if (callStatus !== "idle") {
      return;
    }

    // Store exact person being called
    setVideoCallChat(person);

    // Close other panels
    setIsContactInfoOpen(false);
    setIsStarredMessagesOpen(false);
    setIsSharedMediaOpen(false);

    // Start video call
    setIsVideoCallActive(true);
  };

  /* =====================================================
     HANG UP VIDEO
  ====================================================== */

  const handleHangUpVideoCall = () => {
    setIsVideoCallActive(false);
    setVideoCallChat(null);
  };

  /* =====================================================
     BACK TO CHAT LIST
  ====================================================== */

  const handleBackToChats = () => {
    // Stop audio call
    setCallStatus("idle");
    setAudioCallChat(null);

    // Stop video call
    setIsVideoCallActive(false);
    setVideoCallChat(null);

    // Close panels
    setIsContactInfoOpen(false);
    setIsStarredMessagesOpen(false);
    setIsSharedMediaOpen(false);

    // Return to chat list
    setActiveChat(null);
  };

  /* =====================================================
     RENDER
  ====================================================== */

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
          GLOBAL SIDEBAR
      ====================================================== */}

      <NavigationSidebar
        activeItem="chats"
      />

      {/* =====================================================
          CHAT APPLICATION
      ====================================================== */}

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
            flex
            h-full
            min-h-0
            min-w-0
            flex-1
            overflow-hidden
          "
        >
          {/* =====================================================
              CHAT LIST
          ====================================================== */}

          <div
            className={`
              h-full
              min-h-0
              w-full
              min-w-0

              md:block
              md:w-[300px]
              md:flex-shrink-0

              lg:w-[320px]
              xl:w-[340px]
              2xl:w-[360px]

              ${
                activeChat
                  ? "hidden"
                  : "block"
              }
            `}
          >
            <ChatList
              chats={chats}
              activeChat={activeChat}
              onSelectChat={
                handleSelectChat
              }
            />
          </div>

          {/* =====================================================
              CHAT + RIGHT PANELS
          ====================================================== */}

          <div
            className="
              flex
              h-full
              min-h-0
              min-w-0
              flex-1
              overflow-hidden
            "
          >
            {/* =====================================================
                ACTIVE CHAT
            ====================================================== */}

            <div
              className={`
                relative
                h-full
                min-h-0
                min-w-0
                flex-1
                overflow-hidden

                ${
                  activeChat
                    ? "block"
                    : "hidden md:block"
                }
              `}
            >
              {activeChat ? (
                <ActiveChat
                  chat={activeChat}
                  messages={activeMessages}
                  onBack={
                    handleBackToChats
                  }
                  onSend={
                    handleSendMessage
                  }
                  onStartAudioCall={
                    handleStartAudioCall
                  }
                  onStartVideoCall={
                    handleStartVideoCall
                  }
                  onOpenContactInfo={
                    handleOpenContactInfo
                  }
                  isVideoCallActive={
                    isVideoCallActive
                  }
                  videoCallChat={
                    videoCallChat
                  }
                  onHangUpVideoCall={
                    handleHangUpVideoCall
                  }
                />
              ) : (
                <EmptyChatState />
              )}
            </div>

            {/* =====================================================
                CONTACT INFO
            ====================================================== */}

            {activeChat && (
              <ContactInfo
                isOpen={
                  isContactInfoOpen
                }
                onClose={
                  handleCloseContactInfo
                }
                contact={activeChat}
                onStartVideoCall={
                  handleStartVideoCall
                }
                onStartAudioCall={
                  handleStartAudioCall
                }
                onOpenSharedContent={
                  handleOpenSharedContent
                }
                onOpenStarredMessages={
                  handleOpenStarredMessages
                }
                isMuted={
                  !!mutedChats[
                    activeChat.id
                  ]
                }
                onToggleMute={
                  handleToggleMute
                }
                isBlocked={
                  !!blockedChats[
                    activeChat.id
                  ]
                }
                onBlock={
                  handleBlockContact
                }
                onDelete={
                  handleDeleteChat
                }
              />
            )}

            {/* =====================================================
                SHARED MEDIA / LINKS / DOCS
            ====================================================== */}

            {activeChat && (
              <SharedMediaPanel
                isOpen={
                  isSharedMediaOpen
                }
                onBack={
                  handleBackFromSharedMedia
                }
                initialTab={
                  sharedMediaTab
                }
              />
            )}

            {/* =====================================================
                STARRED MESSAGES
            ====================================================== */}

            {activeChat && (
              <StarredMessagesPanel
                isOpen={
                  isStarredMessagesOpen
                }
                onBack={
                  handleBackFromStarredMessages
                }
                messages={
                  activeMessages
                }
              />
            )}
          </div>
        </div>
      </div>

      {/* =====================================================
          AUDIO CALL MODAL

          IMPORTANT:
          profile is passed here so the
          "You" avatar uses your actual
          profile image.
      ====================================================== */}

      <AudioCallModal
        callStatus={callStatus}
        chat={audioCallChat}
        profile={profile}
        onHangUp={
          handleHangUpAudioCall
        }
      />

      {/* =====================================================
          VIDEO CALL MODAL

          profile is also passed here so
          your self-view can use the
          current profile image.
      ====================================================== */}

      <VideoCallModal
        isVideoCallActive={
          isVideoCallActive
        }
        chat={videoCallChat}
        profile={profile}
        onHangUp={
          handleHangUpVideoCall
        }
      />
    </main>
  );
}

export default Chats;