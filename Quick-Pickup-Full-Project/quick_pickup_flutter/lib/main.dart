import 'package:flutter/material.dart';

void main() => runApp(const QuickPickupApp());

// Reference Brown & Golden Yellow Palette
const deepBrown = Color(0xFF5B1C18);    // Deep brown / burgundy - primary dark elements
const goldenYellow = Color(0xFFF5B036); // Golden yellow - buttons & highlights
const warmCream = Color(0xFFFFF6EE);    // Warm cream - main page background
const ivory = Color(0xFFFEFAF2);        // Ivory - cards & content sections
const darkBrown = Color(0xFF321B17);    // Dark brown - headings & primary text
const mutedBrown = Color(0xFF7C635D);   // Muted brown - secondary text
const warmBorder = Color(0xFFEADACB);   // Subtle warm border
const softGold = Color(0xFFFDF0D5);     // Soft golden tint

final ValueNotifier<bool> appDarkMode = ValueNotifier<bool>(false);

class _ClocheLogoPainter extends CustomPainter {
  final Color shineColor;
  const _ClocheLogoPainter({required this.shineColor});

  @override
  void paint(Canvas canvas, Size size) {
    final sx = size.width / 120.0;
    final sy = size.height / 76.0;
    final fill = Paint()..color = goldenYellow..style = PaintingStyle.fill;

    // Top knob
    canvas.drawCircle(Offset(60 * sx, 11 * sy), 6 * sx, fill);

    // Cloche dome
    final dome = Path()
      ..moveTo(20 * sx, 53 * sy)
      ..cubicTo(20 * sx, 28 * sy, 38 * sx, 16 * sy, 60 * sx, 16 * sy)
      ..cubicTo(82 * sx, 16 * sy, 100 * sx, 28 * sy, 100 * sx, 53 * sy)
      ..close();
    canvas.drawPath(dome, fill);

    // Inner highlight arc
    final shine = Paint()
      ..color = shineColor
      ..style = PaintingStyle.stroke
      ..strokeWidth = 3.5 * sx
      ..strokeCap = StrokeCap.round;
    final arc = Path()
      ..moveTo(32 * sx, 45 * sy)
      ..cubicTo(35 * sx, 32 * sy, 45 * sx, 25 * sy, 56 * sx, 24 * sy);
    canvas.drawPath(arc, shine);

    // Base tray bars
    canvas.drawRRect(
      RRect.fromRectAndRadius(Rect.fromLTWH(14 * sx, 55 * sy, 92 * sx, 6 * sy), Radius.circular(3 * sx)),
      fill,
    );
    canvas.drawRRect(
      RRect.fromRectAndRadius(Rect.fromLTWH(10 * sx, 64 * sy, 100 * sx, 5 * sy), Radius.circular(2.5 * sx)),
      fill,
    );
  }

  @override
  bool shouldRepaint(covariant _ClocheLogoPainter oldDelegate) => oldDelegate.shineColor != shineColor;
}

class QuickPickupLogoBadge extends StatelessWidget {
  final double size;
  final bool solidBackground;
  const QuickPickupLogoBadge({super.key, this.size = 38, this.solidBackground = false});

  @override
  Widget build(BuildContext context) => Container(
        width: size,
        height: size,
        decoration: BoxDecoration(
          color: solidBackground ? deepBrown : goldenYellow.withOpacity(0.16),
          borderRadius: BorderRadius.circular(size * 0.28),
          border: Border.all(color: goldenYellow.withOpacity(solidBackground ? 0.85 : 0.42)),
        ),
        alignment: Alignment.center,
        child: CustomPaint(
          size: Size(size * 0.70, size * 0.48),
          painter: const _ClocheLogoPainter(shineColor: deepBrown),
        ),
      );
}


class QuickPickupApp extends StatelessWidget {
  const QuickPickupApp({super.key});

  @override
  Widget build(BuildContext context) => ValueListenableBuilder<bool>(
        valueListenable: appDarkMode,
        builder: (context, isDark, _) => MaterialApp(
          debugShowCheckedModeBanner: false,
          title: 'Quick Pickup',
          themeMode: isDark ? ThemeMode.dark : ThemeMode.light,
          darkTheme: ThemeData(
            useMaterial3: true,
            scaffoldBackgroundColor: const Color(0xFF1E110F),
            cardColor: const Color(0xFF2B1815),
            colorScheme: const ColorScheme.dark(
              primary: goldenYellow,
              onPrimary: darkBrown,
              secondary: deepBrown,
              onSecondary: warmCream,
              surface: Color(0xFF2B1815),
              onSurface: warmCream,
            ),
            appBarTheme: const AppBarTheme(
              backgroundColor: Color(0xFF3D120F),
              foregroundColor: warmCream,
              elevation: 0,
            ),
            navigationBarTheme: NavigationBarThemeData(
              backgroundColor: const Color(0xFF3D120F),
              indicatorColor: goldenYellow,
              labelTextStyle: WidgetStateProperty.resolveWith((states) => TextStyle(
                    fontSize: 12,
                    fontWeight: states.contains(WidgetState.selected) ? FontWeight.w800 : FontWeight.w500,
                    color: states.contains(WidgetState.selected) ? goldenYellow : warmCream.withOpacity(0.75),
                  )),
              iconTheme: WidgetStateProperty.resolveWith((states) => IconThemeData(
                    color: states.contains(WidgetState.selected) ? darkBrown : warmCream.withOpacity(0.8),
                  )),
            ),
            inputDecorationTheme: InputDecorationTheme(
              filled: true,
              fillColor: const Color(0xFF2B1815),
              hintStyle: const TextStyle(color: Color(0xFFCBB3A8)),
              border: OutlineInputBorder(
                borderRadius: BorderRadius.circular(14),
                borderSide: const BorderSide(color: Color(0xFF482722)),
              ),
              enabledBorder: OutlineInputBorder(
                borderRadius: BorderRadius.circular(14),
                borderSide: const BorderSide(color: Color(0xFF482722)),
              ),
            ),
          ),
          theme: ThemeData(
            useMaterial3: true,
            scaffoldBackgroundColor: warmCream,
            cardColor: ivory,
            colorScheme: const ColorScheme.light(
              primary: deepBrown,
              onPrimary: warmCream,
              secondary: goldenYellow,
              onSecondary: darkBrown,
              surface: ivory,
              onSurface: darkBrown,
            ),
            appBarTheme: const AppBarTheme(
              backgroundColor: deepBrown,
              foregroundColor: warmCream,
              elevation: 0,
            ),
            navigationBarTheme: NavigationBarThemeData(
              backgroundColor: deepBrown,
              indicatorColor: goldenYellow,
              labelTextStyle: WidgetStateProperty.resolveWith((states) => TextStyle(
                    fontSize: 12,
                    fontWeight: states.contains(WidgetState.selected) ? FontWeight.w800 : FontWeight.w500,
                    color: states.contains(WidgetState.selected) ? goldenYellow : warmCream.withOpacity(0.78),
                  )),
              iconTheme: WidgetStateProperty.resolveWith((states) => IconThemeData(
                    color: states.contains(WidgetState.selected) ? darkBrown : warmCream.withOpacity(0.85),
                  )),
            ),
            inputDecorationTheme: InputDecorationTheme(
              filled: true,
              fillColor: ivory,
              hintStyle: const TextStyle(color: mutedBrown),
              prefixIconColor: deepBrown,
              border: OutlineInputBorder(
                borderRadius: BorderRadius.circular(14),
                borderSide: const BorderSide(color: warmBorder),
              ),
              enabledBorder: OutlineInputBorder(
                borderRadius: BorderRadius.circular(14),
                borderSide: const BorderSide(color: warmBorder),
              ),
              focusedBorder: OutlineInputBorder(
                borderRadius: BorderRadius.circular(14),
                borderSide: const BorderSide(color: deepBrown, width: 1.4),
              ),
            ),
          ),
          home: const MainShell(),
        ),
      );
}

