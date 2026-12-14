# Serves a folder like GitHub Pages does: /about -> about.html, unknown -> 404.html
import http.server, os, sys
root = sys.argv[1]; port = int(sys.argv[2])
class H(http.server.SimpleHTTPRequestHandler):
    def __init__(s, *a, **k): super().__init__(*a, directory=root, **k)
    def send_head(s):
        p = s.path.split("?")[0].split("#")[0]
        fp = os.path.join(root, p.lstrip("/"))
        if not os.path.exists(fp) and os.path.exists(fp.rstrip("/") + ".html"):
            s.path = p.rstrip("/") + ".html"
        elif not os.path.exists(fp):
            s.send_response(404); s.send_header("Content-Type", "text/html"); body = open(os.path.join(root, "404.html"), "rb").read(); s.send_header("Content-Length", str(len(body))); s.end_headers(); s.wfile.write(body); return None
        return super().send_head()
    def log_message(s, *a): pass
http.server.ThreadingHTTPServer(("127.0.0.1", port), H).serve_forever()
