import json

from django import forms
from django.conf import settings
from django.http import FileResponse, JsonResponse
from django.middleware.csrf import get_token
from django.utils.timezone import localdate
from django.views.decorators.http import require_POST, require_safe

from .models import Inquiry

FRONTEND = settings.BASE_DIR.parent / 'frontend'
DIST = FRONTEND / 'dist'
catalog = json.loads((FRONTEND / 'src/catalog.json').read_text(encoding='utf8'))
SERVICES = {item['name'] for item in catalog['services'] + catalog['packs']}
SERVICES.add(catalog['consultation'])


class InquiryForm(forms.ModelForm):
    class Meta:
        model = Inquiry
        fields = ('service', 'name', 'phone', 'email', 'date', 'comment')

    def clean_service(self):
        value = self.cleaned_data['service']
        if value not in SERVICES:
            raise forms.ValidationError('Выберите услугу из списка.')
        return value

    def clean_name(self):
        name = self.cleaned_data['name']
        if not any(char.isalpha() for char in name):
            raise forms.ValidationError('Укажите имя буквами.')
        if len(name.splitlines()) > 1:
            raise forms.ValidationError('Введите имя в одну строку.')
        return name

    def clean_date(self):
        value = self.cleaned_data['date']
        if value < localdate():
            raise forms.ValidationError('Укажите сегодняшнюю или будущую дату.')
        return value


@require_safe
def index(request):
    return FileResponse((DIST / 'index.html').open('rb'), content_type='text/html')


@require_safe
def session(request):
    data = {'csrf': get_token(request), 'user': request.user.get_username()}
    if request.user.is_authenticated and request.GET.get('history') != '0':
        data['requests'] = [
            {'id': row.pk, 'service': row.service, 'status': row.get_status_display()}
            for row in Inquiry.objects.filter(owner=request.user).only('id', 'service', 'status')
        ]
    response = JsonResponse(data)
    response['Cache-Control'] = 'no-store'
    return response


@require_POST
def submit(request):
    form = InquiryForm(request.POST)
    if not form.is_valid():
        return JsonResponse({'errors': form.errors}, status=400)
    row = form.save(commit=False)
    if request.user.is_authenticated:
        row.owner = request.user
    row.save()
    return JsonResponse({'id': row.pk}, status=201)
