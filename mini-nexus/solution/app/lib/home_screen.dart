import 'dart:async';

import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import 'package:qr_flutter/qr_flutter.dart';

import 'api.dart';
import 'live.dart';
import 'session.dart';
import 'spending_card.dart';

String jd(int fils) => '${(fils / 1000).toStringAsFixed(2)} JD';

class HomeScreen extends StatefulWidget {
  const HomeScreen({super.key});
  @override
  State<HomeScreen> createState() => _HomeScreenState();
}

class _HomeScreenState extends State<HomeScreen> {
  late final Session session = context.read<Session>();
  List<dynamic> receipts = [];
  Map<String, dynamic>? month;
  String? insight;
  bool loading = true;
  String? error;
  late final LiveReceipts live;

  @override
  void initState() {
    super.initState();
    load();
    // Load again on every connection, so nothing sent while offline is missed.
    live = LiveReceipts(session.api.token!, onConnect: load, onEvent: heard);
  }

  @override
  void dispose() {
    live.close();
    super.dispose();
  }

  void heard(String event, dynamic data) {
    if (!mounted) return;
    final text = switch (event) {
      'receipt:new' => 'New receipt from ${data['store_name']}: ${jd(data['total_fils'])}',
      'budget:alert' => 'Your ${data['category']} budget reached ${data['level']}%',
      _ => null,
    };
    if (text != null) ScaffoldMessenger.of(context).showSnackBar(SnackBar(content: Text(text)));
    unawaited(load());
  }

  Future<void> load() async {
    try {
      final data = await session.api.get('/api/receipts');
      final spending = await session.api.get('/api/spending/month');
      await session.refresh();
      if (!mounted) return;
      setState(() { receipts = data['receipts']; month = spending; error = null; });
    } on ApiException catch (e) {
      if (e.status == 401) return session.signOut();
      if (mounted) setState(() => error = e.message);
    } finally {
      if (mounted) setState(() => loading = false);
    }
  }

  // Asked only when the user taps, because a real AI call costs money.
  Future<void> askInsight() async {
    String text;
    try {
      text = (await session.api.get('/api/ai/insight'))['insight'] ?? 'Add at least 3 receipts first.';
    } on ApiException catch (e) {
      text = e.message;
    }
    if (mounted) setState(() => insight = text);
  }

  Future<void> add() async {
    final body = await showDialog<Map<String, dynamic>>(context: context, builder: (_) => const AddReceiptDialog());
    if (body == null) return;
    try {
      await session.api.post('/api/receipts', body);
      await load();
    } on ApiException catch (e) {
      if (mounted) ScaffoldMessenger.of(context).showSnackBar(SnackBar(content: Text(e.message)));
    }
  }

  void showCode() => showModalBottomSheet<void>(
    context: context,
    builder: (_) => Padding(
      padding: const EdgeInsets.all(32),
      child: Column(mainAxisSize: MainAxisSize.min, children: [
        QrImageView(data: session.user!['serial'], size: 220, backgroundColor: Colors.white),
        const SizedBox(height: 12),
        SelectableText(session.user!['serial']),
      ]),
    ),
  );

  @override
  Widget build(BuildContext context) {
    final user = context.watch<Session>().user;
    if (user == null) return const SizedBox.shrink();
    return Scaffold(
      appBar: AppBar(
        title: Text('Hello, ${user['name']}'),
        actions: [
          IconButton(tooltip: 'My code', onPressed: showCode, icon: const Icon(Icons.qr_code)),
          IconButton(tooltip: 'Sign out', onPressed: session.signOut, icon: const Icon(Icons.logout)),
        ],
      ),
      floatingActionButton: FloatingActionButton.extended(onPressed: add, icon: const Icon(Icons.add), label: const Text('Add receipt')),
      body: loading
          ? const Center(child: CircularProgressIndicator())
          : RefreshIndicator(
              onRefresh: load,
              child: ListView(
                padding: const EdgeInsets.fromLTRB(16, 8, 16, 96),
                children: [
                  if (error != null) Text(error!, style: TextStyle(color: Theme.of(context).colorScheme.error)),
                  Text('${user['points']} points', style: Theme.of(context).textTheme.headlineMedium),
                  if (month != null) SpendingCard(month: month!, api: session.api, onChanged: load),
                  Card(
                    child: ListTile(
                      leading: const Icon(Icons.auto_awesome),
                      title: Text(insight ?? 'What does my month look like?'),
                      trailing: TextButton(onPressed: askInsight, child: const Text('Ask')),
                    ),
                  ),
                  if (receipts.isEmpty) const Padding(padding: EdgeInsets.all(32), child: Text('No receipts yet.', textAlign: TextAlign.center)),
                  for (final r in receipts)
                    ListTile(
                      title: Text(r['store_name']),
                      subtitle: Text(r['refunded'] == true ? '${r['category']} · refunded' : r['category']),
                      trailing: Text(jd(r['total_fils'])),
                    ),
                ],
              ),
            ),
    );
  }
}

class AddReceiptDialog extends StatefulWidget {
  const AddReceiptDialog({super.key});
  @override
  State<AddReceiptDialog> createState() => _AddReceiptDialogState();
}

class _AddReceiptDialogState extends State<AddReceiptDialog> {
  static const categories = ['Supermarket', 'Food', 'Pharmacy', 'Fuel', 'Other'];
  final store = TextEditingController(), total = TextEditingController();
  String category = categories.first;
  String? error;

  void save() {
    final dinars = double.tryParse(total.text);
    if (store.text.trim().isEmpty || dinars == null || dinars <= 0) {
      return setState(() => error = 'Type a store and a total, such as 4.50');
    }
    Navigator.pop(context, {'storeName': store.text, 'category': category, 'totalFils': (dinars * 1000).round()});
  }

  @override
  void dispose() {
    store.dispose(); total.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) => AlertDialog(
    title: const Text('Add a receipt'),
    content: SingleChildScrollView(
      child: Column(mainAxisSize: MainAxisSize.min, children: [
        TextField(controller: store, decoration: const InputDecoration(labelText: 'Store')),
        TextField(controller: total, keyboardType: const TextInputType.numberWithOptions(decimal: true), decoration: InputDecoration(labelText: 'Total in JD', errorText: error)),
        DropdownButtonFormField(
          initialValue: category,
          decoration: const InputDecoration(labelText: 'Category'),
          items: [for (final c in categories) DropdownMenuItem(value: c, child: Text(c))],
          onChanged: (c) => category = c!,
        ),
      ]),
    ),
    actions: [
      TextButton(onPressed: () => Navigator.pop(context), child: const Text('Cancel')),
      FilledButton(onPressed: save, child: const Text('Save')),
    ],
  );
}
