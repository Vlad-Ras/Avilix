from typing import ClassVar

from django.conf import settings
from django.core.validators import RegexValidator
from django.db import models


class Inquiry(models.Model):
    owner = models.ForeignKey(
        settings.AUTH_USER_MODEL, on_delete=models.SET_NULL, null=True, blank=True
    )
    service = models.CharField('Услуга', max_length=80)
    name = models.CharField('ФИО', max_length=150)
    phone = models.CharField(
        'Телефон',
        max_length=24,
        validators=[
            RegexValidator(
                r'^\+?(?:[ ()-]*[0-9]){7,15}[ ()-]*\Z',
                'Укажите телефон с кодом города или страны, от 7 до 15 цифр.',
            )
        ],
    )
    email = models.EmailField('Почта')
    date = models.DateField('Начало проекта')
    comment = models.TextField('Комментарий', blank=True, max_length=3000)
    created = models.DateTimeField(auto_now_add=True)
    status = models.CharField(
        'Статус',
        max_length=20,
        choices=[('new', 'Новая'), ('active', 'В работе'), ('done', 'Закрыта')],
        default='new',
    )

    class Meta:
        verbose_name = 'заявка'
        verbose_name_plural = 'заявки'
        ordering: ClassVar = ['-created']

    def __str__(self):
        return f'№{self.pk} — {self.service}'
