from django.shortcuts import render, redirect, get_object_or_404
from django.urls import reverse
from django.http import JsonResponse, HttpResponseBadRequest, HttpResponseNotAllowed, HttpResponse
from django.views.decorators.http import require_http_methods
from django.forms.models import model_to_dict
import json
from .models import Post
from .forms import PostForm


def post_list(request):
	posts = Post.objects.order_by('-created_at')
	return render(request, 'posts/post_list.html', {'posts': posts})


def post_detail(request, pk: int):
	post = get_object_or_404(Post, pk=pk)
	return render(request, 'posts/post_detail.html', {'post': post})


def post_create(request):
	if request.method == 'POST':
		form = PostForm(request.POST)
		if form.is_valid():
			post = form.save()
			return redirect(reverse('post_detail', args=[post.pk]))
	else:
		form = PostForm()
	return render(request, 'posts/post_form.html', {'form': form, 'action': 'Create'})


def post_update(request, pk: int):
	post = get_object_or_404(Post, pk=pk)
	if request.method == 'POST':
		form = PostForm(request.POST, instance=post)
		if form.is_valid():
			post = form.save()
			return redirect(reverse('post_detail', args=[post.pk]))
	else:
		form = PostForm(instance=post)
	return render(request, 'posts/post_form.html', {'form': form, 'action': 'Update', 'post': post})


def post_delete(request, pk: int):
	post = get_object_or_404(Post, pk=pk)
	if request.method == 'POST':
		post.delete()
		return redirect(reverse('post_list'))
	return render(request, 'posts/post_confirm_delete.html', {'post': post})


# ---------------------
# JSON API (client-side CRUD)
# ---------------------

def _post_to_dict(post: Post) -> dict:
	data = model_to_dict(post, fields=['id', 'title', 'slug', 'content'])
	data['created_at'] = post.created_at.isoformat()
	data['updated_at'] = post.updated_at.isoformat()
	return data


@require_http_methods(["GET", "POST"])
def api_post_list(request):
	if request.method == 'GET':
		posts = Post.objects.order_by('-created_at')
		return JsonResponse({'results': [_post_to_dict(p) for p in posts]})
	# POST (create)
	try:
		payload = json.loads(request.body or '{}')
	except json.JSONDecodeError:
		return HttpResponseBadRequest('Invalid JSON')
	form = PostForm(payload)
	if form.is_valid():
		post = form.save()
		return JsonResponse(_post_to_dict(post), status=201)
	return JsonResponse({'errors': form.errors}, status=400)


@require_http_methods(["GET", "PUT", "PATCH", "DELETE"])
def api_post_detail(request, pk: int):
	post = get_object_or_404(Post, pk=pk)
	if request.method == 'GET':
		return JsonResponse(_post_to_dict(post))
	if request.method in ("PUT", "PATCH"):
		try:
			payload = json.loads(request.body or '{}')
		except json.JSONDecodeError:
			return HttpResponseBadRequest('Invalid JSON')
		form = PostForm(payload, instance=post)
		if form.is_valid():
			post = form.save()
			return JsonResponse(_post_to_dict(post))
		return JsonResponse({'errors': form.errors}, status=400)
	# DELETE
	post.delete()
	return HttpResponse(status=204)
