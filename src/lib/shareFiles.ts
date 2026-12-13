import { Capacitor, registerPlugin } from "@capacitor/core";
import { Share } from "@capacitor/share";

// The app's own share menu on Android (android/.../ShareWindowPlugin.java):
// the app picked opens in a window of its own, so if it freezes (OneDrive
// did, December 2026) Inspecta stays usable. iPhone keeps @capacitor/share.
const ShareWindow = registerPlugin<{ share(o: { title?: string; files: string[] }): Promise<{ app: string }> }>("ShareWindow");

/** Opens the share menu with files already in the cache (lib/cacheFile).
 *  Rejects "Share canceled" when it's closed without picking an app. */
export async function shareFiles(title: string, uris: string[]): Promise<void> {
  if (Capacitor.getPlatform() === "android") {
    await ShareWindow.share({ title, files: uris });
    return;
  }
  await Share.share(uris.length === 1 ? { title, url: uris[0] } : { title, files: uris });
}
