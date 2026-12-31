import 'package:cloud_firestore/cloud_firestore.dart';
import '../models/models.dart';

class FirestoreService {
  final FirebaseFirestore _db = FirebaseFirestore.instance;

  // Notices
  Stream<List<NoticeModel>> streamNotices({String? category}) {
    Query<Map<String, dynamic>> query = _db
        .collection('notices')
        .orderBy('publishedDate', descending: true);
    if (category != null && category.isNotEmpty && category != 'All') {
      query = query.where('category', isEqualTo: category);
    }
    return query.snapshots().map(
          (snap) => snap.docs.map((d) => NoticeModel.fromFirestore(d)).toList(),
        );
  }

  Future<void> addNotice(NoticeModel notice) async {
    await _db.collection('notices').add(notice.toMap());
  }

  Future<void> updateNotice(String id, Map<String, dynamic> data) async {
    await _db.collection('notices').doc(id).update(data);
  }

  Future<void> deleteNotice(String id) async {
    await _db.collection('notices').doc(id).delete();
  }

  // Bookmarks
  Stream<Set<String>> streamBookmarkedIds(String userId) {
    return _db
        .collection('bookmarks')
        .where('userId', isEqualTo: userId)
        .snapshots()
        .map(
          (snap) => snap.docs
              .map((d) => d.data()['noticeId'] as String? ?? '')
              .where((id) => id.isNotEmpty)
              .toSet(),
        );
  }

  Future<void> toggleBookmark(String userId, String noticeId, bool currentlySaved) async {
    final docId = '${userId}_$noticeId';
    final ref = _db.collection('bookmarks').doc(docId);
    if (currentlySaved) {
      await ref.delete();
    } else {
      await ref.set({
        'userId': userId,
        'noticeId': noticeId,
        'createdAt': FieldValue.serverTimestamp(),
      });
    }
  }

  // Checklists
  Stream<List<ChecklistItemModel>> streamChecklists(String userId) {
    return _db
        .collection('checklists')
        .where('userId', isEqualTo: userId)
        .snapshots()
        .map(
          (snap) => snap.docs.map((d) => ChecklistItemModel.fromFirestore(d)).toList(),
        );
  }

  Future<void> addChecklistItem(ChecklistItemModel item) async {
    await _db.collection('checklists').add(item.toMap());
  }

  Future<void> toggleChecklistItem(String id, bool completed) async {
    await _db.collection('checklists').doc(id).update({'completed': completed});
  }

  Future<void> deleteChecklistItem(String id) async {
    await _db.collection('checklists').doc(id).delete();
  }

  // FAQs
  Stream<List<FaqModel>> streamFaqs() {
    return _db.collection('faqs').snapshots().map(
          (snap) => snap.docs.map((d) => FaqModel.fromFirestore(d)).toList(),
        );
  }

  Future<void> addFaq(String question, String answer) async {
    await _db.collection('faqs').add({'question': question, 'answer': answer});
  }

  Future<void> deleteFaq(String id) async {
    await _db.collection('faqs').doc(id).delete();
  }

  // Feedback
  Future<void> submitFeedback({
    required String userId,
    required String category,
    required int rating,
    required String message,
    String? noticeId,
  }) async {
    await _db.collection('feedback').add({
      'userId': userId,
      'category': category,
      'rating': rating,
      'message': message,
      'noticeId': noticeId,
      'createdAt': FieldValue.serverTimestamp(),
    });
  }
}
