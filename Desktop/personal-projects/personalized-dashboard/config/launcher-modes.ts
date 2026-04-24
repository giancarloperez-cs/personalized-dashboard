import type { LauncherMode } from "@/types";

export const LAUNCHER_MODES: LauncherMode[] = [
  {
    id: "coding",
    label: "CODING MODE",
    icon: "</>",
    accentColor: "cyan",
    apps: [
      {
        appName: "Visual Studio Code",
        appleScript: `
tell application "Visual Studio Code" to activate
delay 0.3
tell application "System Events"
  tell process "Code"
    set frontmost to true
  end tell
end tell`,
      },
      {
        appName: "Google Chrome",
        appleScript: `
tell application "Google Chrome" to activate
delay 0.3
tell application "System Events"
  tell process "Google Chrome"
    set frontmost to true
  end tell
end tell`,
      },
      {
        appName: "Terminal",
        appleScript: `
tell application "Terminal"
  activate
  if (count of windows) is 0 then
    do script ""
  end if
end tell`,
      },
    ],
  },
  {
    id: "research",
    label: "RESEARCH MODE",
    icon: "[?]",
    accentColor: "magenta",
    apps: [
      {
        appName: "Google Chrome",
        appleScript: `tell application "Google Chrome" to activate`,
      },
      {
        appName: "Notes",
        appleScript: `tell application "Notes" to activate`,
      },
    ],
  },
  {
    id: "homework",
    label: "HOMEWORK MODE",
    icon: "[HW]",
    accentColor: "blue",
    apps: [
      {
        appName: "Google Chrome",
        appleScript: `tell application "Google Chrome" to activate`,
      },
      {
        appName: "Visual Studio Code",
        appleScript: `tell application "Visual Studio Code" to activate`,
      },
      {
        appName: "Notes",
        appleScript: `tell application "Notes" to activate`,
      },
    ],
  },
  {
    id: "nutrifind",
    label: "NUTRIFIND MODE",
    icon: "[NF]",
    accentColor: "lime",
    apps: [
      {
        appName: "Google Chrome",
        appleScript: `
tell application "Google Chrome" to activate
delay 0.5
tell application "Google Chrome"
  open location "https://nutrifind.app"
end tell`,
      },
    ],
  },
  {
    id: "chill",
    label: "CHILL MODE",
    icon: "[~~]",
    accentColor: "blue",
    apps: [
      {
        appName: "Spotify",
        appleScript: `tell application "Spotify" to activate`,
      },
      {
        appName: "Google Chrome",
        appleScript: `tell application "Google Chrome" to activate`,
      },
    ],
  },
];
