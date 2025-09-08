(function(){
	function getCookie(name){
		const value = `; ${document.cookie}`;
		const parts = value.split(`; ${name}=`);
		if(parts.length === 2) return parts.pop().split(';').shift();
	}
	async function csrfFetch(url, options){
		options = options || {};
		options.headers = options.headers || {};
		const method = (options.method || 'GET').toUpperCase();
		if(method !== 'GET' && method !== 'HEAD'){
			options.headers['X-CSRFToken'] = getCookie('csrftoken');
			if(!(options.body instanceof FormData)){
				options.headers['Content-Type'] = 'application/json';
			}
		}
		const resp = await fetch(url, options);
		return resp;
	}

	// Enhance post list (optional refresh from API)
	const listEl = document.getElementById('post-list');
	if(listEl){
		const listUrl = listEl.getAttribute('data-api-list-url');
		csrfFetch(listUrl).then(r => r.json()).then(data => {
			if(!data || !Array.isArray(data.results)) return;
			listEl.innerHTML = '';
			for(const p of data.results){
				const a = document.createElement('a');
				a.className = 'card';
				a.href = `/posts/${p.id}/`;
				a.innerHTML = `<h3>${escapeHtml(p.title)}</h3><p class="muted">${new Date(p.created_at).toLocaleString()}</p>`;
				listEl.appendChild(a);
			}
		}).catch(()=>{});
	}

	// Enhance post form (create/update via AJAX)
	const form = document.getElementById('post-form');
	if(form){
		form.addEventListener('submit', async function(ev){
			ev.preventDefault();
			const title = document.getElementById('id_title').value;
			const slug = document.getElementById('id_slug').value;
			const content = document.getElementById('id_content').value;
			const detailUrl = form.getAttribute('data-api-detail-url');
			const createUrl = form.getAttribute('data-api-create-url');
			const isUpdate = !!detailUrl;
			const resp = await csrfFetch(isUpdate ? detailUrl : createUrl, {
				method: isUpdate ? 'PUT' : 'POST',
				body: JSON.stringify({ title, slug, content })
			});
			if(resp.ok){
				const data = await resp.json();
				window.location.assign(`/posts/${data.id}/`);
			}else if(resp.status === 400){
				const data = await resp.json();
				alert('Validation error: ' + JSON.stringify(data.errors));
			}else{
				alert('Request failed: ' + resp.status);
			}
		});
	}

	function escapeHtml(str){
		return String(str).replace(/[&<>"]+/g, function(s){
			return ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'})[s] || s;
		});
	}
})();


