"use client";
import { useEffect } from "react";

const message = "You have unsaved changes. Leave this page without saving?";

// Asks before the editor leaves a page that has unsaved changes.
export function useLeaveWarning(dirty: boolean) {
  useEffect(() => {
    if (!dirty) return;
    // Reloading or closing the tab.
    const warn = (event: BeforeUnloadEvent) => {
      event.preventDefault();
      event.returnValue = "";
    };
    // Links inside the studio (top bar, logo, back link) change pages without unloading,
    // so ask before following them. Runs before Next's Link handler.
    const leaveByLink = (event: MouseEvent) => {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      )
        return;
      const link = (event.target as Element | null)?.closest?.("a[href]");
      if (!(link instanceof HTMLAnchorElement)) return;
      if (link.closest('[contenteditable="true"]')) return;
      if (link.target && link.target !== "_self") return;
      if (link.origin !== window.location.origin || link.hasAttribute("download"))
        return;
      if (link.pathname === window.location.pathname) return;
      if (!window.confirm(message)) {
        event.preventDefault();
        event.stopPropagation();
      }
    };
    // Forms that leave the page (Sign out) carry data-leaves-page; saving forms don't.
    const leaveBySubmit = (event: SubmitEvent) => {
      const form = event.target as HTMLFormElement | null;
      if (!form?.hasAttribute("data-leaves-page")) return;
      if (!window.confirm(message)) {
        event.preventDefault();
        event.stopPropagation();
      }
    };
    window.addEventListener("beforeunload", warn);
    document.addEventListener("click", leaveByLink, true);
    document.addEventListener("submit", leaveBySubmit, true);
    return () => {
      window.removeEventListener("beforeunload", warn);
      document.removeEventListener("click", leaveByLink, true);
      document.removeEventListener("submit", leaveBySubmit, true);
    };
  }, [dirty]);
}
