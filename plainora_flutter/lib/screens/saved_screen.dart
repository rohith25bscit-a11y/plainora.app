import 'package:flutter/material.dart';
import '../models/models.dart';
import '../services/firestore_service.dart';
import 'notice_detail_screen.dart';

class SavedScreen extends StatelessWidget {
  final AppUserModel user;
  const SavedScreen({super.key, required this.user});

  @override
  Widget build(BuildContext context) {
    final db = FirestoreService();
    return Scaffold(
      appBar: AppBar(title: const Text('Saved Notices')),
      body: StreamBuilder<Set<String>>(
        stream: db.streamBookmarkedIds(user.uid),
        builder: (context, bookSnap) {
          final savedIds = bookSnap.data ?? {};
          if (savedIds.isEmpty) {
            return const Center(child: Text('You have not bookmarked any notices yet.'));
          }
          return StreamBuilder<List<NoticeModel>>(
            stream: db.streamNotices(),
            builder: (context, noticeSnap) {
              final saved = (noticeSnap.data ?? [])
                  .where((n) => savedIds.contains(n.id))
                  .toList();
              return ListView.builder(
                padding: const EdgeInsets.all(16),
                itemCount: saved.length,
                itemBuilder: (_, i) {
                  final n = saved[i];
                  return Card(
                    margin: const EdgeInsets.only(bottom: 12),
                    child: ListTile(
                      title: Text(n.title,
                          style: const TextStyle(fontWeight: FontWeight.bold)),
                      subtitle: Text(n.category),
                      trailing: IconButton(
                        icon: const Icon(Icons.bookmark_remove, color: Colors.red),
                        onPressed: () => db.toggleBookmark(user.uid, n.id, true),
                      ),
                      onTap: () => Navigator.push(
                        context,
                        MaterialPageRoute(
                          builder: (_) =>
                              NoticeDetailScreen(notice: n, user: user),
                        ),
                      ),
                    ),
                  );
                },
              );
            },
          );
        },
      ),
    );
  }
}
