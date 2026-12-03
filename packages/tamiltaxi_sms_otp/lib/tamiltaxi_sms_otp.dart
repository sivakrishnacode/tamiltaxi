import 'dart:async';
import 'dart:io' show Platform;

import 'package:flutter/services.dart';

/// SMS code autofill with Google's SMS User Consent API. Android only.
///
/// Call [expectCode] just before asking the API to send a login code. Google Play services then waits (5 minutes) for
/// the next SMS with a code and asks "Allow Tamil Taxi to read this message?"; on Allow, the 6-digit code arrives on
/// [codes]. No SMS permission. Elsewhere, on Deny, or without Play services, nothing happens and the user types it.
abstract final class SmsOtp {
  static const _methods = MethodChannel('tamiltaxi/sms_otp');
  static const _events = EventChannel('tamiltaxi/sms_otp/codes');

  /// Starts waiting for the SMS. Never throws: autofill is a nicety, and sending the code must not fail because of it.
  static Future<void> expectCode() async {
    if (!Platform.isAndroid) return;
    try {
      await _methods.invokeMethod<void>('expectCode');
    } on Exception {
      // No Play services, or the plugin isn't registered on this engine: the code is still sent; the user types it.
    }
  }

  /// Codes from SMS the user allowed. Listen while the OTP screen is open.
  static Stream<String> get codes =>
      Platform.isAndroid ? _events.receiveBroadcastStream().map((code) => '$code') : const Stream.empty();
}
