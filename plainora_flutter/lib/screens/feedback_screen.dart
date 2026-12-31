import 'package:flutter/material.dart';
import '../models/models.dart';
import '../services/firestore_service.dart';

class FeedbackScreen extends StatefulWidget {
  final AppUserModel user;
  const FeedbackScreen({super.key, required this.user});

  @override
  State<FeedbackScreen> createState() => _FeedbackScreenState();
}

class _FeedbackScreenState extends State<FeedbackScreen> {
  final _db = FirestoreService();
  final _msgCtrl = TextEditingController();
  String _category = 'General Feedback';
  int _rating = 5;
  bool _submitting = false;

  @override
  void dispose() {
    _msgCtrl.dispose();
    super.dispose();
  }

  Future<void> _submit() async {
    if (_msgCtrl.text.trim().length < 10) {
      ScaffoldMessenger.of(context).showSnackBar(
        const SnackBar(content: Text('Please enter at least 10 characters.')),
      );
      return;
    }
    setState(() => _submitting = true);
    try {
      await _db.submitFeedback(
        userId: widget.user.uid,
        category: _category,
        rating: _rating,
        message: _msgCtrl.text.trim(),
      );
      if (mounted) {
        ScaffoldMessenger.of(context).showSnackBar(
          const SnackBar(content: Text('Feedback submitted. Thank you!')),
        );
        Navigator.pop(context);
      }
    } finally {
      if (mounted) setState(() => _submitting = false);
    }
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('Feedback & Report Issue')),
      body: ListView(
        padding: const EdgeInsets.all(16),
        children: [
          DropdownButtonFormField<String>(
            value: _category,
            items: const [
              DropdownMenuItem(
                  value: 'General Feedback', child: Text('General Feedback')),
              DropdownMenuItem(
                  value: 'Incorrect Information',
                  child: Text('Report Incorrect Information')),
              DropdownMenuItem(
                  value: 'Feature Request', child: Text('Feature Request')),
            ],
            onChanged: (v) {
              if (v != null) setState(() => _category = v);
            },
            decoration: const InputDecoration(labelText: 'Category'),
          ),
          const SizedBox(height: 16),
          const Text('Rating', style: TextStyle(fontWeight: FontWeight.w600)),
          Row(
            children: List.generate(
              5,
              (i) => IconButton(
                icon: Icon(
                  i < _rating ? Icons.star : Icons.star_border,
                  color: Colors.amber,
                ),
                onPressed: () => setState(() => _rating = i + 1),
              ),
            ),
          ),
          const SizedBox(height: 12),
          TextField(
            controller: _msgCtrl,
            maxLines: 5,
            decoration: const InputDecoration(
              labelText: 'Message',
              hintText: 'Describe your feedback or report an incorrect detail...',
            ),
          ),
          const SizedBox(height: 20),
          ElevatedButton(
            onPressed: _submitting ? null : _submit,
            child: _submitting
                ? const CircularProgressIndicator(color: Colors.white)
                : const Text('Submit Feedback'),
          ),
        ],
      ),
    );
  }
}
