import 'package:flutter/material.dart';
import 'package:provider/provider.dart';

import 'api.dart';
import 'session.dart';

String jd(int fils) => '${(fils / 1000).toStringAsFixed(2)} JD';

class HomeScreen extends StatefulWidget {
  const HomeScreen({super.key});
  @override
  State<HomeScreen> createState() => _HomeScreenState();
}

class _HomeScreenState extends State<HomeScreen> {
  late final Session session = context.read<Session>();
  List<dynamic> receipts = [];
  bool loading = true;
  String? error;

  @override
  void initState() {
    super.initState();
    load();
  }

  Future<void> load() async {
    try {
      final data = await session.api.get('/api/receipts');
      if (!mounted) return;
      setState(() { receipts = data['receipts']; error = null; });
    } on ApiException catch (e) {
      if (e.status == 401) return session.signOut();
      if (mounted) setState(() => error = e.message);
    } finally {
      if (mounted) setState(() => loading = false);
    }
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

  @override
  Widget build(BuildContext context) {
    final user = session.user!;
    return Scaffold(
      appBar: AppBar(
        title: Text('Hello, ${user['name']}'),
        actions: [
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
                  if (receipts.isEmpty) const Padding(padding: EdgeInsets.all(32), child: Text('No receipts yet.', textAlign: TextAlign.center)),
                  for (final r in receipts)
                    ListTile(
                      title: Text(r['store_name']),
                      subtitle: Text(r['category']),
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
