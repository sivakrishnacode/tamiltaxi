import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:tamiltaxi_data/tamiltaxi_data.dart';
import 'package:tamiltaxi_ui/tamiltaxi_ui.dart';

import '../../state/driver_account.dart';
import '../../state/driver_session.dart';
import 'gallery_widgets.dart';

/// Design gallery (section 7): every designed frame plus the Demo controls.
class DesignGalleryScreen extends StatelessWidget {
  const DesignGalleryScreen({super.key, this.showcase = false});

  /// Opened on its own from the Design gallery: render seed state, start no timers.
  final bool showcase;

  @override
  Widget build(BuildContext context) {
    return DefaultTabController(
      length: 2,
      child: Scaffold(
        backgroundColor: TtColors.background,
        appBar: TtAppBar.driver(
          title: 'Design gallery',
          showBack: true,
          bottom: TabBar(
            labelColor: Colors.white,
            unselectedLabelColor: TtColors.navy300,
            indicatorColor: TtColors.coral500,
            dividerColor: TtColors.navy700,
            labelStyle: context.type.bodySmallMedium.copyWith(fontWeight: FontWeight.w600),
            unselectedLabelStyle: context.type.bodySmallMedium,
            tabs: const [Tab(text: 'Screens'), Tab(text: 'Demo controls')],
          ),
        ),
        body: const TabBarView(children: [GalleryScreensTab(), _DemoControlsTab()]),
      ),
    );
  }
}

class _DemoControlsTab extends ConsumerWidget {
  const _DemoControlsTab();

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    if (ref.watch(isLiveApiProvider)) return const _LiveApiInfo();
    final s = ref.watch(demoSettingsProvider);
    void set(DemoSettings Function(DemoSettings s) change) => ref.read(demoSettingsProvider.notifier).update(change);

    return ListView(
      padding: const EdgeInsets.fromLTRB(TtSpacing.gutter, 0, TtSpacing.gutter, TtSpacing.xxl),
      children: [
        DemoGroup(title: 'Account', children: [
          DemoSwitchTile(
            icon: Symbols.gpp_bad_rounded,
            title: 'Reject KYC',
            explanation: 'The application review ends on KYC rejected (S-09).',
            value: s.rejectKyc,
            onChanged: (v) => set((s) => s.copyWith(rejectKyc: v)),
          ),
          DemoSwitchTile(
            icon: Symbols.block_rounded,
            title: 'Account on hold',
            explanation: 'Home is replaced by Account on hold (S-10).',
            value: s.accountOnHold,
            onChanged: (v) => set((s) => s.copyWith(accountOnHold: v)),
          ),
        ]),
        DemoGroup(title: 'Work', children: [
          DemoChoiceTile(
            icon: Symbols.work_rounded,
            title: 'Work type',
            explanation: 'Online requests are rides (D-15) or deliveries (D-20).',
            child: TtSegmented<WorkType>(
              options: WorkType.values,
              labelOf: (w) => w == WorkType.rides ? 'Rides' : 'Deliveries',
              selected: s.workType,
              onChanged: (w) => set((s) => s.copyWith(workType: w)),
            ),
          ),
          DemoSwitchTile(
            icon: Symbols.location_disabled_rounded,
            title: 'GPS lost',
            explanation: 'Home shows the GPS weak banner (S-16).',
            value: s.gpsLost,
            onChanged: (v) => set((s) => s.copyWith(gpsLost: v)),
          ),
          DemoSwitchTile(
            icon: Symbols.account_balance_wallet_rounded,
            title: 'Empty earnings',
            explanation: 'Earnings has no trips yet (S-15).',
            value: s.emptyEarnings,
            onChanged: (v) => set((s) => s.copyWith(emptyEarnings: v)),
          ),
        ]),
        DemoGroup(title: 'Simulation', children: [
          DemoSwitchTile(
            icon: Symbols.fast_forward_rounded,
            title: 'Fast mode',
            explanation: 'Every simulated timer runs 3× faster.',
            value: s.fastMode,
            onChanged: (v) => set((s) => s.copyWith(fastMode: v)),
          ),
          TtListTile(
            icon: Symbols.restart_alt_rounded,
            title: 'Reset all seed data',
            subtitle: 'Restores earnings, KYC, profile and every switch',
            destructive: true,
            showChevron: false,
            onTap: () => _reset(context, ref),
          ),
        ]),
      ],
    );
  }

  Future<void> _reset(BuildContext context, WidgetRef ref) async {
    final ok = await showTtConfirm(
      context,
      title: 'Reset all seed data?',
      message: 'Earnings, KYC, profile and every demo switch go back to the seed values.',
      confirmLabel: 'Reset',
      cancelLabel: 'Cancel',
      destructive: true,
      icon: Symbols.restart_alt_rounded,
    );
    if (!ok || !context.mounted) return;
    resetAllSeedData(ref);
    ref
      ..invalidate(driverSessionProvider)
      ..invalidate(kycProvider)
      ..invalidate(driverProfileProvider)
      ..invalidate(signupProvider)
      ..invalidate(earningsProvider);
    showTtSnack(context, 'Seed data reset', success: true);
  }
}

/// Demo controls with the live API: the switches drive the seed data and the trip simulator, which this
/// build doesn't use, so they are hidden; the server and connection are shown instead.
class _LiveApiInfo extends ConsumerWidget {
  const _LiveApiInfo();

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final t = context.type;
    final api = ref.watch(apiClientProvider);
    final realtime = ref.watch(realtimeProvider);
    final session = ref.watch(driverSessionProvider);
    return ListView(
      padding: const EdgeInsets.fromLTRB(TtSpacing.gutter, 0, TtSpacing.gutter, TtSpacing.xxl),
      children: [
        DemoGroup(title: 'Live API', children: [
          TtListTile(
            icon: Symbols.dns_rounded,
            title: 'API base URL',
            subtitle: api.baseUrl,
            showChevron: false,
          ),
          StreamBuilder<bool>(
            stream: realtime.connection,
            initialData: realtime.isConnected,
            builder: (context, snap) => TtListTile(
              icon: snap.data == true ? Symbols.wifi_rounded : Symbols.wifi_off_rounded,
              title: 'Realtime (Socket.IO)',
              subtitle: snap.data == true ? 'Connected to ${api.origin}/rt' : 'Not connected (connects when you go online)',
              showChevron: false,
            ),
          ),
          TtListTile(
            icon: Symbols.badge_rounded,
            title: 'Driver ID',
            subtitle: api.session.driverId ?? 'Not signed up yet',
            showChevron: false,
          ),
          TtListTile(
            icon: Symbols.power_settings_new_rounded,
            title: 'Session',
            subtitle: session.onJob
                ? 'On a job (${session.phase.name})'
                : session.online
                    ? (session.gpsLost ? 'Online · no GPS fix for 30 s' : 'Online · sharing GPS')
                    : 'Offline',
            showChevron: false,
          ),
        ]),
        const SizedBox(height: TtSpacing.m),
        Text(
          'Demo switches (reject KYC, account on hold, GPS lost…) only work in the seed-data build: '
          'run with --dart-define=TT_LIVE_API=false. Here, approvals are changed in the admin panel.',
          style: t.bodySmall.copyWith(color: TtColors.navy500),
        ),
      ],
    );
  }
}
