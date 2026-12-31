import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import '../l10n/app_strings.dart';
import '../models/models.dart';
import 'home_screen.dart';
import 'search_screen.dart';
import 'saved_screen.dart';
import 'checklist_screen.dart';
import 'profile_screen.dart';

class MainShell extends StatefulWidget {
  final AppUserModel user;
  const MainShell({super.key, required this.user});

  @override
  State<MainShell> createState() => _MainShellState();
}

class _MainShellState extends State<MainShell> {
  int _index = 0;

  @override
  Widget build(BuildContext context) {
    final lang = context.watch<LanguageProvider>();
    final screens = [
      HomeScreen(user: widget.user),
      SearchScreen(user: widget.user),
      SavedScreen(user: widget.user),
      ChecklistScreen(user: widget.user),
      ProfileScreen(user: widget.user),
    ];

    return Scaffold(
      body: IndexedStack(index: _index, children: screens),
      bottomNavigationBar: BottomNavigationBar(
        currentIndex: _index,
        onTap: (i) => setState(() => _index = i),
        items: [
          BottomNavigationBarItem(
            icon: const Icon(Icons.home_outlined),
            activeIcon: const Icon(Icons.home),
            label: lang.tr('Home', 'முகப்பு'),
          ),
          BottomNavigationBarItem(
            icon: const Icon(Icons.search),
            label: lang.tr('Search', 'தேடல்'),
          ),
          BottomNavigationBarItem(
            icon: const Icon(Icons.bookmark_border),
            activeIcon: const Icon(Icons.bookmark),
            label: lang.tr('Saved', 'சேமித்தவை'),
          ),
          BottomNavigationBarItem(
            icon: const Icon(Icons.check_box_outlined),
            activeIcon: const Icon(Icons.check_box),
            label: lang.tr('Checklist', 'பட்டியல்'),
          ),
          BottomNavigationBarItem(
            icon: const Icon(Icons.person_outline),
            activeIcon: const Icon(Icons.person),
            label: lang.tr('Profile', 'சுயவிவரம்'),
          ),
        ],
      ),
    );
  }
}