class Food {
  final String name, hotel, category, image;
  final int price, rating, minutes;
  const Food(this.name, this.hotel, this.category, this.image, this.price, this.rating, this.minutes);
}

const foods = <Food>[
  Food('Chicken Dum Biryani', 'Royal Biryani House', 'Biryani', '🍗', 220, 48, 20),
  Food('Paneer Butter Masala', 'Spice Garden', 'North Indian', '🍛', 180, 46, 18),
  Food('Masala Dosa', 'Sri Krishna Sagar', 'South Indian', '🥞', 85, 49, 12),
  Food('Veg Fried Rice', 'Wok Express', 'Chinese', '🍚', 150, 45, 15),
  Food('Classic Burger', 'Burger Point', 'Fast Food', '🍔', 140, 44, 10),
  Food('Fresh Fruit Bowl', 'Juice Box Cafe', 'Healthy', '🥗', 120, 47, 8),
  Food('Mutton Biryani', 'Royal Biryani House', 'Biryani', '🍲', 290, 48, 25),
  Food('Filter Coffee', 'Sri Krishna Sagar', 'Beverages', '☕', 35, 49, 5),
];

class PickupOrder {
  final String id, item, hotel, time;
  final int amount;
  String status;
  PickupOrder(this.id, this.item, this.hotel, this.time, this.amount, this.status);
}

class AppState extends ChangeNotifier {
  final Map<Food, int> cart = {};
  final List<PickupOrder> orders = [
    PickupOrder('QP10284', 'Chicken Dum Biryani', 'Royal Biryani House', '1:45 PM', 220, 'Preparing'),
  ];

  void add(Food f) {
    cart[f] = (cart[f] ?? 0) + 1;
    notifyListeners();
  }

  void remove(Food f) {
    if (!cart.containsKey(f)) return;
    if (cart[f] == 1) {
      cart.remove(f);
    } else {
      cart[f] = cart[f]! - 1;
    }
    notifyListeners();
  }

  int get count => cart.values.fold(0, (a, b) => a + b);
  int get total => cart.entries.fold(0, (a, e) => a + e.key.price * e.value);

  void placeOrder() {
    if (cart.isEmpty) return;
    final items = cart.entries.map((e) => '${e.value} × ${e.key.name}').join(', ');
    final hotel = cart.keys.first.hotel;
    final id = 'QP${10300 + orders.length}';
    final now = DateTime.now();
    final hour = now.hour % 12 == 0 ? 12 : now.hour % 12;
    final minute = now.minute.toString().padLeft(2, '0');
    final time = '$hour:$minute ${now.hour >= 12 ? 'PM' : 'AM'}';
    orders.insert(0, PickupOrder(id, items, hotel, time, total, 'Pending'));
    cart.clear();
    notifyListeners();
  }
}

final appState = AppState();

class MainShell extends StatefulWidget {
  const MainShell({super.key});
  @override
  State<MainShell> createState() => _MainShellState();
}

class _MainShellState extends State<MainShell> {
  int tab = 0;

  @override
  Widget build(BuildContext context) {
    final pages = [
      HomePage(onSelectTab: (index) => setState(() => tab = index)),
      const OrdersPage(),
      const CartPage(),
      const ProfilePage(),
      const SettingsPage(),
    ];
    return AnimatedBuilder(
      animation: appState,
      builder: (_, __) => Scaffold(
        appBar: AppBar(
          title: const Row(children: [
            QuickPickupLogoBadge(size: 36),
            SizedBox(width: 10),
            Text('Quick ', style: TextStyle(fontWeight: FontWeight.w900, color: warmCream)),
            Text('Pickup', style: TextStyle(fontWeight: FontWeight.w900, color: goldenYellow)),
          ]),
          actions: [
            IconButton(
              onPressed: () => setState(() => tab = 2),
              icon: Badge(
                backgroundColor: goldenYellow,
                textColor: darkBrown,
                label: Text('${appState.count}', style: const TextStyle(fontWeight: FontWeight.w800)),
                child: const Icon(Icons.shopping_cart_outlined, color: warmCream),
              ),
            ),
          ],
        ),
        body: pages[tab],
        bottomNavigationBar: NavigationBar(
          selectedIndex: tab,
          onDestinationSelected: (v) => setState(() => tab = v),
          destinations: const [
            NavigationDestination(icon: Icon(Icons.home_outlined), selectedIcon: Icon(Icons.home), label: 'Home'),
            NavigationDestination(icon: Icon(Icons.receipt_long_outlined), selectedIcon: Icon(Icons.receipt_long), label: 'Orders'),
            NavigationDestination(icon: Icon(Icons.shopping_bag_outlined), selectedIcon: Icon(Icons.shopping_bag), label: 'Cart'),
            NavigationDestination(icon: Icon(Icons.person_outline), selectedIcon: Icon(Icons.person), label: 'Profile'),
            NavigationDestination(icon: Icon(Icons.settings_outlined), selectedIcon: Icon(Icons.settings), label: 'Settings'),
          ],
        ),
      ),
    );
  }
}

