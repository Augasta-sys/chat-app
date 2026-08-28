import NavigationSidebar from "../components/layout/NavigationSidebar";
import ProfilePanel from "../components/profile/ProfilePanel";
import EmptyState from "../components/common/EmptyState";

function Profile() {
  return (
    <main className="flex h-screen w-full overflow-hidden bg-white">
      <NavigationSidebar activeItem="profile" />

      <div className="min-w-0 flex-1 overflow-hidden pb-16 md:pb-0">
        <div className="flex h-full min-w-0">
          <ProfilePanel />
         <div
  className="
    relative
    flex
    min-h-0
    flex-1
    overflow-hidden
    bg-white
  "
>
  <EmptyState />

  {/* PROFILE PAGE BLUE LINE */}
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
</div>
        </div>
      </div>
    </main>
  );
}
export default Profile;