from types import SimpleNamespace
from unittest.mock import patch

from django.contrib.auth.models import User
from django.test import TestCase
from django.urls import reverse

from editor.models import EditorItem, NewExam, NewQuestion, Project


class UndoQuestionCopyTests(TestCase):
    def setUp(self):
        self.user = User.objects.create_user(username='exam-editor', password='test-password')
        self.other_user = User.objects.create_user(username='other-editor', password='test-password')
        self.project = Project.objects.create(name='Undo test project', owner=self.user)
        self.client.force_login(self.user)

        def fake_get_parsed_content(item):
            parsed = SimpleNamespace(data={'metadata': {}}, version=1)
            item.parsed_content = parsed
            return parsed

        parser_patch = patch('editor.models.NumbasObject.get_parsed_content', new=fake_get_parsed_content)
        parser_patch.start()
        self.addCleanup(parser_patch.stop)

        self.exam = self.make_exam('Test exam')
        self.original = self.make_question('Original question')
        self.exam.set_question_groups([[self.original.pk]])

    def make_item(self, name, author=None):
        item = EditorItem(
            name=name,
            author=author or self.user,
            project=self.project,
            content='{}',
        )
        item.save()
        return item

    def make_exam(self, name):
        item = self.make_item(name)
        return NewExam.objects.create(editoritem=item)

    def make_question(self, name):
        item = self.make_item(name)
        return NewQuestion.objects.create(editoritem=item)

    def undo(self, original, copied, user=None, exam=None):
        if user is not None:
            self.client.force_login(user)
        exam = exam or self.exam
        return self.client.post(
            reverse('exam_undo_question_copy', args=(exam.pk, exam.editoritem.slug)),
            {
                'original_question_id': original.pk,
                'copy_question_id': copied.pk,
            },
        )

    def test_undo_deletes_an_unreferenced_copy_and_keeps_original(self):
        copied = self.original.copy(author=self.user)

        response = self.undo(self.original, copied)

        self.assertEqual(response.status_code, 200)
        self.assertTrue(response.json()['copyDeleted'])
        self.assertFalse(NewQuestion.objects.filter(pk=copied.pk).exists())
        self.assertEqual(list(self.exam.questions.all()), [self.original])

    def test_undo_restores_original_at_saved_group_and_order_position(self):
        first = self.make_question('First question')
        last = self.make_question('Last question')
        copied = self.original.copy(author=self.user)
        self.exam.set_question_groups([[first.pk, copied.pk, last.pk]])

        response = self.undo(self.original, copied)

        self.assertEqual(response.status_code, 200)
        self.assertTrue(response.json()['copyDeleted'])
        links = list(self.exam.newexamquestion_set.order_by('group', 'qn_order'))
        self.assertEqual(
            [(link.question_id, link.group, link.qn_order) for link in links],
            [(first.pk, 0, 0), (self.original.pk, 0, 1), (last.pk, 0, 2)],
        )
        self.assertFalse(NewQuestion.objects.filter(pk=copied.pk).exists())

    def test_undo_restores_every_occurrence_of_the_copy_in_the_current_exam(self):
        copied = self.original.copy(author=self.user)
        self.exam.set_question_groups([[copied.pk, copied.pk]])

        response = self.undo(self.original, copied)

        self.assertEqual(response.status_code, 200)
        self.assertTrue(response.json()['copyDeleted'])
        self.assertEqual(list(self.exam.questions.all()), [self.original, self.original])
        self.assertFalse(NewQuestion.objects.filter(pk=copied.pk).exists())

    def test_undo_restores_current_exam_without_deleting_a_shared_copy(self):
        other_exam = self.make_exam('Another exam')
        copied = self.original.copy(author=self.user)
        self.exam.set_question_groups([[copied.pk]])
        other_exam.set_question_groups([[copied.pk]])

        response = self.undo(self.original, copied)

        self.assertEqual(response.status_code, 200)
        self.assertFalse(response.json()['copyDeleted'])
        self.assertQuerySetEqual(self.exam.questions.all(), [self.original])
        self.assertEqual(list(other_exam.questions.all()), [copied])
        self.assertTrue(NewQuestion.objects.filter(pk=copied.pk).exists())

    def test_undo_keeps_a_copy_that_has_its_own_descendants(self):
        copied = self.original.copy(author=self.user)
        descendant = copied.copy(author=self.user)

        response = self.undo(self.original, copied)

        self.assertEqual(response.status_code, 200)
        self.assertFalse(response.json()['copyDeleted'])
        self.assertTrue(NewQuestion.objects.filter(pk=copied.pk).exists())
        self.assertTrue(NewQuestion.objects.filter(pk=descendant.pk).exists())

    def test_undo_rejects_a_copy_of_a_different_original(self):
        another_original = self.make_question('Different original')
        copied = self.original.copy(author=self.user)

        response = self.undo(another_original, copied)

        self.assertEqual(response.status_code, 400)
        self.assertTrue(NewQuestion.objects.filter(pk=copied.pk).exists())

    def test_undo_requires_permission_to_edit_the_exam(self):
        copied = self.original.copy(author=self.user)

        response = self.undo(self.original, copied, user=self.other_user)

        self.assertEqual(response.status_code, 403)
        self.assertTrue(NewQuestion.objects.filter(pk=copied.pk).exists())