class HomePage extends StatefulWidget {
  final ValueChanged<int>? onSelectTab;
  const HomePage({super.key, this.onSelectTab});
  @override
  State<HomePage> createState() => _HomePageState();
}

class _HomePageState extends State<HomePage> {
  String category = 'All';
  String query = '';

  @override
  Widget build(BuildContext context) {
    final isDark = Theme.of(context).brightness == Brightness.dark;
    final categories = ['All', 'Biryani', 'South Indian', 'North Indian', 'Chinese', 'Fast Food', 'Healthy'];
    final shown = foods
        .where((f) =>
            (category == 'All' || f.category == category) &&
            ('${f.name} ${f.hotel}'.toLowerCase().contains(query.toLowerCase())))
        .toList();

    return ListView(
      padding: const EdgeInsets.all(18),
      children: [
        Container(
          padding: const EdgeInsets.all(20),
          decoration: BoxDecoration(
            borderRadius: BorderRadius.circular(22),
            gradient: const LinearGradient(
              colors: [deepBrown, Color(0xFF7B2A23)],
              begin: Alignment.topLeft,
              end: Alignment.bottomRight,
            ),
            boxShadow: [
              BoxShadow(
                color: darkBrown.withOpacity(0.18),
                blurRadius: 16,
                offset: const Offset(0, 6),
              ),
            ],
          ),
          child: const Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Text(
                'SKIP THE QUEUE. PICK UP FASTER.',
                style: TextStyle(color: goldenYellow, fontSize: 10, letterSpacing: 1.3, fontWeight: FontWeight.w800),
              ),
              SizedBox(height: 10),
              Text(
                'Your favourite food,\nready when you are.',
                style: TextStyle(color: warmCream, fontSize: 25, fontWeight: FontWeight.w900, height: 1.2),
              ),
              SizedBox(height: 8),
              Text('Order ahead • Collect at the hotel', style: TextStyle(color: Color(0xFFF3DFD0))),
            ],
          ),
        ),
        const SizedBox(height: 20),
        TextField(
          decoration: const InputDecoration(prefixIcon: Icon(Icons.search), hintText: 'Search food or hotel'),
          onChanged: (v) => setState(() => query = v),
        ),
        const SizedBox(height: 18),
        const Text('Explore categories', style: TextStyle(fontSize: 18, fontWeight: FontWeight.w800)),
        const SizedBox(height: 10),
        SizedBox(
          height: 42,
          child: ListView(
            scrollDirection: Axis.horizontal,
            children: categories.map((c) {
              final selected = category == c;
              return Padding(
                padding: const EdgeInsets.only(right: 8),
                child: ChoiceChip(
                  label: Text(
                    c,
                    style: TextStyle(
                      fontWeight: FontWeight.w700,
                      color: selected ? darkBrown : (isDark ? warmCream : darkBrown),
                    ),
                  ),
                  selected: selected,
                  backgroundColor: isDark ? const Color(0xFF2B1815) : ivory,
                  selectedColor: goldenYellow,
                  side: BorderSide(color: selected ? goldenYellow : (isDark ? const Color(0xFF482722) : warmBorder)),
                  checkmarkColor: darkBrown,
                  onSelected: (_) => setState(() => category = c),
                ),
              );
            }).toList(),
          ),
        ),
        const SizedBox(height: 18),
        Row(
          mainAxisAlignment: MainAxisAlignment.spaceBetween,
          children: [
            const Text('Popular near you', style: TextStyle(fontSize: 18, fontWeight: FontWeight.w800)),
            Text('${shown.length} items', style: TextStyle(color: isDark ? const Color(0xFFCBB3A8) : mutedBrown)),
          ],
        ),
        const SizedBox(height: 10),
        ...shown.map((f) => FoodCard(food: f)),
        const SizedBox(height: 28),
        QuickPickupFooter(onSelectTab: widget.onSelectTab),
      ],
    );
  }
}

class FoodCard extends StatelessWidget {
  final Food food;
  const FoodCard({super.key, required this.food});

  @override
  Widget build(BuildContext context) {
    final isDark = Theme.of(context).brightness == Brightness.dark;
    return Card(
      color: Theme.of(context).cardColor,
      elevation: 0,
      margin: const EdgeInsets.only(bottom: 12),
      shape: RoundedRectangleBorder(
        borderRadius: BorderRadius.circular(17),
        side: BorderSide(color: isDark ? const Color(0xFF482722) : warmBorder),
      ),
      child: Padding(
        padding: const EdgeInsets.all(13),
        child: Row(
          children: [
            Container(
              width: 76,
              height: 76,
              decoration: BoxDecoration(
                color: isDark ? const Color(0xFF3D1D18) : softGold,
                borderRadius: BorderRadius.circular(14),
              ),
              alignment: Alignment.center,
              child: Text(food.image, style: const TextStyle(fontSize: 38)),
            ),
            const SizedBox(width: 13),
            Expanded(
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Text(food.name, style: const TextStyle(fontWeight: FontWeight.w800, fontSize: 14)),
                  const SizedBox(height: 4),
                  Text(food.hotel, style: TextStyle(color: isDark ? const Color(0xFFCBB3A8) : mutedBrown, fontSize: 11)),
                  const SizedBox(height: 7),
                  Row(children: [
                    const Icon(Icons.star, size: 14, color: goldenYellow),
                    Text(
                      ' 4.${food.rating % 10}  •  ${food.minutes} min',
                      style: TextStyle(fontSize: 11, color: isDark ? const Color(0xFFCBB3A8) : mutedBrown),
                    ),
                  ]),
                  const SizedBox(height: 6),
                  Text(
                    '₹${food.price}',
                    style: TextStyle(fontWeight: FontWeight.w900, color: isDark ? goldenYellow : deepBrown),
                  ),
                ],
              ),
            ),
            IconButton.filled(
              onPressed: () {
                appState.add(food);
                ScaffoldMessenger.of(context).showSnackBar(SnackBar(
                  backgroundColor: deepBrown,
                  content: Text('${food.name} added to cart', style: const TextStyle(color: warmCream)),
                  duration: const Duration(milliseconds: 900),
                ));
              },
              style: IconButton.styleFrom(backgroundColor: goldenYellow, foregroundColor: darkBrown),
              icon: const Icon(Icons.add),
            ),
          ],
        ),
      ),
    );
  }
}

