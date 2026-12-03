from django.contrib.auth.models import User
from django.test import TestCase

from editor.models import Folder, Project
from editor.views.exam import UploadView


class ExamUploadFolderTests(TestCase):
    def setUp(self):
        self.user = User.objects.create_user(username='exam-uploader', password='test-password')
        self.project = Project.objects.create(name='Import project', owner=self.user)

    def create_import_folder(self, exam_name):
        view = UploadView()
        view.project = self.project
        return view.create_import_folder(exam_name)

    def test_creates_a_root_folder_named_after_the_exam(self):
        folder = self.create_import_folder('Algebra revision')

        self.assertEqual(folder.name, 'Algebra revision')
        self.assertEqual(folder.project, self.project)
        self.assertIsNone(folder.parent)

    def test_duplicate_exam_names_get_a_numbered_folder_without_reusing_content(self):
        existing = Folder.objects.create(name='Algebra revision', project=self.project)

        second = self.create_import_folder('Algebra revision')

        self.assertEqual(existing.name, 'Algebra revision')
        self.assertEqual(second.name, 'Algebra revision (2)')
        self.assertNotEqual(second.pk, existing.pk)
        self.assertIsNone(second.parent)

    def test_folder_name_conflicts_are_checked_case_insensitively(self):
        Folder.objects.create(name='algebra revision', project=self.project)

        folder = self.create_import_folder('Algebra Revision')

        self.assertEqual(folder.name, 'Algebra Revision (2)')

    def test_empty_exam_name_uses_a_safe_fallback(self):
        folder = self.create_import_folder('   ')

        self.assertEqual(folder.name, 'Imported exam')

    def test_long_exam_names_leave_room_for_duplicate_suffix(self):
        base_name = 'A' * 200
        Folder.objects.create(name=base_name, project=self.project)

        folder = self.create_import_folder(base_name)

        self.assertEqual(len(folder.name), 200)
        self.assertTrue(folder.name.endswith(' (2)'))
