import NavigationSidebar from "../components/layout/NavigationSidebar";
import SettingsLayout from "../components/settings/SettingsLayout";

function Settings() {
  return (
    <div className="flex h-screen min-h-0 w-full overflow-hidden">
      {/* LEFTMOST NAVIGATION — ONLY ONCE */}
      <NavigationSidebar activeItem="settings" />

      {/* SETTINGS + EMPTY STATE */}
      <main className="flex min-w-0 flex-1 overflow-hidden">
        <SettingsLayout />
      </main>
    </div>
  );
}

export default Settings;