class CartPage extends StatelessWidget {
  const CartPage({super.key});

  @override
  Widget build(BuildContext context) {
    final isDark = Theme.of(context).brightness == Brightness.dark;
    return AnimatedBuilder(
      animation: appState,
      builder: (_, __) {
        if (appState.cart.isEmpty) {
          return const EmptyState(
            icon: Icons.shopping_cart_outlined,
            title: 'Your cart is empty',
            subtitle: 'Add delicious food to get started.',
          );
        }
        return ListView(
          padding: const EdgeInsets.all(18),
          children: [
            const Text('Your Cart', style: TextStyle(fontSize: 23, fontWeight: FontWeight.w900)),
            const SizedBox(height: 14),
            ...appState.cart.entries.map((e) => Card(
                  color: Theme.of(context).cardColor,
                  elevation: 0,
                  shape: RoundedRectangleBorder(
                    borderRadius: BorderRadius.circular(14),
                    side: BorderSide(color: isDark ? const Color(0xFF482722) : warmBorder),
                  ),
                  child: ListTile(
                    leading: Text(e.key.image, style: const TextStyle(fontSize: 28)),
                    title: Text(e.key.name, style: const TextStyle(fontWeight: FontWeight.bold)),
                    subtitle: Text('₹${e.key.price} × ${e.value}'),
                    trailing: Row(mainAxisSize: MainAxisSize.min, children: [
                      IconButton(
                        onPressed: () => appState.remove(e.key),
                        icon: Icon(Icons.remove_circle_outline, color: isDark ? warmCream : deepBrown),
                      ),
                      Text('${e.value}', style: const TextStyle(fontWeight: FontWeight.w800)),
                      IconButton(
                        onPressed: () => appState.add(e.key),
                        icon: const Icon(Icons.add_circle, color: goldenYellow),
                      ),
                    ]),
                  ),
                )),
            const SizedBox(height: 12),
            Card(
              color: Theme.of(context).cardColor,
              elevation: 0,
              shape: RoundedRectangleBorder(
                borderRadius: BorderRadius.circular(14),
                side: BorderSide(color: isDark ? const Color(0xFF482722) : warmBorder),
              ),
              child: Padding(
                padding: const EdgeInsets.all(17),
                child: Column(children: [
                  Row(mainAxisAlignment: MainAxisAlignment.spaceBetween, children: [
                    const Text('Total', style: TextStyle(fontWeight: FontWeight.w700)),
                    Text('₹${appState.total}', style: const TextStyle(fontSize: 22, fontWeight: FontWeight.w900)),
                  ]),
                  const SizedBox(height: 14),
                  SizedBox(
                    width: double.infinity,
                    child: FilledButton(
                      style: FilledButton.styleFrom(
                        backgroundColor: goldenYellow,
                        foregroundColor: darkBrown,
                        padding: const EdgeInsets.all(15),
                        textStyle: const TextStyle(fontWeight: FontWeight.w800, fontSize: 15),
                      ),
                      onPressed: () {
                        appState.placeOrder();
                        ScaffoldMessenger.of(context).showSnackBar(const SnackBar(
                          backgroundColor: deepBrown,
                          content: Text('Pickup order placed successfully!', style: TextStyle(color: warmCream)),
                        ));
                      },
                      child: const Text('Place pickup order'),
                    ),
                  ),
                ]),
              ),
            ),
          ],
        );
      },
    );
  }
}

class OrdersPage extends StatelessWidget {
  const OrdersPage({super.key});

  @override
  Widget build(BuildContext context) {
    final isDark = Theme.of(context).brightness == Brightness.dark;
    return AnimatedBuilder(
      animation: appState,
      builder: (_, __) => appState.orders.isEmpty
          ? const EmptyState(
              icon: Icons.receipt_long,
              title: 'No orders yet',
              subtitle: 'Your pickup orders will appear here.',
            )
          : ListView(
              padding: const EdgeInsets.all(18),
              children: [
                const Text('My Orders', style: TextStyle(fontSize: 23, fontWeight: FontWeight.w900)),
                const SizedBox(height: 12),
                ...appState.orders.map((o) => Card(
                      color: Theme.of(context).cardColor,
                      elevation: 0,
                      margin: const EdgeInsets.only(bottom: 12),
                      shape: RoundedRectangleBorder(
                        borderRadius: BorderRadius.circular(15),
                        side: BorderSide(color: isDark ? const Color(0xFF482722) : warmBorder),
                      ),
                      child: Padding(
                        padding: const EdgeInsets.all(16),
                        child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
                          Row(mainAxisAlignment: MainAxisAlignment.spaceBetween, children: [
                            Text('#${o.id}', style: const TextStyle(fontWeight: FontWeight.w900)),
                            StatusPill(o.status),
                          ]),
                          const SizedBox(height: 9),
                          Text(o.item, style: const TextStyle(fontWeight: FontWeight.w600)),
                          const SizedBox(height: 5),
                          Text(o.hotel, style: TextStyle(color: isDark ? const Color(0xFFCBB3A8) : mutedBrown)),
                          const Divider(height: 22),
                          Row(mainAxisAlignment: MainAxisAlignment.spaceBetween, children: [
                            Text('Pickup ${o.time}', style: TextStyle(fontSize: 12, color: isDark ? const Color(0xFFCBB3A8) : mutedBrown)),
                            Text(
                              '₹${o.amount}',
                              style: TextStyle(fontWeight: FontWeight.w900, color: isDark ? goldenYellow : deepBrown),
                            ),
                          ]),
                        ]),
                      ),
                    )),
              ],
            ),
    );
  }
}

