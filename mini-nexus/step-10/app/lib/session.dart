import 'package:flutter/foundation.dart';
import 'package:flutter_secure_storage/flutter_secure_storage.dart';

import 'api.dart';

/// Who is signed in. Widgets that watch it are drawn again when it changes.
class Session extends ChangeNotifier {
  Session(this.api, {this.storage = const FlutterSecureStorage()});
  final ApiClient api;
  final FlutterSecureStorage storage;

  Map<String, dynamic>? user;
  bool loading = true;

  /// On start: use the saved token if the server still accepts it.
  Future<void> restore() async {
    api.token = await storage.read(key: 'token');
    if (api.token != null) {
      try {
        user = (await api.get('/api/auth/me'))['user'];
      } on ApiException catch (e) {
        if (e.status == 401) await signOut();
      }
    }
    loading = false;
    notifyListeners();
  }

  Future<void> signIn(String email, String password) => _enter('/api/auth/login', {'email': email, 'password': password});
  Future<void> register(String name, String email, String password) =>
      _enter('/api/auth/register', {'name': name, 'email': email, 'password': password});

  Future<void> _enter(String path, Map<String, dynamic> body) async {
    final data = await api.post(path, body);
    api.token = data['token'];
    await storage.write(key: 'token', value: api.token);
    user = data['user'];
    notifyListeners();
  }

  Future<void> refresh() async {
    user = (await api.get('/api/auth/me'))['user'];
    notifyListeners();
  }

  Future<void> signOut() async {
    api.token = null;
    user = null;
    await storage.delete(key: 'token');
    notifyListeners();
  }
}
