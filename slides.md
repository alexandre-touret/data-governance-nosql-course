---
# try also 'default' to start simple
theme: seriph
# random image from a curated Unsplash collection by Anthony
# like them? see https://unsplash.com/collections/94734566/slidev
#background: https://cover.sli.dev
background: /kaleidico-26MJGnCM0Wc-unsplash.webp
# some information about your slides (markdown enabled)
title: Welcome to Data Governance & NoSQL introduction
info: |
  ## Slidev Starter Template
  Data Governance & NoSQL introduction
 
# apply UnoCSS classes to the current slide
class: text-center
# https://sli.dev/features/drawing
drawings:
  persist: false
# slide transition: https://sli.dev/guide/animations.html#slide-transitions
transition: slide-left
# duration of the presentation
duration: 120min
mdc: true
colorSchema: light
download: true
biblio:
  filename:
    - bibliography.bib
  locale: 'fr-FR' 
  numerical_ref: false
  show_id: false
addons:
- slidev-addon-citations
---

# Gouvernance de la donnée et bases de données NoSQL

Module de formation sur la gouvernance de la donnée et les bases de données NoSQL.

<div @click="$slidev.nav.next" class="mt-12 py-1" hover:bg="white op-10">
  Press Space for next page <carbon:arrow-right />
</div>

<div class="abs-br m-6 text-xl">
  <button @click="$slidev.nav.openInEditor()" title="Open in Editor" class="slidev-icon-btn">
    <carbon:edit />
  </button>
  <a href="https://github.com/alexandre-touret/data-governance-nosql-course" target="_blank" class="slidev-icon-btn">
    <carbon:logo-github />
  </a>
  <a href="https://github.com/alexandre-touret/data-governance-nosql-course/blob/main/LICENSE" target="_blank" class="slidev-icon-btn" title="Licence CC0 1.0">
    <mdi:creative-commons />
  </a>
</div>

---
layout: section
transition: fade-out
---
# Gouvernance de la donnée et bases de données NoSQL

## Cours Bases de données 

<br/>

### Alexandre Touret
<br/>
Licence CC0 1.0 Universel (CC0 1.0) Public Domain Dedication

---
src: ./pages/01-introduction.md
---

---
src: ./pages/02-data-stakes.md
---

---
src: ./pages/03-governance-quality-security.md
---

---
src: ./pages/04-different-technologies-for-different-uses.md
---

---
src: ./pages/05-nosql.md
---

---
src: ./pages/06-ingestion.md
---

---
src: ./pages/99-bibliography.md
---