import 'package:flutter/material.dart';

import 'api.dart';
import 'home_screen.dart' show jd;

class SpendingCard extends StatelessWidget {
  const SpendingCard({super.key, required this.month, required this.api, required this.onChanged});
  final Map<String, dynamic> month;
  final ApiClient api;
  final Future<void> Function() onChanged;

  int? limitOf(String category) {
    for (final b in month['budgets']) {
      if (b['category'] == category) return b['limit_fils'];
    }
    return null;
  }

  Future<void> setLimit(BuildContext context, String category) async {
    final field = TextEditingController();
    final dinars = await showDialog<double>(
      context: context,
      builder: (context) => AlertDialog(
        title: Text('$category budget'),
        content: TextField(controller: field, keyboardType: TextInputType.number, decoration: const InputDecoration(labelText: 'JD each month')),
        actions: [FilledButton(onPressed: () => Navigator.pop(context, double.tryParse(field.text)), child: const Text('Save'))],
      ),
    );
    if (dinars == null || !context.mounted) return;
    final messenger = ScaffoldMessenger.of(context);
    try {
      await api.put('/api/spending/budgets', {'category': category, 'limitFils': (dinars * 1000).round()});
      await onChanged();
    } on ApiException catch (e) {
      messenger.showSnackBar(SnackBar(content: Text(e.message)));
    }
  }

  @override
  Widget build(BuildContext context) => Card(
    child: Padding(
      padding: const EdgeInsets.all(16),
      child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
        Text('This month: ${jd(month['totalFils'])}', style: Theme.of(context).textTheme.titleLarge),
        for (final c in month['categories']) ...[
          const SizedBox(height: 12),
          InkWell(
            onTap: () => setLimit(context, c['category']),
            child: Row(mainAxisAlignment: MainAxisAlignment.spaceBetween, children: [
              Text(c['category']),
              Text(limitOf(c['category']) == null ? jd(c['spent_fils']) : '${jd(c['spent_fils'])} of ${jd(limitOf(c['category'])!)}'),
            ]),
          ),
          if (limitOf(c['category']) case final limit?) LinearProgressIndicator(value: (c['spent_fils'] / limit).clamp(0.0, 1.0)),
        ],
        const SizedBox(height: 8),
        const Text('Tap a category to set a budget.'),
      ]),
    ),
  );
}
