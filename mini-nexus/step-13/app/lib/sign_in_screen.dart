import 'package:flutter/material.dart';
import 'package:provider/provider.dart';

import 'api.dart';
import 'session.dart';

class SignInScreen extends StatefulWidget {
  const SignInScreen({super.key});
  @override
  State<SignInScreen> createState() => _SignInScreenState();
}

class _SignInScreenState extends State<SignInScreen> {
  final name = TextEditingController(), email = TextEditingController(), password = TextEditingController();
  bool isNew = false, busy = false;
  String? error;

  Future<void> submit() async {
    setState(() { busy = true; error = null; });
    final session = context.read<Session>();
    try {
      isNew
          ? await session.register(name.text, email.text, password.text)
          : await session.signIn(email.text, password.text);
    } on ApiException catch (e) {
      if (mounted) setState(() => error = e.message);
    } finally {
      if (mounted) setState(() => busy = false);
    }
  }

  @override
  void dispose() {
    name.dispose(); email.dispose(); password.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) => Scaffold(
    body: SafeArea(
      child: ListView(
        padding: const EdgeInsets.all(24),
        children: [
          const SizedBox(height: 48),
          Text('Mini-Nexus', style: Theme.of(context).textTheme.displaySmall),
          const SizedBox(height: 24),
          if (isNew) TextField(controller: name, decoration: const InputDecoration(labelText: 'Name')),
          TextField(controller: email, keyboardType: TextInputType.emailAddress, decoration: const InputDecoration(labelText: 'Email')),
          TextField(controller: password, obscureText: true, decoration: const InputDecoration(labelText: 'Password')),
          if (error != null)
            Padding(padding: const EdgeInsets.only(top: 16), child: Text(error!, style: TextStyle(color: Theme.of(context).colorScheme.error))),
          const SizedBox(height: 24),
          FilledButton(onPressed: busy ? null : submit, child: Text(isNew ? 'Create account' : 'Sign in')),
          TextButton(onPressed: () => setState(() => isNew = !isNew), child: Text(isNew ? 'I have an account' : 'New here? Create an account')),
        ],
      ),
    ),
  );
}
