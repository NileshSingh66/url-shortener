URL Shortener
=============

Hello there!

This is TheNilesh' simple URL shortener!

Information
------------

POST to this URL with a URL of your choice as a request body to create a shortened link.

The server will respond with the ID.

Navigating to https://Nile.sh/ID with the given ID will redirect you to the link provided.

Code examples
-------------

### cURL

	curl -d "https://example.com/" https://Nile.sh/
	D

### Clientside JavaScript

	fetch('https://Nile.sh/', {
		body: 'https://example.com/',
		method: 'POST'
	})
		.then(res =>
			res.text())
		.then(id =>
			console.log(id));

### Node.js

	axios.post('https://Nile.sh/',
		"https://example.com/")
		.then(id =>
			console.log(id));

Shortening "https://example.com/" your link will be: https://Nile.sh/D
