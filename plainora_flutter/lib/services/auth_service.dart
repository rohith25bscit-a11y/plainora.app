import 'package:cloud_firestore/cloud_firestore.dart';
import 'package:firebase_auth/firebase_auth.dart';
import '../models/models.dart';

class AuthService {
  final FirebaseAuth _auth = FirebaseAuth.instance;
  final FirebaseFirestore _db = FirebaseFirestore.instance;

  Stream<User?> get authStateChanges => _auth.authStateChanges();
  User? get currentUser => _auth.currentUser;

  Future<AppUserModel?> getUserProfile(String uid) async {
    final doc = await _db.collection('users').doc(uid).get();
    if (!doc.exists) return null;
    return AppUserModel.fromFirestore(doc);
  }

  Future<AppUserModel> signIn(String email, String password) async {
    final cred = await _auth.signInWithEmailAndPassword(
      email: email.trim(),
      password: password,
    );
    final profile = await getUserProfile(cred.user!.uid);
    if (profile != null) return profile;

    final fallback = AppUserModel(
      uid: cred.user!.uid,
      name: cred.user!.displayName ?? email.split('@').first,
      email: email.trim(),
    );
    await _db.collection('users').doc(cred.user!.uid).set(fallback.toMap());
    return fallback;
  }

  Future<AppUserModel> signUp(String name, String email, String password) async {
    final cred = await _auth.createUserWithEmailAndPassword(
      email: email.trim(),
      password: password,
    );
    await cred.user!.updateDisplayName(name.trim());
    final profile = AppUserModel(
      uid: cred.user!.uid,
      name: name.trim(),
      email: email.trim(),
      role: 'user', // Never allow client-side admin self-assignment
    );
    await _db.collection('users').doc(cred.user!.uid).set(profile.toMap());
    return profile;
  }

  Future<void> sendPasswordReset(String email) async {
    await _auth.sendPasswordResetEmail(email: email.trim());
  }

  Future<void> signOut() async {
    await _auth.signOut();
  }
}
