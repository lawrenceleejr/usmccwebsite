USMCC LaTeX template
====================

A REVTeX 4.2 document with the USMCC logo in the top-right corner of the
first page.

Files
  usmcc_template.tex   the document; edit the title, authors, and text
  references.bib       bibliography (example entries)
  USMCCLogo_color.png  USMCC logo
  figures/             put your figure files here

Build
  pdflatex usmcc_template
  bibtex   usmcc_template
  pdflatex usmcc_template
  pdflatex usmcc_template

On Overleaf, upload the zip as a new project.
