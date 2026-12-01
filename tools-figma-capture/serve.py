# Serves the NFP prototype and injects Figma's capture script into every HTML page.
# Source files are never modified. Usage: python3 serve.py <nfp_dir> [port]
import http.server, os, sys
from functools import partial

TAG = b'<script src="https://mcp.figma.com/mcp/html-to-design/capture.js" async></script>'
# Optional ?run=<actions> in the URL: runs an allowlisted action list after load so a
# wizard step or hidden state can be shown before Figma captures it.
# Examples:
#   ?run=obGoTo(3)
#   ?run=setTitle('OB-03.CHECK');obGoTo(2);checkEl('payCheck');togglePayFields()
#   ?run=preset('OB-05.DONE')
RUN = b'''<script>(function(){function go(){var r=new URLSearchParams(location.search).get("run");
if(!r)return;setTimeout(function(){try{runCaptureActions(r);window.scrollTo(0,0)}catch(e){console.error("run failed",e)}},100)}
function parseArgs(raw){raw=String(raw||"").trim();if(!raw)return[];var out=[],i=0;while(i<raw.length){while(i<raw.length&&/\\s|,/.test(raw.charAt(i)))i++;if(i>=raw.length)break;var ch=raw.charAt(i);if(ch==="'"||ch==='"'){var q=ch,j=i+1,s="";while(j<raw.length){var c=raw.charAt(j);if(c==="\\\\"){s+=raw.charAt(j+1)||"";j+=2;continue}if(c===q){j++;break}s+=c;j++}out.push(s);i=j;continue}if(/[-\\d.]/.test(ch)){var m=raw.slice(i).match(/^-?\\d+(?:\\.\\d+)?/);if(!m)throw new Error("bad number");out.push(Number(m[0]));i+=m[0].length;continue}if(raw.slice(i,i+4)==="true"){out.push(true);i+=4;continue}if(raw.slice(i,i+5)==="false"){out.push(false);i+=5;continue}throw new Error("unsupported arg")}return out}
function splitCalls(src){var parts=[],buf="",depth=0,inQ=null,esc=false;for(var i=0;i<src.length;i++){var ch=src.charAt(i);if(inQ){buf+=ch;if(esc){esc=false;continue}if(ch==="\\\\"){esc=true;continue}if(ch===inQ)inQ=null;continue}if(ch==="'"||ch==='"'){inQ=ch;buf+=ch;continue}if(ch==="("){depth++;buf+=ch;continue}if(ch===")"){depth=Math.max(0,depth-1);buf+=ch;continue}if((ch===";"||ch==="\\n")&&depth===0){if(buf.trim())parts.push(buf.trim());buf="";continue}buf+=ch}if(buf.trim())parts.push(buf.trim());return parts}
function runCaptureActions(src){var allowed={obGoTo:1,prefillStep:1,openSegmentScreen:1,closeSegmentScreen:1,submitSegment:1,doSubmitSegment:1,togglePayFields:1,setTitle:1,checkEl:1,preset:1};splitCalls(src).forEach(function(call){var m=call.match(/^([A-Za-z_][\\w]*)\\((.*)\\)$/);if(!m)throw new Error("unsupported action: "+call);var name=m[1];if(!allowed[name])throw new Error("action not allowlisted: "+name);var args=parseArgs(m[2]);if(name==="setTitle"){document.title=String(args[0]==null?"":args[0]);return}if(name==="checkEl"){var el=document.getElementById(String(args[0]==null?"":args[0]));if(el){el.checked=true;el.dispatchEvent(new Event("change",{bubbles:true}))}return}if(name==="preset"){var presets=window.__nfpCapturePresets||{};var fn=presets[String(args[0]==null?"":args[0])];if(typeof fn!=="function")throw new Error("unknown preset: "+args[0]);fn();return}var target=window[name];if(typeof target!=="function")throw new Error("missing function: "+name);target.apply(null,args)})}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",go);else go()})()</script>'''

class Handler(http.server.SimpleHTTPRequestHandler):
    def send_head(self):
        path = self.translate_path(self.path)
        if os.path.isdir(path):
            path = os.path.join(path, "index.html")
        if not path.endswith(".html") or not os.path.isfile(path):
            return super().send_head()
        with open(path, "rb") as f:
            body = f.read()
        body = body.replace(b"</head>", TAG + RUN + b"</head>", 1) if b"</head>" in body else TAG + RUN + body
        self.send_response(200)
        self.send_header("Content-Type", "text/html; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.send_header("Cache-Control", "no-store")
        self.end_headers()
        import io
        return io.BytesIO(body)

root = os.path.abspath(sys.argv[1])
port = int(sys.argv[2]) if len(sys.argv) > 2 else 8090
http.server.ThreadingHTTPServer(("127.0.0.1", port), partial(Handler, directory=root)).serve_forever()
