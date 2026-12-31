import 'package:flutter/material.dart';
import 'package:intl/intl.dart';
import 'package:url_launcher/url_launcher.dart';
import '../models/models.dart';
import '../services/firestore_service.dart';
import '../services/tts_service.dart';
import '../theme/app_theme.dart';

class NoticeDetailScreen extends StatelessWidget {
  final NoticeModel notice;
  final AppUserModel user;

  const NoticeDetailScreen({
    super.key,
    required this.notice,
    required this.user,
  });

  @override
  Widget build(BuildContext context) {
    final db = FirestoreService();
    final tts = TtsService();

    return Scaffold(
      appBar: AppBar(
        title: const Text('Notice Details'),
        actions: [
          StreamBuilder<Set<String>>(
            stream: db.streamBookmarkedIds(user.uid),
            builder: (context, snap) {
              final isSaved = snap.data?.contains(notice.id) ?? false;
              return IconButton(
                icon: Icon(isSaved ? Icons.bookmark : Icons.bookmark_border),
                tooltip: isSaved ? 'Remove Bookmark' : 'Save Notice',
                onPressed: () => db.toggleBookmark(user.uid, notice.id, isSaved),
              );
            },
          ),
          IconButton(
            icon: const Icon(Icons.volume_up_outlined),
            tooltip: 'Read Summary Aloud',
            onPressed: () => tts.speak(
              notice.simpleSummary,
              languageCode: notice.language == 'ta' ? 'ta-IN' : 'en-US',
            ),
          ),
        ],
      ),
      body: ListView(
        padding: const EdgeInsets.all(16),
        children: [
          Text(notice.title,
              style: const TextStyle(fontSize: 22, fontWeight: FontWeight.bold)),
          const SizedBox(height: 8),
          Wrap(
            spacing: 8,
            children: [
              Chip(label: Text(notice.category)),
              Chip(label: Text('Status: ${notice.status}')),
              Chip(label: Text('Due: ${DateFormat.yMMMd().format(notice.lastDate)}')),
            ],
          ),
          const SizedBox(height: 16),
          Card(
            color: AppTheme.lightBlue,
            child: Padding(
              padding: const EdgeInsets.all(16),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  const Text('Simple Summary',
                      style: TextStyle(
                          fontWeight: FontWeight.bold, color: AppTheme.primaryBlue)),
                  const SizedBox(height: 6),
                  Text(notice.simpleSummary),
                ],
              ),
            ),
          ),
          const SizedBox(height: 16),
          _section('Eligibility', notice.eligibility),
          _section('Required Documents', notice.requiredDocuments),
          _section('Application Steps', notice.applicationSteps),
          const SizedBox(height: 16),
          if (notice.officialWebsiteUrl.isNotEmpty)
            ElevatedButton.icon(
              icon: const Icon(Icons.open_in_new),
              label: const Text('Open Official Website'),
              onPressed: () => launchUrl(
                Uri.parse(notice.officialWebsiteUrl),
                mode: LaunchMode.externalApplication,
              ),
            ),
          const SizedBox(height: 10),
          OutlinedButton.icon(
            icon: const Icon(Icons.add_task),
            label: const Text('Add Steps to My Checklist'),
            onPressed: () async {
              for (final step in notice.applicationSteps) {
                await db.addChecklistItem(
                  ChecklistItemModel(
                    id: '',
                    userId: user.uid,
                    noticeId: notice.id,
                    noticeTitle: notice.title,
                    label: step,
                    completed: false,
                  ),
                );
              }
              if (context.mounted) {
                ScaffoldMessenger.of(context).showSnackBar(
                  const SnackBar(content: Text('Steps added to your checklist!')),
                );
              }
            },
          ),
        ],
      ),
    );
  }

  Widget _section(String title, List<String> items) {
    if (items.isEmpty) return const SizedBox.shrink();
    return Padding(
      padding: const EdgeInsets.only(bottom: 14),
      child: Card(
        child: Padding(
          padding: const EdgeInsets.all(16),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Text(title,
                  style: const TextStyle(fontSize: 16, fontWeight: FontWeight.bold)),
              const SizedBox(height: 8),
              ...items.map((item) => Padding(
                    padding: const EdgeInsets.only(bottom: 4),
                    child: Text('• $item'),
                  )),
            ],
          ),
        ),
      ),
    );
  }
}
