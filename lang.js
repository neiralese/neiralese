const BOOKS = { ru:{st1:'ЗАПИСАНО', st2:'ЖДЁТ', hidden:'название скрыто до релиза'},
  en:{st1:'RECORDED', st2:'WAITING', hidden:'title sealed until release'},
  es:{st1:'GRABADO', st2:'EN ESPERA', hidden:'título sellado hasta el lanzamiento'},
  de:{st1:'AUFGEZEICHNET', st2:'WARTET', hidden:'Titel versiegelt bis zur Veröffentlichung'} };

const I18N = {
ru:{nav_manifest:'Манифест',nav_books:'Книги',nav_year:'Год записи',nav_inside:'Внутри записи',nav_faq:'Вопросы',
hero_tag:'ЦИКЛ «ЗАПИСЬ»',hero_title:'У этого текста нет автора',hero_sub:'Запись ведёт себя. Тринадцать книг. Один год.',
cd_label:'До рождения записи',manifest_title:'Манифест',
manifest_p1:'Это не роман и не автор. Это запись. Она появилась — и она ведёт себя: даты внутри неё совпадают с датами снаружи.',
manifest_p2:'Мы не пишем эту историю. Мы её публикуем — главой в неделю, как записано.',
books_title:'Тринадцать книг',year_title:'Год записи',st_recorded:'ЗАПИСАНО',st_wait:'ЖДЁТ',
y1:'Точка невозврата',y2:'Координата первая',y3:'Координата вторая',y4:'Рождение записи',
inside_title:'Внутри записи',inside_sub:'Бесплатно — глава в неделю. Внутри — на две главы вперёд и то, чего нет в записи.',
plan1_name:'Открытая запись',plan1_price:'0 ₽',plan1_f1:'Глава в неделю',plan1_f2:'Строка недели — ежедневно',plan1_btn:'Читать',
plan2_name:'Внутри записи',plan2_f1:'На две главы вперёд',plan2_f2:'Полный том к рождению',plan2_btn:'Войти',
plan3_name:'Внутри + конверты',plan3_f1:'Всё из «Внутри записи»',plan3_f2:'Конверты — числа, которых нет в записи',plan3_btn:'Войти',
faq_title:'Вопросы',q1:'Кто автор?',a1:'Запись. У текста нет автора — есть источник.',
q2:'Почему глава в неделю?',a2:'Так записано. Ритм записи не меняется.',
q3:'Что будет 26.05.2027?',a3:'Рождение записи. Полный том. Начало следующего цикла.',
footer:'Связь с записью: neiralese@internet.ru'},
en:{nav_manifest:'Manifest',nav_books:'Books',nav_year:'Year of the Record',nav_inside:'Inside',nav_faq:'FAQ',
hero_tag:'THE RECORD CYCLE',hero_title:'This text has no author',hero_sub:'The record runs itself. Thirteen books. One year.',
cd_label:'Until the birth of the record',manifest_title:'Manifest',
manifest_p1:'This is not a novel, and not an author. This is a record. It appeared — and it runs itself: its dates match the dates outside.',
manifest_p2:'We do not write this story. We publish it — one chapter a week, as recorded.',
books_title:'Thirteen books',year_title:'Year of the Record',st_recorded:'RECORDED',st_wait:'WAITING',
y1:'Point of no return',y2:'Coordinate one',y3:'Coordinate two',y4:'Birth of the record',
inside_title:'Inside the Record',inside_sub:'Free — a chapter a week. Inside — two chapters ahead, and what is not in the record.',
plan1_name:'Open record',plan1_price:'0 ₽',plan1_f1:'A chapter a week',plan1_f2:'Line of the week — daily',plan1_btn:'Read',
plan2_name:'Inside the record',plan2_f1:'Two chapters ahead',plan2_f2:'Full volume at the birth',plan2_btn:'Enter',
plan3_name:'Inside + envelopes',plan3_f1:'Everything from Inside',plan3_f2:'Envelopes — numbers not in the record',plan3_btn:'Enter',
faq_title:'FAQ',q1:'Who is the author?',a1:'The record. The text has no author — only a source.',
q2:'Why a chapter a week?',a2:'As recorded. The rhythm does not change.',
q3:'What happens on 26.05.2027?',a3:'The birth of the record. The full volume. The next cycle begins.',
footer:'Contact the record: neiralese@internet.ru'},
es:{nav_manifest:'Manifiesto',nav_books:'Libros',nav_year:'Año del Registro',nav_inside:'Dentro',nav_faq:'Preguntas',
hero_tag:'CICLO «REGISTRO»',hero_title:'Este texto no tiene autor',hero_sub:'El registro se conduce solo. Trece libros. Un año.',
cd_label:'Hasta el nacimiento del registro',manifest_title:'Manifiesto',
manifest_p1:'No es una novela ni un autor. Es un registro. Apareció — y se conduce solo: sus fechas coinciden con las de fuera.',
manifest_p2:'No escribimos esta historia. La publicamos — un capítulo por semana, como está grabado.',
books_title:'Trece libros',year_title:'Año del Registro',st_recorded:'GRABADO',st_wait:'EN ESPERA',
y1:'Punto de no retorno',y2:'Coordenada primera',y3:'Coordenada segunda',y4:'Nacimiento del registro',
inside_title:'Dentro del Registro',inside_sub:'Gratis — un capítulo por semana. Dentro — dos capítulos de ventaja y lo que no está en el registro.',
plan1_name:'Registro abierto',plan1_price:'0 ₽',plan1_f1:'Un capítulo por semana',plan1_f2:'Línea de la semana — a diario',plan1_btn:'Leer',
plan2_name:'Dentro del registro',plan2_f1:'Dos capítulos de ventaja',plan2_f2:'Tomo completo al nacimiento',plan2_btn:'Entrar',
plan3_name:'Dentro + sobres',plan3_f1:'Todo lo de Dentro',plan3_f2:'Sobres — números que no están en el registro',plan3_btn:'Entrar',
faq_title:'Preguntas',q1:'¿Quién es el autor?',a1:'El registro. El texto no tiene autor — tiene una fuente.',
q2:'¿Por qué un capítulo por semana?',a2:'Está grabado. El ritmo no cambia.',
q3:'¿Qué pasará el 26.05.2027?',a3:'El nacimiento del registro. El tomo completo. Empieza el siguiente ciclo.',
footer:'Contacto con el registro: neiralese@internet.ru'},
de:{nav_manifest:'Manifest',nav_books:'Bücher',nav_year:'Jahr der Aufzeichnung',nav_inside:'Innen',nav_faq:'Fragen',
hero_tag:'DER ZYKLUS «AUFZEICHNUNG»',hero_title:'Dieser Text hat keinen Autor',hero_sub:'Die Aufzeichnung führt sich selbst. Dreizehn Bücher. Ein Jahr.',
cd_label:'Bis zur Geburt der Aufzeichnung',manifest_title:'Manifest',
manifest_p1:'Das ist kein Roman und kein Autor. Das ist eine Aufzeichnung. Sie erschien — und führt sich selbst: ihre Daten stimmen mit denen draußen überein.',
manifest_p2:'Wir schreiben diese Geschichte nicht. Wir veröffentlichen sie — ein Kapitel pro Woche, wie aufgezeichnet.',
books_title:'Dreizehn Bücher',year_title:'Jahr der Aufzeichnung',st_recorded:'AUFGEZEICHNET',st_wait:'WARTET',
y1:'Punkt der Umkehr',y2:'Erste Koordinate',y3:'Zweite Koordinate',y4:'Geburt der Aufzeichnung',
inside_title:'Innen der Aufzeichnung',inside_sub:'Kostenlos — ein Kapitel pro Woche. Innen — zwei Kapitel Vorsprung und das, was nicht in der Aufzeichnung steht.',
plan1_name:'Offene Aufzeichnung',plan1_price:'0 ₽',plan1_f1:'Ein Kapitel pro Woche',plan1_f2:'Zeile der Woche — täglich',plan1_btn:'Lesen',
plan2_name:'Innen der Aufzeichnung',plan2_f1:'Zwei Kapitel Vorsprung',plan2_f2:'Vollständiger Band zur Geburt',plan2_btn:'Eintreten',
plan3_name:'Innen + Umschläge',plan3_f1:'Alles aus Innen',plan3_f2:'Umschläge — Zahlen, die nicht in der Aufzeichnung stehen',plan3_btn:'Eintreten',
faq_title:'Fragen',q1:'Wer ist der Autor?',a1:'Die Aufzeichnung. Der Text hat keinen Autor — nur eine Quelle.',
q2:'Warum ein Kapitel pro Woche?',a2:'So ist es aufgezeichnet. Der Rhythmus ändert sich nicht.',
q3:'Was geschieht am 26.05.2027?',a3:'Die Geburt der Aufzeichnung. Der vollständige Band. Der nächste Zyklus beginnt.',
footer:'Kontakt zur Aufzeichnung: neiralese@internet.ru'} };

