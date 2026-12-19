from django.contrib.auth.models import User
from django.test import Client, TestCase
from django.utils.timezone import localdate

from .models import Inquiry


class InquiryTests(TestCase):
    def setUp(self):
        self.data = {
            'service': 'Разработка ПО',
            'name': 'Антон',
            'email': 'client@example.org',
            'phone': '+7 900 000 00 00',
            'date': localdate().isoformat(),
        }

    def test_guest(self):
        self.assertEqual(self.client.post('/api/requests/', self.data).status_code, 201)
        self.assertIsNone(Inquiry.objects.get().owner)
        self.assertNotIn('requests', self.client.get('/api/session/').json())

    def test_invalid(self):
        for field, value in [
            ('phone', '0'),
            ('phone', '123+456789'),
            ('phone', '1234567890123456'),
            ('service', 'abc'),
            ('name', ' '),
            ('email', 'abc'),
            ('date', '2000-01-01'),
        ]:
            response = self.client.post('/api/requests/', {**self.data, field: value})
            self.assertIn(field, response.json()['errors'])
        self.assertFalse(Inquiry.objects.exists())

    def test_csrf(self):
        self.assertEqual(
            Client(enforce_csrf_checks=True).post('/api/requests/', self.data).status_code, 403
        )

    def test_history(self):
        self.client.force_login(User.objects.create_user('one'))
        self.client.post('/api/requests/', self.data)
        self.assertEqual(len(self.client.get('/api/session/').json()['requests']), 1)
        self.assertNotIn('requests', self.client.get('/api/session/?history=0').json())
        self.client.force_login(User.objects.create_user('two'))
        self.assertEqual(self.client.get('/api/session/').json()['requests'], [])

    def test_public_pages(self):
        from django.urls import resolve

        from .views import index

        for path in ('/', '/about', '/projects', '/request', '/services', '/packages', '/contacts'):
            with self.subTest(path=path):
                self.assertIs(resolve(path).func, index)

    def test_contact_name(self):
        for name in ('12345', '---', 'Иван\nПетров'):
            with self.subTest(name=name):
                response = self.client.post('/api/requests/', {**self.data, 'name': name})
                self.assertEqual(response.status_code, 400)
                self.assertIn('name', response.json()['errors'])
        self.assertFalse(Inquiry.objects.exists())
        self.data['name'] = 'Анна-Мария О’Нил'
        self.assertEqual(self.client.post('/api/requests/', self.data).status_code, 201)

    def test_submit_with_session_token(self):
        client = Client(enforce_csrf_checks=True)
        session = client.get('/api/session/?history=0')
        self.assertIn('no-store', session['Cache-Control'])
        response = client.post(
            '/api/requests/', self.data, HTTP_X_CSRFTOKEN=session.json()['csrf']
        )
        self.assertEqual(response.status_code, 201)
        self.assertEqual(response.json()['id'], Inquiry.objects.get().pk)
