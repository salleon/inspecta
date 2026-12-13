package au.com.inspecta.app;

import android.os.Bundle;
import android.os.SystemClock;
import android.util.Log;
import android.view.KeyEvent;
import android.webkit.RenderProcessGoneDetail;
import android.webkit.WebView;
import androidx.annotation.RequiresApi;
import com.getcapacitor.BridgeActivity;
import com.getcapacitor.WebViewListener;

public class MainActivity extends BridgeActivity {
    // when the app last brought its screen back (see onCreate)
    private static long lastRecoveryMs = 0;

    @Override
    public void onCreate(Bundle savedInstanceState) {
        // the app's own plugins, registered before the bridge starts
        registerPlugin(GalleryPlugin.class);
        registerPlugin(NativeCameraPlugin.class);
        registerPlugin(ShareWindowPlugin.class);
        super.onCreate(savedInstanceState);

        // Android can shut down the page's renderer to free memory while
        // another app is open (OneDrive after sharing a big PDF or photos
        // zip). Left alone the app comes back black and stuck, so start the
        // screen afresh instead; everything is saved on the phone, and the
        // file already handed over is in the cache. A renderer that keeps
        // crashing within 10 s is left to crash, rather than loop.
        bridge.addWebViewListener(new WebViewListener() {
            @Override
            @RequiresApi(26) // only ever called from Android 8 on
            public boolean onRenderProcessGone(WebView view, RenderProcessGoneDetail detail) {
                long now = SystemClock.elapsedRealtime();
                if (detail.didCrash() && lastRecoveryMs != 0 && now - lastRecoveryMs < 10_000) return false;
                lastRecoveryMs = now;
                Log.w("Inspecta", "WebView renderer gone (crashed: " + detail.didCrash() + "), recreating");
                runOnUiThread(MainActivity.this::recreate);
                return true;
            }
        });
    }

    // While the camera screen is up, either volume key is the shutter (one
    // photo per press, held down or not) and the volume isn't changed.
    @Override
    public boolean dispatchKeyEvent(KeyEvent event) {
        int code = event.getKeyCode();
        if (NativeCameraPlugin.shutterKeys && (code == KeyEvent.KEYCODE_VOLUME_UP || code == KeyEvent.KEYCODE_VOLUME_DOWN)) {
            if (event.getAction() == KeyEvent.ACTION_DOWN && event.getRepeatCount() == 0) NativeCameraPlugin.shutterKeyPressed();
            return true;
        }
        return super.dispatchKeyEvent(event);
    }
}
