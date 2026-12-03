from django.conf import settings
from django.contrib.auth.models import User
from django.test import TestCase
from django.urls import reverse

from editor.models import EditorItem, NewExam, Project, Theme


class ThemeDeleteReplacementTests(TestCase):
    def setUp(self):
        self.user = User.objects.create_user(username='theme-author', password='test-password')
        self.client.force_login(self.user)
        self.project = Project.objects.create(name='Theme test project', owner=self.user)
        self.theme = Theme.objects.create(name='Old theme', author=self.user)
        self.replacement = Theme.objects.create(name='Replacement theme', author=self.user)

    def make_exam_using_theme(self):
        item = EditorItem.objects.create(
            name='Exam using old theme',
            slug='exam-using-old-theme',
            author=self.user,
            project=self.project,
        )
        return NewExam.objects.create(editoritem=item, custom_theme=self.theme, theme='')

    def test_delete_applies_selected_replacement_to_every_exam(self):
        first_exam = self.make_exam_using_theme()
        second_exam = self.make_exam_using_theme()

        response = self.client.post(
            reverse('theme_delete', args=(self.theme.pk,)),
            {'replacement_theme': self.replacement.pk},
        )

        self.assertEqual(response.status_code, 302)
        self.assertFalse(Theme.objects.filter(pk=self.theme.pk).exists())

        first_exam.refresh_from_db()
        second_exam.refresh_from_db()
        self.assertEqual(first_exam.custom_theme, self.replacement)
        self.assertEqual(second_exam.custom_theme, self.replacement)
        self.assertEqual(first_exam.theme, '')
        self.assertEqual(second_exam.theme, '')

    def test_delete_without_replacement_keeps_default_theme_fallback(self):
        exam = self.make_exam_using_theme()
        default_theme = settings.GLOBAL_SETTINGS['NUMBAS_THEMES'][0][1]

        response = self.client.post(
            reverse('theme_delete', args=(self.theme.pk,)),
            {'replacement_theme': ''},
        )

        self.assertEqual(response.status_code, 302)
        exam.refresh_from_db()
        self.assertIsNone(exam.custom_theme)
        self.assertEqual(exam.theme, default_theme)

    def test_private_unavailable_theme_cannot_be_selected_as_replacement(self):
        another_user = User.objects.create_user(username='other-theme-author', password='test-password')
        private_theme = Theme.objects.create(name='Private theme', author=another_user, public=False)
        exam = self.make_exam_using_theme()

        response = self.client.post(
            reverse('theme_delete', args=(self.theme.pk,)),
            {'replacement_theme': private_theme.pk},
        )

        self.assertEqual(response.status_code, 200)
        self.assertTrue(Theme.objects.filter(pk=self.theme.pk).exists())
        exam.refresh_from_db()
        self.assertEqual(exam.custom_theme, self.theme)
