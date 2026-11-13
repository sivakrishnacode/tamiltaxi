import 'package:flutter/material.dart';
import 'package:go_router/go_router.dart';
import 'package:tamiltaxi_ui/tamiltaxi_ui.dart';

/// Home shell: four tabs (Home · Meter · Earnings · Account), each with its own stack.
class DriverShell extends StatelessWidget {
  const DriverShell({super.key, required this.navigationShell});

  final StatefulNavigationShell navigationShell;

  static const items = [
    TtNavItem(icon: Symbols.home_rounded, label: 'Home'),
    TtNavItem(icon: Symbols.payments_rounded, label: 'Earnings'),
    TtNavItem(icon: Symbols.person_rounded, label: 'Account'),
    TtNavItem(icon: Symbols.speed_rounded, label: 'Meter'),
  ];

  /// The tabs left to right, as branch indexes: the meter (D-42, the last branch) sits next to Home.
  static const branches = [0, 3, 1, 2];

  @override
  Widget build(BuildContext context) {
    final current = branches.indexOf(navigationShell.currentIndex);
    return Scaffold(
      body: navigationShell,
      bottomNavigationBar: TtBottomNav(
        items: [for (final b in branches) items[b]],
        currentIndex: current < 0 ? 0 : current,
        onTap: (i) => navigationShell.goBranch(branches[i], initialLocation: branches[i] == navigationShell.currentIndex),
      ),
    );
  }
}
