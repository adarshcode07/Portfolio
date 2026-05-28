from django.db import models
from django.conf import settings


class Project(models.Model):
    """A portfolio project."""

    CATEGORY_CHOICES = [
        ('web',     'Web Development'),
        ('mobile',  'Mobile App'),
        ('design',  'UI/UX Design'),
        ('backend', 'Backend / API'),
        ('ml',      'Machine Learning'),
        ('other',   'Other'),
    ]

    owner        = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name='projects',
    )
    title        = models.CharField(max_length=200)
    slug         = models.SlugField(max_length=220, unique=True, blank=True)
    description  = models.TextField()
    category     = models.CharField(max_length=20, choices=CATEGORY_CHOICES, default='web')
    tech_stack   = models.JSONField(default=list, blank=True)   # ["React", "Django", ...]
    image        = models.ImageField(upload_to='projects/', blank=True, null=True)
    live_url     = models.URLField(blank=True)
    github_url   = models.URLField(blank=True)
    is_featured  = models.BooleanField(default=False)
    order        = models.PositiveIntegerField(default=0)

    created_at   = models.DateTimeField(auto_now_add=True)
    updated_at   = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ['order', '-created_at']

    def __str__(self):
        return self.title

    def save(self, *args, **kwargs):
        if not self.slug:
            from django.utils.text import slugify
            base_slug = slugify(self.title)
            slug = base_slug
            n = 1
            while Project.objects.filter(slug=slug).exists():
                slug = f'{base_slug}-{n}'
                n += 1
            self.slug = slug
        super().save(*args, **kwargs)
