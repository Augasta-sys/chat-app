import { useState } from "react";

import NavigationSidebar from "../components/layout/NavigationSidebar";
import CallLogList from "../components/calls/CallLogList";
import ActiveChat from "../components/chat/ActiveChat";

import AudioCallModal from "../components/chat/AudioCallModal";
import VideoCallModal from "../components/chat/VideoCallModal";

import { useProfile } from "../context/ProfileContext";

import {
  initialMessages,
} from "../data/chatData";

function Calls() {
  /* =====================================================
     PROFILE
  ====================================================== */

  const { profile } = useProfile();

  /* =====================================================
     ACTIVE CHAT
  ====================================================== */

  const [activeChat, setActiveChat] =
    useState(null);

  /* =====================================================
     AUDIO CALL
  ====================================================== */

  const [audioCallStatus, setAudioCallStatus] =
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
     SELECT PERSON
  ====================================================== */

  const handleSelectChat = (person) => {
    setActiveChat(person);
  };

  /* =====================================================
     START AUDIO CALL
  ====================================================== */

  const handleStartAudioCall = (person) => {
    if (!person) return;

    setAudioCallChat(person);
    setAudioCallStatus("connecting");

    setTimeout(() => {
      setAudioCallStatus("connected");
    }, 1200);
  };

  /* =====================================================
     HANG UP AUDIO
  ====================================================== */

  const handleHangUpAudio = () => {
    setAudioCallStatus("idle");
    setAudioCallChat(null);
  };

  /* =====================================================
     START VIDEO CALL
  ====================================================== */

  const handleStartVideoCall = (person) => {
    if (!person) return;

    setVideoCallChat(person);
    setIsVideoCallActive(true);
  };

  /* =====================================================
     HANG UP VIDEO
  ====================================================== */

  const handleHangUpVideo = () => {
    setIsVideoCallActive(false);
    setVideoCallChat(null);
  };

  /* =====================================================
     SELECTED PERSON'S MESSAGES
  ====================================================== */

  const activeMessages = activeChat
    ? initialMessages[activeChat.id] || []
    : [];

  /* =====================================================
     UI
  ====================================================== */

  return (
    <div
      className="
        flex
        h-screen
        min-h-0
        w-full
        overflow-hidden
        bg-white

        dark:bg-[#0f141b]
      "
    >
      {/* =================================================
          FAR LEFT NAVIGATION
      ================================================== */}

      <NavigationSidebar
        activeItem="calls"
      />

      {/* =================================================
          CALL LOG + CHAT
      ================================================== */}

      <main
        className="
          flex
          min-h-0
          min-w-0
          flex-1
          overflow-hidden
          bg-white

          dark:bg-[#0f141b]
        "
      >
        {/* =================================================
            CALL LOG
        ================================================== */}

        <CallLogList
          activeChat={activeChat}
          onSelectChat={handleSelectChat}
          onStartAudioCall={
            handleStartAudioCall
          }
          onStartVideoCall={
            handleStartVideoCall
          }
        />

        {/* =================================================
            RIGHT CHAT
        ================================================== */}

        <div
          className="
            min-h-0
            min-w-0
            flex-1
            overflow-hidden
            bg-white

            dark:bg-[#151c24]
          "
        >
          {activeChat ? (
            <ActiveChat
              chat={activeChat}
              messages={activeMessages}
              onStartAudioCall={
                handleStartAudioCall
              }
              onStartVideoCall={
                handleStartVideoCall
              }
            />
          ) : (
            <div
              className="
                flex
                h-full
                items-center
                justify-center
                bg-[#eef4fd]
                px-4
                text-center
                text-sm
                text-[#777d85]

                dark:bg-[#151c24]
                dark:text-[#9ca6b2]
              "
            >
              Select a person to view
              their chat
            </div>
          )}
        </div>
      </main>

      {/* =================================================
          AUDIO CALL MODAL
      ================================================== */}

      <AudioCallModal
        callStatus={audioCallStatus}
        chat={audioCallChat}
        profile={profile}
        onHangUp={handleHangUpAudio}
      />

      {/* =================================================
          VIDEO CALL MODAL
      ================================================== */}

      <VideoCallModal
        isVideoCallActive={
          isVideoCallActive
        }
        chat={videoCallChat}
        profile={profile}
        onHangUp={handleHangUpVideo}
      />
    </div>
  );
}

export default Calls;