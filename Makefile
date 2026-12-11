.PHONY: dev

dev:
	@PORT=$$(python3 -c "import socket; s = socket.socket(); s.bind(('127.0.0.1', 0)); print(s.getsockname()[1])") && \
	echo "Site em http://localhost:$$PORT" && \
	exec hugo server -p $$PORT --bind 127.0.0.1 --renderToMemory
