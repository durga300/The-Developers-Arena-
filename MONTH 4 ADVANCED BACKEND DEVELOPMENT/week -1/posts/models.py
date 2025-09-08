from django.db import models


class Post(models.Model):
	TITLE_MAX_LENGTH = 200

	title = models.CharField(max_length=TITLE_MAX_LENGTH)
	slug = models.SlugField(unique=True)
	content = models.TextField()
	created_at = models.DateTimeField(auto_now_add=True)
	updated_at = models.DateTimeField(auto_now=True)

	def __str__(self) -> str:
		return self.title

