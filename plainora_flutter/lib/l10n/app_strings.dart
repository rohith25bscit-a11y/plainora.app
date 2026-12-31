import 'package:flutter/foundation.dart';
import 'package:shared_preferences/shared_preferences.dart';

class LanguageProvider extends ChangeNotifier {
  static const _prefKey = 'plainora_lang';
  String _language = 'en';

  String get language => _language;
  bool get isTamil => _language == 'ta';

  LanguageProvider() {
    _loadLanguage();
  }

  Future<void> _loadLanguage() async {
    final prefs = await SharedPreferences.getInstance();
    _language = prefs.getString(_prefKey) ?? 'en';
    notifyListeners();
  }

  Future<void> setLanguage(String lang) async {
    if (_language == lang) return;
    _language = lang;
    final prefs = await SharedPreferences.getInstance();
    await prefs.setString(_prefKey, lang);
    notifyListeners();
  }

  String tr(String en, String ta) => isTamil ? ta : en;
}

const List<String> governmentCategories = [
  'Education',
  'Scholarship',
  'Employment',
  'Health',
  'Agriculture',
  'Schemes',
  'Certificates',
  'Social Welfare',
];
