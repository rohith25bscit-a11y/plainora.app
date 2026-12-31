import 'package:firebase_auth/firebase_auth.dart';
import 'package:firebase_core/firebase_core.dart';
import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import 'l10n/app_strings.dart';
import 'models/models.dart';
import 'screens/auth_screen.dart';
import 'screens/main_shell.dart';
import 'screens/splash_screen.dart';
import 'services/auth_service.dart';
import 'theme/app_theme.dart';

Future<void> main() async {
  WidgetsFlutterBinding.ensureInitialized();
  await Firebase.initializeApp();
  runApp(
    ChangeNotifierProvider(
      create: (_) => LanguageProvider(),
      child: const PlainoraApp(),
    ),
  );
}

class PlainoraApp extends StatelessWidget {
  const PlainoraApp({super.key});

  @override
  Widget build(BuildContext context) {
    final authService = AuthService();

    return MaterialApp(
      title: 'Plainora',
      debugShowCheckedModeBanner: false,
      theme: AppTheme.lightTheme,
      home: StreamBuilder<User?>(
        stream: authService.authStateChanges,
        builder: (context, authSnap) {
          if (authSnap.connectionState == ConnectionState.waiting) {
            return const SplashScreen();
          }
          final fbUser = authSnap.data;
          if (fbUser == null) {
            return const AuthScreen();
          }
          return FutureBuilder<AppUserModel?>(
            future: authService.getUserProfile(fbUser.uid),
            builder: (context, profileSnap) {
              if (profileSnap.connectionState == ConnectionState.waiting) {
                return const SplashScreen();
              }
              final user = profileSnap.data ??
                  AppUserModel(
                    uid: fbUser.uid,
                    name: fbUser.displayName ?? 'Citizen',
                    email: fbUser.email ?? '',
                  );
              return MainShell(user: user);
            },
          );
        },
      ),
    );
  }
}
