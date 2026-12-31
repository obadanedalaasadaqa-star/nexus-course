import 'dart:convert';

import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:http/http.dart' as http;
import 'package:http/testing.dart';
import 'package:mini_nexus/api.dart';
import 'package:mini_nexus/home_screen.dart';
import 'package:mini_nexus/session.dart';
import 'package:mini_nexus/sign_in_screen.dart';
import 'package:mini_nexus/spending_card.dart';
import 'package:provider/provider.dart';

// A pretend server: it answers from this function, so no network is used.
ApiClient fakeApi(int status, Map<String, dynamic> body, [void Function(http.Request)? seen]) => ApiClient(
  client: MockClient((request) async {
    seen?.call(request);
    return http.Response(jsonEncode(body), status);
  }),
);

void main() {
  test('fils become dinars', () => expect(jd(5450), '5.45 JD'));

  test('the client sends the token and turns an error into a message', () async {
    http.Request? sent;
    final api = fakeApi(409, {'error': 'Already used.'}, (r) => sent = r)..token = 'abc';
    await expectLater(api.get('/x'), throwsA(isA<ApiException>().having((e) => e.message, 'message', 'Already used.')));
    expect(sent!.headers['authorization'], 'Bearer abc');
  });

  testWidgets('a wrong password shows the message of the server', (tester) async {
    final session = Session(fakeApi(401, {'error': 'Wrong email or password.'}));
    await tester.pumpWidget(ChangeNotifierProvider.value(value: session, child: const MaterialApp(home: SignInScreen())));
    await tester.enterText(find.byType(TextField).first, 'lina@mini.test');
    await tester.enterText(find.byType(TextField).last, 'not this one');
    await tester.tap(find.text('Sign in'));
    await tester.pumpAndSettle();
    expect(find.text('Wrong email or password.'), findsOneWidget);
  });

  testWidgets('the form refuses a receipt with no total', (tester) async {
    await tester.pumpWidget(const MaterialApp(home: Scaffold(body: AddReceiptDialog())));
    await tester.enterText(find.byType(TextField).first, 'Book Cafe');
    await tester.tap(find.text('Save'));
    await tester.pump();
    expect(find.textContaining('Type a store and a total'), findsOneWidget);
  });

  testWidgets('the card shows the total and the budget', (tester) async {
    const month = {
      'totalFils': 14500,
      'categories': [{'category': 'Fuel', 'spent_fils': 10000}, {'category': 'Food', 'spent_fils': 4500}],
      'budgets': [{'category': 'Food', 'limit_fils': 5000}],
    };
    await tester.pumpWidget(MaterialApp(home: Scaffold(body: SpendingCard(month: month, api: ApiClient(), onChanged: () async {}))));
    expect(find.text('This month: 14.50 JD'), findsOneWidget);
    expect(find.text('4.50 JD of 5.00 JD'), findsOneWidget);
    expect(find.byType(LinearProgressIndicator), findsOneWidget);
  });
}
