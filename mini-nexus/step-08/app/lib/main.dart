import 'package:flutter/material.dart';
import 'package:provider/provider.dart';

import 'api.dart';
import 'home_screen.dart';
import 'session.dart';
import 'sign_in_screen.dart';

void main() => runApp(
  ChangeNotifierProvider(create: (_) => Session(ApiClient())..restore(), child: const MiniNexus()),
);

class MiniNexus extends StatelessWidget {
  const MiniNexus({super.key});

  @override
  Widget build(BuildContext context) {
    final session = context.watch<Session>();
    return MaterialApp(
      title: 'Mini-Nexus',
      theme: ThemeData(colorSchemeSeed: const Color(0xFF263B84)),
      home: session.loading
          ? const Scaffold(body: Center(child: CircularProgressIndicator()))
          : session.user == null
          ? const SignInScreen()
          : const HomeScreen(),
    );
  }
}
