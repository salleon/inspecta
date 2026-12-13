package au.com.inspecta.app;

import android.app.PendingIntent;
import android.content.BroadcastReceiver;
import android.content.ClipData;
import android.content.ComponentName;
import android.content.Context;
import android.content.Intent;
import android.content.IntentFilter;
import android.net.Uri;
import android.os.Build;
import android.os.Handler;
import android.os.Looper;
import android.webkit.MimeTypeMap;
import androidx.core.content.ContextCompat;
import androidx.core.content.FileProvider;
import com.getcapacitor.JSArray;
import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;
import java.io.File;
import java.util.ArrayList;
import java.util.List;
import java.util.UUID;

// The share menu for the app's files (PDF, Excel, zip, backups), in place of
// @capacitor/share on Android. The app picked from the menu opens in its
// own window (a task of its own) instead of on top of Inspecta, so if it
// freezes (OneDrive did, in December 2026) Inspecta stays usable and can be
// switched back to from recent apps.
//
// share({ title, files }) resolves with { app } (the picked app's package)
// once an app is picked, or rejects "Share canceled" when the menu is closed
// without one.
@CapacitorPlugin(name = "ShareWindow")
public class ShareWindowPlugin extends Plugin {
    private static final String PICKED = "au.com.inspecta.app.SHARE_PICKED";
    private static final String NONCE = "nonce";
    // after coming back with no app picked, how long to wait for the
    // "picked" message before calling it cancelled
    private static final long CANCEL_GRACE_MS = 700;

    private PluginCall pending;
    private String nonce;
    private BroadcastReceiver receiver;
    private final Handler main = new Handler(Looper.getMainLooper());

    @Override
    public void load() {
        receiver = new BroadcastReceiver() {
            @Override
            public void onReceive(Context context, Intent intent) {
                if (nonce == null || !nonce.equals(intent.getStringExtra(NONCE))) return;
                ComponentName picked = chosen(intent);
                finish(picked != null ? picked.getPackageName() : "");
            }
        };
        ContextCompat.registerReceiver(getContext(), receiver, new IntentFilter(PICKED), ContextCompat.RECEIVER_NOT_EXPORTED);
    }

    @PluginMethod
    public void share(PluginCall call) {
        JSArray files = call.getArray("files");
        String title = call.getString("title");
        if (files == null || files.length() == 0) {
            call.reject("No files to share");
            return;
        }
        // an earlier share that never came back counts as cancelled
        if (pending != null) cancel();

        ArrayList<Uri> uris = new ArrayList<>();
        String type = null;
        try {
            List<Object> list = files.toList();
            for (Object o : list) {
                String url = (String) o;
                if (!url.startsWith("file:")) {
                    call.reject("Only file URLs can be shared");
                    return;
                }
                File file = new File(Uri.parse(url).getPath());
                uris.add(FileProvider.getUriForFile(getContext(), getContext().getPackageName() + ".fileprovider", file));
                type = list.size() == 1 ? mimeOf(file.getName()) : "*/*";
            }
        } catch (Exception e) {
            call.reject(e.getLocalizedMessage());
            return;
        }

        Intent send = new Intent(uris.size() == 1 ? Intent.ACTION_SEND : Intent.ACTION_SEND_MULTIPLE);
        send.setType(type);
        if (uris.size() == 1) send.putExtra(Intent.EXTRA_STREAM, uris.get(0));
        else send.putParcelableArrayListExtra(Intent.EXTRA_STREAM, uris);
        ClipData clip = ClipData.newRawUri("", uris.get(0));
        for (int i = 1; i < uris.size(); i++) clip.addItem(new ClipData.Item(uris.get(i)));
        send.setClipData(clip);
        if (title != null) send.putExtra(Intent.EXTRA_SUBJECT, title);
        // the picked app in a window of its own, not on top of Inspecta
        send.addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION | Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_MULTIPLE_TASK);

        // told which app was picked (explicit to this app, so it can be mutable)
        nonce = UUID.randomUUID().toString();
        Intent back = new Intent(PICKED).setPackage(getContext().getPackageName()).putExtra(NONCE, nonce);
        int flags = PendingIntent.FLAG_UPDATE_CURRENT | (Build.VERSION.SDK_INT >= Build.VERSION_CODES.S ? PendingIntent.FLAG_MUTABLE : 0);
        PendingIntent pi = PendingIntent.getBroadcast(getContext(), 0, back, flags);

        Intent chooser = Intent.createChooser(send, null, pi.getIntentSender());
        chooser.addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION);
        pending = call;
        try {
            getActivity().startActivity(chooser);
        } catch (Exception e) {
            pending = null;
            nonce = null;
            call.reject(e.getLocalizedMessage());
        }
    }

    // back in Inspecta: no app picked means the menu was closed
    @Override
    protected void handleOnResume() {
        super.handleOnResume();
        if (pending == null) return;
        PluginCall waiting = pending;
        main.postDelayed(() -> {
            if (pending == waiting) cancel();
        }, CANCEL_GRACE_MS);
    }

    @Override
    protected void handleOnDestroy() {
        main.removeCallbacksAndMessages(null);
        if (receiver != null) {
            try {
                getContext().unregisterReceiver(receiver);
            } catch (IllegalArgumentException ignored) {
                // not registered
            }
        }
    }

    private void finish(String app) {
        PluginCall call = pending;
        pending = null;
        nonce = null;
        if (call == null) return;
        JSObject res = new JSObject();
        res.put("app", app);
        call.resolve(res);
    }

    private void cancel() {
        PluginCall call = pending;
        pending = null;
        nonce = null;
        if (call != null) call.reject("Share canceled");
    }

    private static String mimeOf(String name) {
        int dot = name.lastIndexOf('.');
        String ext = dot >= 0 ? name.substring(dot + 1).toLowerCase() : "";
        String type = MimeTypeMap.getSingleton().getMimeTypeFromExtension(ext);
        return type != null ? type : "*/*";
    }

    @SuppressWarnings("deprecation")
    private static ComponentName chosen(Intent intent) {
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.TIRAMISU) return intent.getParcelableExtra(Intent.EXTRA_CHOSEN_COMPONENT, ComponentName.class);
        return intent.getParcelableExtra(Intent.EXTRA_CHOSEN_COMPONENT);
    }
}