class StatusPill extends StatelessWidget {
  final String status;
  const StatusPill(this.status, {super.key});

  @override
  Widget build(BuildContext context) {
    final color = status == 'Ready'
        ? const Color(0xFF1F8A5B)
        : status == 'Completed'
            ? deepBrown
            : status == 'Preparing'
                ? const Color(0xFFB35D15)
                : const Color(0xFF9C6D0D);
    return Container(
      padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 6),
      decoration: BoxDecoration(color: color.withOpacity(0.14), borderRadius: BorderRadius.circular(20)),
      child: Text(status, style: TextStyle(color: color, fontSize: 11, fontWeight: FontWeight.bold)),
    );
  }
}

class ProfilePage extends StatelessWidget {
  const ProfilePage({super.key});

  @override
  Widget build(BuildContext context) {
    final isDark = Theme.of(context).brightness == Brightness.dark;
    return ListView(
      padding: const EdgeInsets.all(18),
      children: [
        const CircleAvatar(
          radius: 42,
          backgroundColor: deepBrown,
          child: Icon(Icons.person, size: 44, color: goldenYellow),
        ),
        const SizedBox(height: 12),
        const Center(child: Text('Quick Pickup Guest', style: TextStyle(fontSize: 20, fontWeight: FontWeight.w900))),
        Center(
          child: Text(
            'Manage your pickup experience',
            style: TextStyle(color: isDark ? const Color(0xFFCBB3A8) : mutedBrown),
          ),
        ),
        const SizedBox(height: 24),
        for (final item in [
          (Icons.person_outline, 'Personal information'),
          (Icons.location_on_outlined, 'Saved pickup locations'),
          (Icons.notifications_none, 'Notifications'),
          (Icons.help_outline, 'Help & support'),
          (Icons.info_outline, 'About Quick Pickup'),
        ])
          Card(
            color: Theme.of(context).cardColor,
            elevation: 0,
            margin: const EdgeInsets.only(bottom: 10),
            shape: RoundedRectangleBorder(
              borderRadius: BorderRadius.circular(14),
              side: BorderSide(color: isDark ? const Color(0xFF482722) : warmBorder),
            ),
            child: ListTile(
              leading: Icon(item.$1, color: isDark ? goldenYellow : deepBrown),
              title: Text(item.$2, style: const TextStyle(fontWeight: FontWeight.w600)),
              trailing: const Icon(Icons.chevron_right),
            ),
          ),
      ],
    );
  }
}

class SettingsPage extends StatefulWidget {
  const SettingsPage({super.key});
  @override
  State<SettingsPage> createState() => _SettingsPageState();
}

class _SettingsPageState extends State<SettingsPage> {
  bool notifications = true;
  bool orderUpdates = true;
  String language = 'English';
  String displayName = 'Quick Pickup Guest';

  void message(String text) => ScaffoldMessenger.of(context).showSnackBar(
        SnackBar(backgroundColor: deepBrown, content: Text(text, style: const TextStyle(color: warmCream)), behavior: SnackBarBehavior.floating),
      );

  Future<void> editProfile() async {
    final controller = TextEditingController(text: displayName);
    final result = await showDialog<String>(
      context: context,
      builder: (context) => AlertDialog(
        title: const Text('Edit profile'),
        content: TextField(controller: controller, decoration: const InputDecoration(labelText: 'Display name')),
        actions: [
          TextButton(onPressed: () => Navigator.pop(context), child: const Text('Cancel')),
          FilledButton(
            style: FilledButton.styleFrom(backgroundColor: goldenYellow, foregroundColor: darkBrown),
            onPressed: () => Navigator.pop(context, controller.text.trim()),
            child: const Text('Save'),
          ),
        ],
      ),
    );
    if (result != null && result.isNotEmpty) setState(() => displayName = result);
  }

  Future<void> changePassword() async {
    final controller = TextEditingController();
    await showDialog<void>(
      context: context,
      builder: (context) => AlertDialog(
        title: const Text('Change password'),
        content: TextField(controller: controller, obscureText: true, decoration: const InputDecoration(labelText: 'New password')),
        actions: [
          TextButton(onPressed: () => Navigator.pop(context), child: const Text('Cancel')),
          FilledButton(
            style: FilledButton.styleFrom(backgroundColor: goldenYellow, foregroundColor: darkBrown),
            onPressed: () {
              Navigator.pop(context);
              message('Demo only: connect authentication to update your password.');
            },
            child: const Text('Update'),
          ),
        ],
      ),
    );
  }

  Widget settingCard({
    required IconData icon,
    required String title,
    required String subtitle,
    Widget? trailing,
    VoidCallback? onTap,
  }) {
    final isDark = Theme.of(context).brightness == Brightness.dark;
    return Card(
      color: Theme.of(context).cardColor,
      elevation: 0,
      margin: const EdgeInsets.only(bottom: 10),
      shape: RoundedRectangleBorder(
        borderRadius: BorderRadius.circular(14),
        side: BorderSide(color: isDark ? const Color(0xFF482722) : warmBorder),
      ),
      child: ListTile(
        leading: CircleAvatar(
          backgroundColor: isDark ? const Color(0xFF4A211C) : softGold,
          child: Icon(icon, color: isDark ? goldenYellow : deepBrown),
        ),
        title: Text(title, style: const TextStyle(fontWeight: FontWeight.w700)),
        subtitle: Text(subtitle),
        trailing: trailing ?? const Icon(Icons.chevron_right),
        onTap: onTap,
      ),
    );
  }

