from pathlib import Path
import sys, shutil, re
paths = [Path('_projects/zz-maintenance-check.md'), Path('assets/images/qa'), Path('assets/documents/qa')]
if sys.argv[1] == 'remove':
    for p in paths:
        if p.is_dir(): shutil.rmtree(p)
        elif p.exists(): p.unlink()
else:
    # Disposable runner only; do not replace real user assets in future runs.
    for p in paths:
        if p.exists(): raise SystemExit('Fixture would overwrite existing file: ' + str(p))
    Path('assets/images/qa').mkdir(parents=True)
    Path('assets/documents/qa').mkdir(parents=True)
    import base64
    # Small valid PNG for functional tests, not portfolio content.
    png = base64.b64decode('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+jRZkAAAAASUVORK5CYII=')
    Path('assets/images/qa/image.png').write_bytes(png)
    # The headshot fixture uses PNG and a temporary profile path to avoid false JPEG labeling.
    profile = Path('_data/profile.yml')
    Path('/tmp/portfolio-profile.yml').write_bytes(profile.read_bytes())
    profile.write_text(re.sub(r'^headshot:.*)
    pdf = b'%PDF-1.4\n1 0 obj<</Type/Catalog/Pages 2 0 R>>endobj\n2 0 obj<</Type/Pages/Kids[3 0 R]/Count 1>>endobj\n3 0 obj<</Type/Page/Parent 2 0 R/MediaBox[0 0 100 100]>>endobj\ntrailer<</Root 1 0 R>>\n%%EOF'
    Path('assets/documents/qa/test.pdf').write_bytes(pdf)
    resume = Path('assets/documents/resume.pdf')
    if resume.exists(): Path('/tmp/portfolio-resume.pdf').write_bytes(resume.read_bytes())
    resume.write_bytes(pdf)
    Path('_projects/zz-maintenance-check.md').write_text("""---
title: Maintenance check
description: Temporary test project
period: Test
status: Test
role: Test
organization: Test
order: 999
disciplines: [Testing]
cover: /assets/images/qa/image.png
cover_alt: Test image
gallery:
  - path: /assets/images/qa/image.png
    alt: Test image
    caption: Test caption
  - path: /assets/images/qa/missing.png
    alt: Missing image
documents:
  - path: /assets/documents/qa/test.pdf
    title: Test PDF
  - path: /assets/documents/qa/missing.pdf
    title: Missing PDF
---
## Overview
Temporary fixture.
""")
if sys.argv[1] == 'remove':
    backup = Path('/tmp/portfolio-profile.yml')
    if backup.exists():
        Path('_data/profile.yml').write_bytes(backup.read_bytes())
        backup.unlink()

    resume_backup = Path('/tmp/portfolio-resume.pdf')
    if resume_backup.exists():
        Path('assets/documents/resume.pdf').write_bytes(resume_backup.read_bytes())
        resume_backup.unlink()
    else:
        Path('assets/documents/resume.pdf').unlink(missing_ok=True)
, 'headshot: /assets/images/qa/image.png', profile.read_text(), flags=re.M))
    pdf = b'%PDF-1.4\n1 0 obj<</Type/Catalog/Pages 2 0 R>>endobj\n2 0 obj<</Type/Pages/Kids[3 0 R]/Count 1>>endobj\n3 0 obj<</Type/Page/Parent 2 0 R/MediaBox[0 0 100 100]>>endobj\ntrailer<</Root 1 0 R>>\n%%EOF'
    Path('assets/documents/qa/test.pdf').write_bytes(pdf)
    resume = Path('assets/documents/resume.pdf')
    if resume.exists(): Path('/tmp/portfolio-resume.pdf').write_bytes(resume.read_bytes())
    resume.write_bytes(pdf)
    Path('_projects/zz-maintenance-check.md').write_text("""---
title: Maintenance check
description: Temporary test project
period: Test
status: Test
role: Test
organization: Test
order: 999
disciplines: [Testing]
cover: /assets/images/qa/image.png
cover_alt: Test image
gallery:
  - path: /assets/images/qa/image.png
    alt: Test image
    caption: Test caption
  - path: /assets/images/qa/missing.png
    alt: Missing image
documents:
  - path: /assets/documents/qa/test.pdf
    title: Test PDF
  - path: /assets/documents/qa/missing.pdf
    title: Missing PDF
---
## Overview
Temporary fixture.
""")
if sys.argv[1] == 'remove':
    backup = Path('/tmp/portfolio-profile.yml')
    if backup.exists():
        Path('_data/profile.yml').write_bytes(backup.read_bytes())
        backup.unlink()

    resume_backup = Path('/tmp/portfolio-resume.pdf')
    if resume_backup.exists():
        Path('assets/documents/resume.pdf').write_bytes(resume_backup.read_bytes())
        resume_backup.unlink()
    else:
        Path('assets/documents/resume.pdf').unlink(missing_ok=True)
