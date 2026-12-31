import 'package:flutter/material.dart';
import '../models/models.dart';
import '../services/firestore_service.dart';

class FaqScreen extends StatelessWidget {
  const FaqScreen({super.key});

  @override
  Widget build(BuildContext context) {
    final db = FirestoreService();
    return Scaffold(
      appBar: AppBar(title: const Text('Frequently Asked Questions')),
      body: StreamBuilder<List<FaqModel>>(
        stream: db.streamFaqs(),
        builder: (context, snap) {
          if (snap.connectionState == ConnectionState.waiting) {
            return const Center(child: CircularProgressIndicator());
          }
          final faqs = snap.data ?? [];
          if (faqs.isEmpty) {
            return const Center(child: Text('No FAQs added yet.'));
          }
          return ListView.builder(
            padding: const EdgeInsets.all(16),
            itemCount: faqs.length,
            itemBuilder: (_, i) {
              final faq = faqs[i];
              return Card(
                margin: const EdgeInsets.only(bottom: 10),
                child: ExpansionTile(
                  title: Text(faq.question,
                      style: const TextStyle(fontWeight: FontWeight.w600)),
                  children: [
                    Padding(
                      padding: const EdgeInsets.fromLTRB(16, 0, 16, 16),
                      child: Text(faq.answer),
                    ),
                  ],
                ),
              );
            },
          );
        },
      ),
    );
  }
}