  @override
  Widget build(BuildContext context) {
    final isDark = Theme.of(context).brightness == Brightness.dark;
    final sectionStyle = TextStyle(
      fontSize: 11,
      color: isDark ? const Color(0xFFCBB3A8) : mutedBrown,
      fontWeight: FontWeight.w900,
      letterSpacing: 1.2,
    );

    return ListView(
      padding: const EdgeInsets.all(18),
      children: [
        const Text('Settings', style: TextStyle(fontSize: 24, fontWeight: FontWeight.w900)),
        const SizedBox(height: 5),
        Text(
          'Manage your account and app preferences',
          style: TextStyle(color: isDark ? const Color(0xFFCBB3A8) : mutedBrown),
        ),
        const SizedBox(height: 18),
        Text('ACCOUNT', style: sectionStyle),
        const SizedBox(height: 8),
        settingCard(icon: Icons.person_outline, title: 'Personal information', subtitle: displayName, onTap: editProfile),
        settingCard(icon: Icons.lock_outline, title: 'Change password', subtitle: 'Update your account password', onTap: changePassword),
        const SizedBox(height: 8),
        Text('PREFERENCES', style: sectionStyle),
        const SizedBox(height: 8),
        settingCard(
          icon: Icons.notifications_outlined,
          title: 'Push notifications',
          subtitle: 'Receive app notifications',
          trailing: Switch(
            value: notifications,
            activeColor: darkBrown,
            activeTrackColor: goldenYellow,
            onChanged: (v) => setState(() => notifications = v),
          ),
        ),
        settingCard(
          icon: Icons.receipt_long_outlined,
          title: 'Order updates',
          subtitle: 'Get notified about pickup status',
          trailing: Switch(
            value: orderUpdates,
            activeColor: darkBrown,
            activeTrackColor: goldenYellow,
            onChanged: (v) => setState(() => orderUpdates = v),
          ),
        ),
        settingCard(
          icon: Icons.dark_mode_outlined,
          title: 'Dark mode',
          subtitle: 'Change the app appearance',
          trailing: ValueListenableBuilder<bool>(
            valueListenable: appDarkMode,
            builder: (_, value, __) => Switch(
              value: value,
              activeColor: darkBrown,
              activeTrackColor: goldenYellow,
              onChanged: (v) => appDarkMode.value = v,
            ),
          ),
        ),
        Card(
          color: Theme.of(context).cardColor,
          elevation: 0,
          margin: const EdgeInsets.only(bottom: 10),
          shape: RoundedRectangleBorder(
            borderRadius: BorderRadius.circular(14),
            side: BorderSide(color: isDark ? const Color(0xFF482722) : warmBorder),
          ),
          child: ListTile(
            leading: CircleAvatar(
              backgroundColor: isDark ? const Color(0xFF4A211C) : softGold,
              child: Icon(Icons.language, color: isDark ? goldenYellow : deepBrown),
            ),
            title: const Text('Language', style: TextStyle(fontWeight: FontWeight.w700)),
            subtitle: Text(language),
            trailing: DropdownButton<String>(
              value: language,
              underline: const SizedBox(),
              items: const [
                DropdownMenuItem(value: 'English', child: Text('English')),
                DropdownMenuItem(value: 'Tamil', child: Text('Tamil')),
                DropdownMenuItem(value: 'Hindi', child: Text('Hindi')),
              ],
              onChanged: (v) {
                if (v != null) setState(() => language = v);
              },
            ),
          ),
        ),
        const SizedBox(height: 8),
        Text('SUPPORT', style: sectionStyle),
        const SizedBox(height: 8),
        settingCard(
          icon: Icons.privacy_tip_outlined,
          title: 'Privacy & security',
          subtitle: 'Your data and privacy information',
          onTap: () => showAboutDialog(
            context: context,
            applicationName: 'Quick Pickup',
            applicationVersion: '1.0.0',
            applicationIcon: const QuickPickupLogoBadge(size: 48, solidBackground: true),
            children: const [Text('Demo privacy information. Add your published privacy policy before launch.')],
          ),
        ),
        settingCard(
          icon: Icons.help_outline,
          title: 'Help & support',
          subtitle: 'Frequently asked questions and assistance',
          onTap: () => showDialog(
            context: context,
            builder: (_) => AlertDialog(
              title: const Text('Help & Support'),
              content: const Text('For assistance, contact support@quickpickup.in'),
              actions: [TextButton(onPressed: () => Navigator.pop(context), child: const Text('Close'))],
            ),
          ),
        ),
        settingCard(
          icon: Icons.info_outline,
          title: 'About Quick Pickup',
          subtitle: 'Version 1.0.0',
          onTap: () => showAboutDialog(
            context: context,
            applicationName: 'Quick Pickup',
            applicationVersion: '1.0.0',
            applicationIcon: const QuickPickupLogoBadge(size: 48, solidBackground: true),
          ),
        ),
        const SizedBox(height: 8),
        OutlinedButton.icon(
          onPressed: () => showDialog(
            context: context,
            builder: (_) => AlertDialog(
              title: const Text('Log out?'),
              content: const Text('This demo does not have account authentication yet.'),
              actions: [TextButton(onPressed: () => Navigator.pop(context), child: const Text('Close'))],
            ),
          ),
          icon: const Icon(Icons.logout),
          label: const Text('Log out'),
          style: OutlinedButton.styleFrom(
            foregroundColor: const Color(0xFFB53333),
            side: const BorderSide(color: Color(0xFFB53333)),
            padding: const EdgeInsets.all(14),
          ),
        ),
        const SizedBox(height: 20),
        Center(
          child: Text(
            'QUICK PICKUP • VERSION 1.0.0',
            style: TextStyle(color: isDark ? const Color(0xFFCBB3A8) : mutedBrown, fontSize: 10, letterSpacing: 1),
          ),
        ),
      ],
    );
  }
}

class EmptyState extends StatelessWidget {
  final IconData icon;
  final String title, subtitle;
  const EmptyState({super.key, required this.icon, required this.title, required this.subtitle});

  @override
  Widget build(BuildContext context) {
    final isDark = Theme.of(context).brightness == Brightness.dark;
    return Center(
      child: Padding(
        padding: const EdgeInsets.all(30),
        child: Column(
          mainAxisSize: MainAxisSize.min,
          children: [
            Icon(icon, size: 65, color: isDark ? goldenYellow : deepBrown),
            const SizedBox(height: 15),
            Text(title, style: const TextStyle(fontSize: 20, fontWeight: FontWeight.w900)),
            const SizedBox(height: 6),
            Text(subtitle, textAlign: TextAlign.center, style: TextStyle(color: isDark ? const Color(0xFFCBB3A8) : mutedBrown)),
          ],
        ),
      ),
    );
  }
}

