"""Loopback-only HTTPS server for the built static export."""
from http.server import HTTPServer, SimpleHTTPRequestHandler
from pathlib import Path
import ssl
import subprocess
import tempfile

root = Path(__file__).resolve().parent.parent / "out"
not_found = (root / "404.html").read_bytes()

class ExportServer(HTTPServer):
    # Bound each connection so an idle client cannot hold the test server.
    def get_request(self):
        connection, address = super().get_request()
        connection.settimeout(5)
        return connection, address

class ExportHandler(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(root), **kwargs)

    def send_error(self, code, message=None, explain=None):
        if code != 404:
            return super().send_error(code, message, explain)
        self.send_response(404)
        self.send_header("Content-Type", "text/html; charset=utf-8")
        self.send_header("Content-Length", str(len(not_found)))
        self.end_headers()
        if self.command != "HEAD":
            self.wfile.write(not_found)

with tempfile.TemporaryDirectory() as certificates:
    key = str(Path(certificates) / "key.pem")
    cert = str(Path(certificates) / "cert.pem")
    subprocess.run([
        "openssl", "req", "-x509", "-newkey", "rsa:2048", "-nodes",
        "-keyout", key, "-out", cert, "-days", "1",
        "-subj", "/CN=localhost",
    ], check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    context = ssl.SSLContext(ssl.PROTOCOL_TLS_SERVER)
    context.load_cert_chain(cert, key)
    server = ExportServer(("127.0.0.1", 4173), ExportHandler)
    server.timeout = 10
    server.socket = context.wrap_socket(server.socket, server_side=True)
    with server:
        server.serve_forever()
