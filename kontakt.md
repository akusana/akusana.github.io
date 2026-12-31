---
layout: page
title: "Kontakt"
seo_title: "Kontakt i dojazd – Akupunktura Ostrów Wielkopolski | Akusana"
description: "Kontakt i dojazd: gabinet akupunktury Justyna Pawłowska, ul. Księdza W. Śmigielskiego 20, Ostrów Wielkopolski. Telefon 609 26 28 28."
cta: false
---

<div class="contact-card">
  <address>
    <strong>Justyna Pawłowska</strong><br>
    Gabinet akupunktury i medycyny chińskiej Akusana<br>
    {{ site.business.street }}<br>
    {{ site.business.postal_code }} {{ site.business.city }}<br>
    <br>{{ site.business.place_note }}
  </address>
  <p>Telefon:<br><a class="phone" href="tel:{{ site.business.phone }}">{{ site.business.phone_display }}</a></p>
  <p>E-mail:<br><a href="mailto:{{ site.author.email }}">{{ site.author.email }}</a></p>
  <p><a class="btn btn-primary" href="{{ site.business.map_url | escape }}" rel="noopener" target="_blank">Pokaż na mapie Google<span class="sr-only"> (otwiera się w nowej karcie)</span></a></p>
</div>