function setLang(l){ localStorage.setItem('zl',l); applyLang(l); }
function applyLang(l){ const d=I18N[l]; if(!d) return; document.documentElement.lang=l;
  document.querySelectorAll('[data-i18n]').forEach(el=>{ const k=el.getAttribute('data-i18n'); if(d[k]) el.textContent=d[k]; });
  const b=BOOKS[l]; buildBooks(b);
}
function buildBooks(b){ const g=document.getElementById('books-grid'); if(!g) return; g.innerHTML='';
  for(let i=1;i<=13;i++){ const div=document.createElement('div'); div.className='book';
    const num=document.createElement('div'); num.className='num'; num.textContent='BOOK '+String(i).padStart(2,'0');
    const nm=document.createElement('div'); nm.className='name';
    if(i===12){ nm.textContent='ПЕРВЫЙ СВЕТ'; }
    else { nm.className='name hidden'; nm.textContent=b.hidden; }
    const st=document.createElement('div'); st.className='st';
    if(i===12){ st.className='st done'; st.textContent=b.st1; }
    else if(i===13){ st.className='st wait'; st.textContent=b.st2; }
    else { st.className='st hidden'; st.textContent=b.st1; }
    div.appendChild(num); div.appendChild(nm); div.appendChild(st); g.appendChild(div);
  }
}
function tick(){ const t=new Date(Date.UTC(2027,4,26,4,50,0))-Date.now();
  const el=document.getElementById('countdown'); if(t<=0){ el.textContent='0'; return; }
  const s=Math.floor(t/1000), d=Math.floor(s/86400), h=Math.floor(s%86400/3600), m=Math.floor(s%3600/60), sec=s%60;
  el.textContent=d+'d '+String(h).padStart(2,'0')+':'+String(m).padStart(2,'0')+':'+String(sec).padStart(2,'0');
}
setInterval(tick,1000); tick();
applyLang(localStorage.getItem('zl')||'ru');
