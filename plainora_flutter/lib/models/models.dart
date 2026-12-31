import 'package:cloud_firestore/cloud_firestore.dart';

class NoticeModel {
  final String id;
  final String title;
  final String description;
  final String simpleSummary;
  final String category;
  final List<String> eligibility;
  final List<String> requiredDocuments;
  final List<String> applicationSteps;
  final DateTime publishedDate;
  final DateTime lastDate;
  final String officialWebsiteUrl;
  final String status; // 'Active' | 'Closing Soon' | 'Closed'
  final String language; // 'en' | 'ta'

  const NoticeModel({
    required this.id,
    required this.title,
    required this.description,
    required this.simpleSummary,
    required this.category,
    required this.eligibility,
    required this.requiredDocuments,
    required this.applicationSteps,
    required this.publishedDate,
    required this.lastDate,
    required this.officialWebsiteUrl,
    required this.status,
    required this.language,
  });

  factory NoticeModel.fromFirestore(DocumentSnapshot<Map<String, dynamic>> doc) {
    final data = doc.data() ?? {};
    return NoticeModel(
      id: doc.id,
      title: data['title'] as String? ?? '',
      description: data['description'] as String? ?? '',
      simpleSummary: data['simpleSummary'] as String? ?? '',
      category: data['category'] as String? ?? 'Schemes',
      eligibility: List<String>.from(data['eligibility'] as List? ?? []),
      requiredDocuments: List<String>.from(data['requiredDocuments'] as List? ?? []),
      applicationSteps: List<String>.from(data['applicationSteps'] as List? ?? []),
      publishedDate: (data['publishedDate'] as Timestamp?)?.toDate() ?? DateTime.now(),
      lastDate: (data['lastDate'] as Timestamp?)?.toDate() ?? DateTime.now(),
      officialWebsiteUrl: data['officialWebsiteUrl'] as String? ?? '',
      status: data['status'] as String? ?? 'Active',
      language: data['language'] as String? ?? 'en',
    );
  }

  Map<String, dynamic> toMap() {
    return {
      'title': title,
      'description': description,
      'simpleSummary': simpleSummary,
      'category': category,
      'eligibility': eligibility,
      'requiredDocuments': requiredDocuments,
      'applicationSteps': applicationSteps,
      'publishedDate': Timestamp.fromDate(publishedDate),
      'lastDate': Timestamp.fromDate(lastDate),
      'officialWebsiteUrl': officialWebsiteUrl,
      'status': status,
      'language': language,
    };
  }
}

class AppUserModel {
  final String uid;
  final String name;
  final String email;
  final String role; // 'user' | 'admin'
  final String preferredLanguage; // 'en' | 'ta'

  const AppUserModel({
    required this.uid,
    required this.name,
    required this.email,
    this.role = 'user',
    this.preferredLanguage = 'en',
  });

  bool get isAdmin => role == 'admin';

  factory AppUserModel.fromFirestore(DocumentSnapshot<Map<String, dynamic>> doc) {
    final data = doc.data() ?? {};
    return AppUserModel(
      uid: doc.id,
      name: data['name'] as String? ?? '',
      email: data['email'] as String? ?? '',
      role: data['role'] as String? ?? 'user',
      preferredLanguage: data['preferredLanguage'] as String? ?? 'en',
    );
  }

  Map<String, dynamic> toMap() {
    return {
      'name': name,
      'email': email,
      'role': role,
      'preferredLanguage': preferredLanguage,
    };
  }
}

class ChecklistItemModel {
  final String id;
  final String userId;
  final String noticeId;
  final String noticeTitle;
  final String label;
  final bool completed;

  const ChecklistItemModel({
    required this.id,
    required this.userId,
    required this.noticeId,
    required this.noticeTitle,
    required this.label,
    required this.completed,
  });

  factory ChecklistItemModel.fromFirestore(DocumentSnapshot<Map<String, dynamic>> doc) {
    final data = doc.data() ?? {};
    return ChecklistItemModel(
      id: doc.id,
      userId: data['userId'] as String? ?? '',
      noticeId: data['noticeId'] as String? ?? '',
      noticeTitle: data['noticeTitle'] as String? ?? '',
      label: data['label'] as String? ?? '',
      completed: data['completed'] as bool? ?? false,
    );
  }

  Map<String, dynamic> toMap() {
    return {
      'userId': userId,
      'noticeId': noticeId,
      'noticeTitle': noticeTitle,
      'label': label,
      'completed': completed,
    };
  }
}

class FaqModel {
  final String id;
  final String question;
  final String answer;

  const FaqModel({required this.id, required this.question, required this.answer});

  factory FaqModel.fromFirestore(DocumentSnapshot<Map<String, dynamic>> doc) {
    final data = doc.data() ?? {};
    return FaqModel(
      id: doc.id,
      question: data['question'] as String? ?? '',
      answer: data['answer'] as String? ?? '',
    );
  }
}
