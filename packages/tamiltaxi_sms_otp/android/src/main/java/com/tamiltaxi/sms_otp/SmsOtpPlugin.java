package com.tamiltaxi.sms_otp;

import android.app.Activity;
import android.content.BroadcastReceiver;
import android.content.ComponentName;
import android.content.Context;
import android.content.Intent;
import android.content.IntentFilter;
import android.os.Build;
import android.os.Bundle;

import androidx.annotation.NonNull;
import androidx.annotation.Nullable;

import com.google.android.gms.auth.api.phone.SmsRetriever;
import com.google.android.gms.common.api.CommonStatusCodes;
import com.google.android.gms.common.api.Status;

import java.util.regex.Matcher;
import java.util.regex.Pattern;

import io.flutter.embedding.engine.plugins.FlutterPlugin;
import io.flutter.embedding.engine.plugins.activity.ActivityAware;
import io.flutter.embedding.engine.plugins.activity.ActivityPluginBinding;
import io.flutter.plugin.common.EventChannel;
import io.flutter.plugin.common.MethodCall;
import io.flutter.plugin.common.MethodChannel;
import io.flutter.plugin.common.PluginRegistry;

/**
 * Google's SMS User Consent API: after {@code expectCode}, Play services waits (5 minutes) for the next SMS with a code
 * and asks the user "Allow … to read this message?". On Allow, the message's 6-digit code goes to the codes stream.
 * No SMS permission is needed, and the app sees only the one message the user allowed.
 */
public class SmsOtpPlugin implements FlutterPlugin, ActivityAware, MethodChannel.MethodCallHandler,
    EventChannel.StreamHandler, PluginRegistry.ActivityResultListener {
  private static final int CONSENT_REQUEST = 4517;
  private static final Pattern CODE = Pattern.compile("(?<!\\d)\\d{6}(?!\\d)");
  private static final String PLAY_SERVICES = "com.google.android.gms";

  private Context context;
  private MethodChannel methods;
  private EventChannel events;
  @Nullable private ActivityPluginBinding activityBinding;
  /** The OTP screen listening, if any. */
  @Nullable private EventChannel.EventSink sink;
  /** A code that came while nothing listened, e.g. between sending it and the OTP screen opening. */
  @Nullable private String pending;
  /** Registered from {@code expectCode} until an SMS arrives or Play services stops waiting. */
  @Nullable private BroadcastReceiver receiver;

  @Override
  public void onAttachedToEngine(@NonNull FlutterPluginBinding binding) {
    context = binding.getApplicationContext();
    methods = new MethodChannel(binding.getBinaryMessenger(), "tamiltaxi/sms_otp");
    methods.setMethodCallHandler(this);
    events = new EventChannel(binding.getBinaryMessenger(), "tamiltaxi/sms_otp/codes");
    events.setStreamHandler(this);
  }

  @Override
  public void onDetachedFromEngine(@NonNull FlutterPluginBinding binding) {
    methods.setMethodCallHandler(null);
    events.setStreamHandler(null);
    stopListening();
  }

  @Override
  public void onMethodCall(@NonNull MethodCall call, @NonNull MethodChannel.Result result) {
    if (!call.method.equals("expectCode")) {
      result.notImplemented();
      return;
    }
    pending = null; // A new code is coming; an older one would only fail.
    startListening();
    // Any sender: the code comes from the SMS provider's changing sender IDs. Starting again restarts the 5 minutes.
    SmsRetriever.getClient(context).startSmsUserConsent(null);
    result.success(null);
  }

  private void startListening() {
    if (receiver != null) return;
    receiver = new BroadcastReceiver() {
      @Override
      public void onReceive(Context c, Intent intent) {
        onSmsRetrieved(intent);
      }
    };
    IntentFilter filter = new IntentFilter(SmsRetriever.SMS_RETRIEVED_ACTION);
    // Play services sends it, so the receiver is exported, but only to senders holding its permission.
    if (Build.VERSION.SDK_INT >= 33) {
      context.registerReceiver(receiver, filter, SmsRetriever.SEND_PERMISSION, null, Context.RECEIVER_EXPORTED);
    } else {
      context.registerReceiver(receiver, filter, SmsRetriever.SEND_PERMISSION, null);
    }
  }

  private void stopListening() {
    if (receiver == null) return;
    context.unregisterReceiver(receiver);
    receiver = null;
  }

  /** One SMS (or the 5-minute timeout) per start: show the consent sheet for it. */
  private void onSmsRetrieved(Intent intent) {
    if (!SmsRetriever.SMS_RETRIEVED_ACTION.equals(intent.getAction())) return;
    stopListening();
    Bundle extras = intent.getExtras();
    if (extras == null) return;
    Status status = parcelable(extras, SmsRetriever.EXTRA_STATUS, Status.class);
    if (status == null || status.getStatusCode() != CommonStatusCodes.SUCCESS) return;
    Intent consent = parcelable(extras, SmsRetriever.EXTRA_CONSENT_INTENT, Intent.class);
    Activity activity = activityBinding == null ? null : activityBinding.getActivity();
    if (consent == null || activity == null || !isPlayServicesConsent(activity, consent)) return;
    activity.startActivityForResult(consent, CONSENT_REQUEST);
  }

  /** Google's advice against intent redirection: open it only if it is Play services' own screen and grants nothing. */
  private static boolean isPlayServicesConsent(Activity activity, Intent consent) {
    ComponentName target = consent.resolveActivity(activity.getPackageManager());
    int grants = Intent.FLAG_GRANT_READ_URI_PERMISSION | Intent.FLAG_GRANT_WRITE_URI_PERMISSION;
    return target != null && PLAY_SERVICES.equals(target.getPackageName()) && (consent.getFlags() & grants) == 0;
  }

  @Override
  public boolean onActivityResult(int requestCode, int resultCode, @Nullable Intent data) {
    if (requestCode != CONSENT_REQUEST) return false;
    if (resultCode == Activity.RESULT_OK && data != null) {
      String message = data.getStringExtra(SmsRetriever.EXTRA_SMS_MESSAGE);
      Matcher code = message == null ? null : CODE.matcher(message);
      if (code != null && code.find()) deliver(code.group());
    }
    return true;
  }

  private void deliver(String code) {
    if (sink != null) {
      sink.success(code);
    } else {
      pending = code;
    }
  }

  @Override
  public void onListen(Object arguments, EventChannel.EventSink events) {
    sink = events;
    if (pending != null) {
      events.success(pending);
      pending = null;
    }
  }

  @Override
  public void onCancel(Object arguments) {
    sink = null;
  }

  @Override
  public void onAttachedToActivity(@NonNull ActivityPluginBinding binding) {
    activityBinding = binding;
    binding.addActivityResultListener(this);
  }

  @Override
  public void onDetachedFromActivityForConfigChanges() {
    onDetachedFromActivity();
  }

  @Override
  public void onReattachedToActivityForConfigChanges(@NonNull ActivityPluginBinding binding) {
    onAttachedToActivity(binding);
  }

  @Override
  public void onDetachedFromActivity() {
    if (activityBinding != null) activityBinding.removeActivityResultListener(this);
    activityBinding = null;
  }

  @Nullable
  @SuppressWarnings("deprecation")
  private static <T extends android.os.Parcelable> T parcelable(Bundle extras, String key, Class<T> type) {
    if (Build.VERSION.SDK_INT >= 33) return extras.getParcelable(key, type);
    Object value = extras.getParcelable(key);
    return type.isInstance(value) ? type.cast(value) : null;
  }
}
