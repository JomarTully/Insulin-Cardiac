from pathlib import Path
root=Path(__file__).parent
html=(root/'template.html').read_text()
html=html.replace('<link rel="stylesheet" href="style.css">','<style>'+(root/'style.css').read_text()+'</style>')
for name in ['logic.js','app.js']:
 html=html.replace('<script src="'+name+'"></script>','<script>'+(root/name).read_text()+'</script>')
(root/'index.html').write_text(html)
print('Built self-contained index.html')
