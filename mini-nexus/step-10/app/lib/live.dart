import 'package:socket_io_client/socket_io_client.dart' as io;

import 'api.dart';

/// The open line to the server. It connects again by itself after a lost connection.
class LiveReceipts {
  LiveReceipts(String token, {required void Function() onConnect, required void Function(String event, dynamic data) onEvent}) {
    _socket = io.io(apiUrl, io.OptionBuilder().setTransports(['websocket']).setAuth({'token': token}).enableForceNew().build());
    _socket.onConnect((_) => onConnect());
    for (final event in ['receipt:new', 'budget:alert']) {
      _socket.on(event, (data) => onEvent(event, data));
    }
  }
  late final io.Socket _socket;

  void close() => _socket.dispose();
}
