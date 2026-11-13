import 'package:flutter/material.dart';
import 'package:material_symbols_icons/symbols.dart';

import '../theme/tt_colors.dart';
import '../theme/tt_tokens.dart';

/// Green pickup ring with a white centre, like RedTaxi's (map + lists).
class PickupDot extends StatelessWidget {
  const PickupDot({super.key, this.size = 14});

  /// The coloured ring's size inside the 4 px white edge (the widget is [size] + 8).
  final double size;

  @override
  Widget build(BuildContext context) => _RingDot(size: size, color: TtColors.success);
}

/// The pickup on a map, like Ola's: a green dot in a soft green halo (alone, or starting the pickup's name chip).
class PickupHalo extends StatelessWidget {
  const PickupHalo({super.key});

  static const double size = 22;

  @override
  Widget build(BuildContext context) => Container(
        width: size,
        height: size,
        decoration: BoxDecoration(color: TtColors.success.withValues(alpha: 0.28), shape: BoxShape.circle),
        alignment: Alignment.center,
        child: Container(
          width: 10,
          height: 10,
          decoration: const BoxDecoration(color: TtColors.success, shape: BoxShape.circle),
        ),
      );
}

class _RingDot extends StatelessWidget {
  const _RingDot({required this.size, required this.color});
  final double size;
  final Color color;

  @override
  Widget build(BuildContext context) => Container(
        width: size + 8,
        height: size + 8,
        decoration: const BoxDecoration(color: Colors.white, shape: BoxShape.circle, boxShadow: TtShadows.soft),
        alignment: Alignment.center,
        child: Container(
          width: size + 4,
          height: size + 4,
          decoration: BoxDecoration(color: color, shape: BoxShape.circle),
          alignment: Alignment.center,
          child: Container(
            width: (size + 4) * 0.4,
            height: (size + 4) * 0.4,
            decoration: const BoxDecoration(color: Colors.white, shape: BoxShape.circle),
          ),
        ),
      );
}

/// Red drop pin (lists, the drop chooser, the drop on a map without its name chip).
class DropPin extends StatelessWidget {
  const DropPin({super.key, this.size = 22});
  final double size;

  @override
  Widget build(BuildContext context) =>
      Icon(Symbols.location_on_rounded, fill: 1, color: TtColors.drop, size: size);
}

/// Route previews (P-10), like Namma Yatri's: the pickup as a small navy pin with a person in it, its short stem
/// ending in a navy dot on the point (one colour for both pins, as Namma Yatri's). [anchor] is the dot's centre, in pixels from the top left of [size].
class RoutePickupPin extends StatelessWidget {
  const RoutePickupPin({super.key});

  static const Size size = Size(_PinHead.size, _PinHead.size + _stem + _dot - 2);
  static const Offset anchor = Offset(_PinHead.size / 2, _PinHead.size + _stem - 2 + _dot / 2);
  static const double _stem = 5;
  static const double _dot = 10;

  @override
  Widget build(BuildContext context) => SizedBox.fromSize(
        size: size,
        child: Stack(
          alignment: Alignment.topCenter,
          children: [
            const Positioned(top: _PinHead.size, child: _Stem(height: _stem, color: TtColors.navy900)),
            const _PinHead(color: TtColors.navy900, icon: Symbols.person_rounded),
            Positioned(
              top: _PinHead.size + _stem - 2,
              child: Container(
                width: _dot,
                height: _dot,
                decoration: BoxDecoration(
                  color: TtColors.navy900,
                  shape: BoxShape.circle,
                  border: Border.all(color: Colors.white, width: 2),
                ),
              ),
            ),
          ],
        ),
      );
}

/// Route previews (P-10), like Namma Yatri's: the drop as a small navy pin with a flag in it, on a thin stem whose foot
/// is the point. [anchor] is the stem's foot, in pixels from the top left of [size].
class RouteDropPin extends StatelessWidget {
  const RouteDropPin({super.key});

  static const Size size = Size(_PinHead.size, _PinHead.size + _stem);
  static const Offset anchor = Offset(_PinHead.size / 2, _PinHead.size + _stem);
  static const double _stem = 10;

  @override
  Widget build(BuildContext context) => SizedBox.fromSize(
        size: size,
        child: const Column(
          children: [
            _PinHead(color: TtColors.navy900, icon: Symbols.flag_rounded),
            _Stem(height: _stem, color: TtColors.navy900),
          ],
        ),
      );
}

/// A map pin's head, like Namma Yatri's: a [color] rounded square with a white [icon].
class _PinHead extends StatelessWidget {
  const _PinHead({required this.color, required this.icon});

  final Color color;
  final IconData icon;

  static const double size = 24;

  @override
  Widget build(BuildContext context) => Container(
        width: size,
        height: size,
        decoration: BoxDecoration(color: color, borderRadius: const BorderRadius.all(Radius.circular(9))),
        alignment: Alignment.center,
        child: Icon(icon, fill: 1, size: 15, color: Colors.white),
      );
}

/// A pin's thin stem under its head.
class _Stem extends StatelessWidget {
  const _Stem({required this.height, required this.color});
  final double height;
  final Color color;

  @override
  Widget build(BuildContext context) => Container(
        width: 2.5,
        height: height,
        decoration: BoxDecoration(color: color, borderRadius: const BorderRadius.vertical(bottom: Radius.circular(2))),
      );
}