class _FooterArchPainter extends CustomPainter {
  final Color bodyColor;
  final Color bgColor;
  const _FooterArchPainter({required this.bodyColor, required this.bgColor});

  @override
  void paint(Canvas canvas, Size size) {
    canvas.drawRect(Offset.zero & size, Paint()..color = bgColor);

    final goldPaint = Paint()..color = goldenYellow..style = PaintingStyle.fill;
    final bodyPaint = Paint()..color = bodyColor..style = PaintingStyle.fill;

    final goldPath = Path()
      ..moveTo(0, size.height * 0.78)
      ..quadraticBezierTo(size.width * 0.25, -size.height * 0.14, size.width * 0.50, size.height * 0.42)
      ..quadraticBezierTo(size.width * 0.75, size.height * 0.96, size.width, size.height * 0.32)
      ..lineTo(size.width, size.height)
      ..lineTo(0, size.height)
      ..close();

    final bodyPath = Path()
      ..moveTo(0, size.height * 0.92)
      ..quadraticBezierTo(size.width * 0.25, size.height * 0.04, size.width * 0.50, size.height * 0.60)
      ..quadraticBezierTo(size.width * 0.75, size.height * 1.12, size.width, size.height * 0.50)
      ..lineTo(size.width, size.height)
      ..lineTo(0, size.height)
      ..close();

    canvas.drawPath(goldPath, goldPaint);
    canvas.drawPath(bodyPath, bodyPaint);
  }

  @override
  bool shouldRepaint(covariant _FooterArchPainter oldDelegate) =>
      oldDelegate.bodyColor != bodyColor || oldDelegate.bgColor != bgColor;
}

class QuickPickupFooter extends StatelessWidget {
  final ValueChanged<int>? onSelectTab;
  const QuickPickupFooter({super.key, this.onSelectTab});

  void _toast(BuildContext context, String text) {
    ScaffoldMessenger.of(context).showSnackBar(SnackBar(
      backgroundColor: deepBrown,
      content: Text(text, style: const TextStyle(color: warmCream)),
      duration: const Duration(milliseconds: 1400),
    ));
  }

  Widget _heading(String title) => Row(
        mainAxisSize: MainAxisSize.min,
        children: [
          Container(
            width: 14,
            height: 3,
            decoration: BoxDecoration(color: goldenYellow, borderRadius: BorderRadius.circular(99)),
          ),
          const SizedBox(width: 8),
          Text(title, style: const TextStyle(color: goldenYellow, fontSize: 15, fontWeight: FontWeight.w800)),
        ],
      );

