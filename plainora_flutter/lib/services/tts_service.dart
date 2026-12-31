import 'package:flutter_tts/flutter_tts.dart';

class TtsService {
  final FlutterTts _tts = FlutterTts();

  Future<void> speak(String text, {String languageCode = 'en-US'}) async {
    await _tts.stop();
    await _tts.setLanguage(languageCode);
    await _tts.setSpeechRate(0.48);
    await _tts.speak(text);
  }

  Future<void> stop() async {
    await _tts.stop();
  }
}
