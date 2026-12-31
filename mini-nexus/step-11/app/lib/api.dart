import 'dart:convert';

import 'package:http/http.dart' as http;

/// Chrome and the iOS simulator reach your server at localhost.
/// The Android emulator needs --dart-define=API=http://10.0.2.2:3000
const apiUrl = String.fromEnvironment('API', defaultValue: 'http://localhost:3000');

class ApiException implements Exception {
  ApiException(this.message, [this.status = 0]);
  final String message;
  final int status;
  @override
  String toString() => message;
}

/// The only file that talks to the server.
class ApiClient {
  ApiClient({http.Client? client}) : _http = client ?? http.Client();
  final http.Client _http;
  String? token;

  Future<Map<String, dynamic>> get(String path) => _send('GET', path);
  Future<Map<String, dynamic>> post(String path, Map<String, dynamic> body) => _send('POST', path, body);
  Future<Map<String, dynamic>> put(String path, Map<String, dynamic> body) => _send('PUT', path, body);

  Future<Map<String, dynamic>> _send(String method, String path, [Map<String, dynamic>? body]) async {
    final request = http.Request(method, Uri.parse('$apiUrl$path'));
    if (token != null) request.headers['authorization'] = 'Bearer $token';
    if (body != null) {
      request.headers['content-type'] = 'application/json';
      request.body = jsonEncode(body);
    }
    final http.Response response;
    try {
      response = await http.Response.fromStream(await _http.send(request).timeout(const Duration(seconds: 15)));
    } catch (_) {
      throw ApiException('No connection. Is the server running?');
    }
    Map<String, dynamic> data;
    try {
      data = jsonDecode(response.body) as Map<String, dynamic>;
    } catch (_) {
      throw ApiException('The server sent something unexpected.', response.statusCode);
    }
    if (response.statusCode >= 400) throw ApiException(data['error'] as String? ?? 'Something went wrong.', response.statusCode);
    return data;
  }
}
