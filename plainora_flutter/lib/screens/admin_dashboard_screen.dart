import 'package:flutter/material.dart';
import '../models/models.dart';
import '../services/firestore_service.dart';
import '../services/simplifier_service.dart';
import '../l10n/app_strings.dart';

class AdminDashboardScreen extends StatefulWidget {
  const AdminDashboardScreen({super.key});

  @override
  State<AdminDashboardScreen> createState() => _AdminDashboardScreenState();
}

class _AdminDashboardScreenState extends State<AdminDashboardScreen> {
  final _db = FirestoreService();

  void _showAddNoticeDialog() {
    final titleCtrl = TextEditingController();
    final descCtrl = TextEditingController();
    final urlCtrl = TextEditingController();
    final eligCtrl = TextEditingController();
    final docsCtrl = TextEditingController();
    final stepsCtrl = TextEditingController();
    String category = governmentCategories.first;

    showDialog(
      context: context,
      builder: (ctx) => AlertDialog(
        title: const Text('Add Government Notice'),
        content: SingleChildScrollView(
          child: Column(
            mainAxisSize: MainAxisSize.min,
            children: [
              TextField(
                  controller: titleCtrl,
                  decoration: const InputDecoration(labelText: 'Notice Title')),
              const SizedBox(height: 10),
              DropdownButtonFormField<String>(
                value: category,
                items: governmentCategories
                    .map((c) => DropdownMenuItem(value: c, child: Text(c)))
                    .toList(),
                onChanged: (v) {
                  if (v != null) category = v;
                },
                decoration: const InputDecoration(labelText: 'Category'),
              ),
              const SizedBox(height: 10),
              TextField(
                controller: descCtrl,
                maxLines: 3,
                decoration:
                    const InputDecoration(labelText: 'Original Description'),
              ),
              const SizedBox(height: 10),
              TextField(
                controller: eligCtrl,
                decoration: const InputDecoration(
                    labelText: 'Eligibility (comma-separated)'),
              ),
              const SizedBox(height: 10),
              TextField(
                controller: docsCtrl,
                decoration: const InputDecoration(
                    labelText: 'Documents (comma-separated)'),
              ),
              const SizedBox(height: 10),
              TextField(
                controller: stepsCtrl,
                decoration:
                    const InputDecoration(labelText: 'Steps (comma-separated)'),
              ),
              const SizedBox(height: 10),
              TextField(
                controller: urlCtrl,
                decoration:
                    const InputDecoration(labelText: 'Official Website URL'),
              ),
            ],
          ),
        ),
        actions: [
          TextButton(
              onPressed: () => Navigator.pop(ctx), child: const Text('Cancel')),
          ElevatedButton(
            onPressed: () async {
              if (titleCtrl.text.trim().isEmpty) return;
              final rawDesc = descCtrl.text.trim();
              final notice = NoticeModel(
                id: '',
                title: titleCtrl.text.trim(),
                description: rawDesc,
                simpleSummary: SimplifierService.simplify(rawDesc),
                category: category,
                eligibility: eligCtrl.text
                    .split(',')
                    .map((e) => e.trim())
                    .where((e) => e.isNotEmpty)
                    .toList(),
                requiredDocuments: docsCtrl.text
                    .split(',')
                    .map((e) => e.trim())
                    .where((e) => e.isNotEmpty)
                    .toList(),
                applicationSteps: stepsCtrl.text
                    .split(',')
                    .map((e) => e.trim())
                    .where((e) => e.isNotEmpty)
                    .toList(),
                publishedDate: DateTime.now(),
                lastDate: DateTime.now().add(const Duration(days: 30)),
                officialWebsiteUrl: urlCtrl.text.trim(),
                status: 'Active',
                language: 'en',
              );
              await _db.addNotice(notice);
              if (ctx.mounted) Navigator.pop(ctx);
            },
            child: const Text('Publish'),
          ),
        ],
      ),
    );
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('Admin Dashboard')),
      floatingActionButton: FloatingActionButton.extended(
        onPressed: _showAddNoticeDialog,
        icon: const Icon(Icons.add),
        label: const Text('Add Notice'),
      ),
      body: StreamBuilder<List<NoticeModel>>(
        stream: _db.streamNotices(),
        builder: (context, snap) {
          if (snap.connectionState == ConnectionState.waiting) {
            return const Center(child: CircularProgressIndicator());
          }
          final notices = snap.data ?? [];
          if (notices.isEmpty) {
            return const Center(child: Text('No notices yet. Tap + Add Notice.'));
          }
          return ListView.builder(
            padding: const EdgeInsets.all(16),
            itemCount: notices.length,
            itemBuilder: (_, i) {
              final n = notices[i];
              return Card(
                margin: const EdgeInsets.only(bottom: 10),
                child: ListTile(
                  title: Text(n.title,
                      style: const TextStyle(fontWeight: FontWeight.bold)),
                  subtitle: Text('${n.category} • ${n.status}'),
                  trailing: IconButton(
                    icon: const Icon(Icons.delete_outline, color: Colors.red),
                    onPressed: () => _db.deleteNotice(n.id),
                  ),
                ),
              );
            },
          );
        },
      ),
    );
  }
}