  Widget _brandCard() => Container(
        padding: const EdgeInsets.all(18),
        decoration: BoxDecoration(
          color: darkBrown.withOpacity(0.45),
          borderRadius: BorderRadius.circular(18),
          border: Border.all(color: goldenYellow.withOpacity(0.30)),
        ),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          mainAxisSize: MainAxisSize.min,
          children: [
            Row(
              children: [
                const QuickPickupLogoBadge(size: 48),
                const SizedBox(width: 12),
                const Flexible(
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Text.rich(
                        TextSpan(
                          style: TextStyle(fontSize: 21, fontWeight: FontWeight.w900, height: 1.1),
                          children: [
                            TextSpan(text: 'Quick ', style: TextStyle(color: warmCream)),
                            TextSpan(text: 'Pickup', style: TextStyle(color: goldenYellow)),
                          ],
                        ),
                      ),
                      SizedBox(height: 2),
                      Text(
                        'ORDER AHEAD PORTAL',
                        style: TextStyle(color: Color(0xBBFFF6EE), fontSize: 9, letterSpacing: 1.3, fontWeight: FontWeight.w700),
                      ),
                    ],
                  ),
                ),
              ],
            ),
            const SizedBox(height: 12),
            Text(
              'Skip the Queue. Enjoy Your Food. Built for fast hotel food pickups across Chennai.',
              style: TextStyle(color: warmCream.withOpacity(0.86), fontSize: 12, height: 1.45),
            ),
            const SizedBox(height: 12),
            Container(
              padding: const EdgeInsets.symmetric(horizontal: 11, vertical: 6),
              decoration: BoxDecoration(
                color: goldenYellow.withOpacity(0.16),
                borderRadius: BorderRadius.circular(999),
                border: Border.all(color: goldenYellow.withOpacity(0.38)),
              ),
              child: const Row(
                mainAxisSize: MainAxisSize.min,
                children: [
                  Icon(Icons.access_time_filled, size: 13, color: goldenYellow),
                  SizedBox(width: 6),
                  Text('Pickup Hours: 7 AM – 11 PM', style: TextStyle(color: goldenYellow, fontSize: 11, fontWeight: FontWeight.w700)),
                ],
              ),
            ),
          ],
        ),
      );

  Widget _quickLinks(BuildContext context) {
    Widget link(String label, VoidCallback onTap) => InkWell(
          onTap: onTap,
          child: Padding(
            padding: const EdgeInsets.symmetric(vertical: 5),
            child: Row(
              mainAxisSize: MainAxisSize.min,
              children: [
                const Icon(Icons.chevron_right, size: 15, color: goldenYellow),
                const SizedBox(width: 4),
                Text(label, style: TextStyle(color: warmCream.withOpacity(0.92), fontSize: 13)),
              ],
            ),
          ),
        );

    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      mainAxisSize: MainAxisSize.min,
      children: [
        _heading('Quick Links'),
        const SizedBox(height: 12),
        link('Home', () => onSelectTab?.call(0)),
        link('Browse Restaurants', () => _toast(context, 'Showing nearby partner restaurants')),
        link('Track Order', () => onSelectTab?.call(1)),
        link('My Cart', () => onSelectTab?.call(2)),
        link('About Us', () => onSelectTab?.call(4)),
      ],
    );
  }

  Widget _contactColumn() {
    Widget pill(IconData icon, String text) => Container(
          margin: const EdgeInsets.only(bottom: 9),
          padding: const EdgeInsets.symmetric(horizontal: 11, vertical: 8),
          decoration: BoxDecoration(
            color: warmCream.withOpacity(0.08),
            borderRadius: BorderRadius.circular(12),
            border: Border.all(color: warmCream.withOpacity(0.14)),
          ),
          child: Row(
            children: [
              CircleAvatar(
                radius: 13,
                backgroundColor: goldenYellow,
                foregroundColor: darkBrown,
                child: Icon(icon, size: 14),
              ),
              const SizedBox(width: 10),
              Expanded(child: Text(text, style: TextStyle(color: warmCream.withOpacity(0.94), fontSize: 12.5))),
            ],
          ),
        );

    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      mainAxisSize: MainAxisSize.min,
      children: [
        _heading('Contact Us'),
        const SizedBox(height: 12),
        pill(Icons.phone, '+91 98765 43210'),
        pill(Icons.email, 'support@quickpickup.in'),
        pill(Icons.location_on, 'Chennai, Tamil Nadu'),
      ],
    );
  }

  Widget _followColumn(BuildContext context) {
    Widget social(Widget child, String label) => InkWell(
          onTap: () => _toast(context, label),
          borderRadius: BorderRadius.circular(12),
          child: Container(
            width: 38,
            height: 38,
            decoration: BoxDecoration(color: warmCream, borderRadius: BorderRadius.circular(11)),
            alignment: Alignment.center,
            child: IconTheme(data: const IconThemeData(color: deepBrown), child: DefaultTextStyle(style: const TextStyle(color: deepBrown), child: child)),
          ),
        );

    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      mainAxisSize: MainAxisSize.min,
      children: [
        _heading('Follow Us'),
        const SizedBox(height: 14),
        Wrap(
          spacing: 10,
          runSpacing: 10,
          children: [
            social(const Icon(Icons.camera_alt_outlined, size: 18), 'Instagram: @quickpickup.in'),
            social(const Icon(Icons.play_arrow_rounded, size: 20), 'YouTube: Quick Pickup Official'),
            social(const Text('X', style: TextStyle(fontWeight: FontWeight.w900, fontSize: 14)), 'X: @quickpickup_in'),
            social(const Text('in', style: TextStyle(fontWeight: FontWeight.w900, fontSize: 14)), 'LinkedIn: Quick Pickup India'),
          ],
        ),
      ],
    );
  }

  @override
  Widget build(BuildContext context) {
    final isDark = Theme.of(context).brightness == Brightness.dark;
    final footerBg = isDark ? const Color(0xFF3D120F) : deepBrown;
    final pageBg = Theme.of(context).scaffoldBackgroundColor;

    return Column(
      crossAxisAlignment: CrossAxisAlignment.stretch,
      children: [
        ClipRRect(
          borderRadius: BorderRadius.circular(24),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.stretch,
            children: [
              SizedBox(
                height: 30,
                child: CustomPaint(painter: _FooterArchPainter(bodyColor: footerBg, bgColor: pageBg)),
              ),
              Container(
                decoration: BoxDecoration(
                  gradient: LinearGradient(
                    colors: isDark
                        ? const [Color(0xFF3D120F), Color(0xFF2C0D0B)]
                        : const [deepBrown, Color(0xFF4A1512)],
                    begin: Alignment.topLeft,
                    end: Alignment.bottomRight,
                  ),
                ),
                padding: const EdgeInsets.fromLTRB(22, 22, 22, 22),
                child: LayoutBuilder(
                  builder: (context, constraints) {
                    final isDesktop = constraints.maxWidth >= 740;
                    return Column(
                      crossAxisAlignment: CrossAxisAlignment.stretch,
                      children: [
                        if (isDesktop)
                          Row(
                            crossAxisAlignment: CrossAxisAlignment.start,
                            children: [
                              Expanded(flex: 13, child: _brandCard()),
                              const SizedBox(width: 22),
                              Expanded(flex: 9, child: _quickLinks(context)),
                              const SizedBox(width: 20),
                              Expanded(flex: 12, child: _contactColumn()),
                              const SizedBox(width: 20),
                              Expanded(flex: 10, child: _followColumn(context)),
                            ],
                          )
                        else
                          Column(
                            crossAxisAlignment: CrossAxisAlignment.start,
                            children: [
                              _brandCard(),
                              const SizedBox(height: 20),
                              _quickLinks(context),
                              const SizedBox(height: 18),
                              _contactColumn(),
                              const SizedBox(height: 16),
                              _followColumn(context),
                            ],
                          ),
                        const SizedBox(height: 22),
                        Container(
                          padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 12),
                          decoration: BoxDecoration(
                            color: darkBrown.withOpacity(0.55),
                            borderRadius: BorderRadius.circular(14),
                            border: Border.all(color: warmCream.withOpacity(0.12)),
                          ),
                          child: Wrap(
                            alignment: WrapAlignment.spaceBetween,
                            crossAxisAlignment: WrapCrossAlignment.center,
                            runSpacing: 10,
                            spacing: 12,
                            children: [
                              Wrap(
                                spacing: 10,
                                crossAxisAlignment: WrapCrossAlignment.center,
                                children: [
                                  GestureDetector(
                                    onTap: () => _toast(context, 'Terms & Conditions — Quick Pickup'),
                                    child: Text('Terms & Conditions', style: TextStyle(color: warmCream.withOpacity(0.9), fontSize: 12)),
                                  ),
                                  Text('•', style: TextStyle(color: goldenYellow.withOpacity(0.65), fontSize: 12)),
                                  GestureDetector(
                                    onTap: () => _toast(context, 'Privacy Policy — Quick Pickup'),
                                    child: Text('Privacy Policy', style: TextStyle(color: warmCream.withOpacity(0.9), fontSize: 12)),
                                  ),
                                  Text('•', style: TextStyle(color: goldenYellow.withOpacity(0.65), fontSize: 12)),
                                  GestureDetector(
                                    onTap: () => onSelectTab?.call(4),
                                    child: Text('About Us', style: TextStyle(color: warmCream.withOpacity(0.9), fontSize: 12)),
                                  ),
                                ],
                              ),
                              Text(
                                '© 2026 Quick Pickup. All rights reserved.',
                                style: TextStyle(color: warmCream.withOpacity(0.86), fontSize: 12),
                              ),
                            ],
                          ),
                        ),
                      ],
                    );
                  },
                ),
              ),
            ],
          ),
        ),
      ],
    );
  }
}
