---
theme: apple-basic
infoLine: true # on by default, can be turned off
author: "גרא וייס" # shows in infoLine
htmlAttrs:
  dir: rtl
  lang: heb
download: true

layout: intro-image

image: https://hips.hearstapps.com/pop.h-cdn.co/assets/16/17/980x556/gallery-1461684156-rotem-l-1021.jpg?resize=1200:*&output-quality=80
---

<div class="absolute left-10 " style="text-align: center;">
  <span class="font-700">
    גרא וייס<br>
    הפקולטה למדעי המחשב והמידע <br>
    אוניברסיטת בן גוריון
  </span>
</div>

<div class="absolute bottom-10" style="text-align: center;">
  <h1 style="color:rgb(238, 234, 209);">איך פועל רובוט מעופף?</h1>
  <h2>פיזיקה ובקרה בשמיים</h2>
</div>

---

# מופע דרקון מרחף

<div class="flex items-center justify-center gap-8" style="direction: rtl; transform: translate(2%, 12%);">


  <div style="text-align: right; max-width: 360px;" class="text-xl leading-relaxed space-y-14">
    <p>מופע שנערך בסין לרגל תחילת שנת הדרקון</p>
    <p>ננסה להיכנס קצת לפרטי הטכנולוגיה המאפשרת את זה</p>
  </div>

  <video src="/dragon-drone-show.mp4" autoplay loop muted playsinline style="width: 1000px; border-radius: 12px;"></video>
</div>

<!-- ---

# רובוטים מעופפים

<div style="position: absolute; left: 50%; transform: translateX(-50%); top: 100px;">
  <iframe
    width="660"  
    height="440"  
    src="https://www.youtube.com/embed/adPqagG1dc0?rel=0"
    frameborder="0"  
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"  
    allowfullscreen>
  </iframe>
</div> -->


---

# מערך של אלף רחפנים

<div class="flex items-center justify-center gap-8" style="direction: rtl; position: absolute; top: 58%; left: 50%; transform: translate(-50%, -50%);">

  <div style="text-align: right; width: 800px;" class="text-xl leading-relaxed space-y-4">
    <p>מדובר במטס של כ-1,000 רחפנים הטסים בתיאום מושלם, כל נקודת אור היא טיסן הממריא מהקרקע ומבצע תמרון מורכב לאורך המופע.</p>
    <p v-click>כל רחפן הוא רובוט עצמאי שמקבל פקודות מתחנת הקרקע, אנטנה, סוללה, ופנס LED ב-16 מיליון גוונים</p>
    <p v-click>מחשב הרחפן שולט במהירות ארבעת המנועים ברמה שמאפשרת להגיע לכל נקודה בדיוק רב.</p>
  </div>

  <div style="position: relative;">
    <video src="/drone-takeoff.mp4" autoplay loop muted playsinline style="display: block; width: 2000px; border-radius: 12px;"></video>
    <video v-click="1" src="/drone-closeup-hover.mp4" autoplay loop muted playsinline style="position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; border-radius: 12px;"></video>
    <video v-click="2" src="/drone-formation.mp4" autoplay loop muted playsinline style="position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; border-radius: 12px;"></video>
  </div>

</div>

---

# תהליך הייצור

<div class="flex items-center justify-center gap-8" style="direction: rtl; position: absolute; top: 58%; left: 50%; transform: translate(-50%, -50%);">

  <div style="text-align: right; width: 800px;" class="text-xl leading-relaxed space-y-4">
    <p>כדי לטוס עם 1,000 רחפנים, קודם צריך לייצר ולהרכיב 1,000 רחפנים בחדר התיקון וההרכבה</p>
    <p v-click>כל אחד מהם עובר בדיקה ונטען לפני שהוא יוצא למופע</p>
  </div>

  <video src="/drone-warehouse.mp4" autoplay loop muted playsinline style="width: 2000px; border-radius: 12px;"></video>

</div>
---

# מה יש בתוך כל רחפן?

<div class="flex items-center justify-center gap-8" style="direction: rtl; position: absolute; top: 58%; left: 50%; transform: translate(-50%, -50%);">

  <div style="text-align: right; width: 800px;" class="text-xl leading-relaxed space-y-4">
    <p>זהו המחשב שבתוך כל רחפן</p>
    <p v-click>שני המחברים הזהובים הם לאנטנה, שמקבלת פקודות מתחנת הקרקע</p>
  </div>

  <div style="position: relative;">
    <video src="/drone-pcb.mp4" autoplay loop muted playsinline style="display: block; width: 2000px; border-radius: 12px;"></video>
    <video v-click="1" src="/drone-comm-module.mp4" autoplay loop muted playsinline style="position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; border-radius: 12px;"></video>
  </div>

</div>

---

# כל החלקים במקום אחד

<div class="flex items-center justify-center gap-8" style="direction: rtl; position: absolute; top: 58%; left: 50%; transform: translate(-50%, -50%);">

  <div style="text-align: right; width: 800px;" class="text-xl leading-relaxed space-y-4">
    <p>מבט מלמעלה על רחפן מורכב: המחשב והאנטנה במרכז</p>
    <p v-click>ארבע זרועות עם מנוע ומדחף בקצה כל אחת</p>
    <p v-click>ולמטה, המחבר הצהוב לסוללה</p>
  </div>

  <div style="position: relative;">
    <video src="/drone-anatomy.mp4" autoplay loop muted playsinline style="display: block; width: 2000px; border-radius: 12px;"></video>
    <video v-click="1" src="/drone-propeller.mp4" autoplay loop muted playsinline style="position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; border-radius: 12px;"></video>
    <video v-click="2" src="/drone-battery-connector.mp4" autoplay loop muted playsinline style="position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; border-radius: 12px;"></video>
  </div>

</div>

---

# תכנון מראש בתוכנת מחשב

<div class="flex items-center justify-center gap-8" style="direction: rtl; position: absolute; top: 58%; left: 50%; transform: translate(-50%, -50%);">

  <div style="text-align: right; width: 800px;" class="text-xl leading-relaxed space-y-4">
    <p>לפני שהרחפנים ממריאים, מתחילים מסקיצה ביד של הצורה הרצויה</p>
    <p v-click>הצוות בסטודיו התכנון הופך את הסקיצה לתוכנית תלת-ממדית מדויקת</p>
    <p v-click>כל נקודת אור בתכנון מייצגת רחפן בודד, וממוקמת בנפרד על פני הדגם</p>
    <p v-click>כאן, למשל, מתכננים את הצורה של הספרות 2025 לקראת השנה החדשה</p>
  </div>

  <div style="position: relative;">
    <video src="/drone-sketch-trimmed.mp4" autoplay loop muted playsinline style="display: block; width: 2000px; border-radius: 12px;"></video>
    <video v-click="1" src="/drone-office.mp4" autoplay loop muted playsinline style="position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; border-radius: 12px;"></video>
    <video v-click="2" src="/drone-dotcount.mp4" autoplay loop muted playsinline style="position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; border-radius: 12px;"></video>
    <video v-click="3" src="/drone-sim-2025.mp4" autoplay loop muted playsinline style="position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; border-radius: 12px;"></video>
  </div>

</div>

---

# האם מה שראינו הוא בכלל רובוט? 🤔

<div class="flex flex-col items-center justify-center h-full" style="direction: rtl; text-align: center;">

  <div v-click="1">
    <h2>עמדה א׳: זה בכלל לא רובוט</h2>
    <div class="flex flex-col space-y-4 mt-6 text-xl leading-relaxed">
      <div v-click="2">🤨 "הכל מתוכנת מראש - זו כוריאוגרפיה קבועה"</div>
      <div v-click="3">😐 "הרחפן לא מגיב אלינו, לקהל שצופה בו"</div>
      <div v-click="4">🔁 "בכל פעם שמפעילים את המופע רואים בדיוק את אותו הדבר"</div>
      <div v-click="5">📼 "מישהו רק לוחץ 'הפעל' - זה כמו סרטון מוקלט"</div>
    </div>
  </div>

  <div v-click="6" class="mt-9">
    <h2>עמדה ב׳: אבל בכל זאת יש כאן תגובתיות!</h2>
    <div class="flex flex-col space-y-4 mt-6 text-xl leading-relaxed">
      <div v-click="7">💨 אם תבוא רוח, הרחפן יתקן את עצמו כדי להישאר יציב</div>
      <div v-click="8">🔋 אם הסוללה תיחלש או יתקלקל רחפן, המערכת תזהה זאת ותגיב בהתאם</div>
    </div>
  </div>

</div>

---

# רובוט משחק טניס

<div style="position: absolute; left: 50%; transform: translateX(-50%); top: 100px;">
  <iframe
    width="660"
    height="440"
    src="https://www.youtube.com/embed/3CR5y8qZf0Y?start=7&rel=0"
    frameborder="0"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
    referrerpolicy="strict-origin-when-cross-origin"
    allowfullscreen>
  </iframe>
</div>

---

# סיכום ביניים
## לא כל מה שנראה כמו רובוט הוא באמת כזה


<br/>
<br/>

<div style="display: flex; justify-content: space-around; align-items: center; text-align: center; width: 100%;">

  <div style="margin: 0 20px;">
    <img src="https://superpharmstorage.blob.core.windows.net/hybris/products/desktop/medium/1270470415232.jpg" 
         style="height: 200px;">
    <div style="margin-top: 0px;">מכונה של פעולה אחת</div>
    <div style="color: red;">אינה רובוט</div>
  </div>

  <div style="margin: 0 20px;">
    <img src="https://media.hswstatic.com/eyJidWNrZXQiOiJjb250ZW50Lmhzd3N0YXRpYy5jb20iLCJrZXkiOiJnaWZcL3JhZGlvLWNvbnRyb2xsZWQtdG95LmpwZyIsImVkaXRzIjp7InJlc2l6ZSI6eyJ3aWR0aCI6ODI4fSwidG9Gb3JtYXQiOiJhdmlmIn19" 
        style="height: 200px;">
    <div style="margin-top: 0px;">מכונה המופעלת בשלט רחוק</div>
    <div style="color: red;">אינה רובוט</div>
  </div>

  <div style="margin: 0 20px;">
    <img src="https://www.telegraph.co.uk/content/dam/tax/2019/01/18/TELEMMGLPICT000185682285_trans_NvBQzQNjv4BqpVlberWd9EgFPZtcLiMQfyf2A9a6I9YchsjMeADBa08.jpeg" 
    style="height: 200px;">
    <div style="margin-top: 0px;">מכונה בצורת אדם</div>
    <div style="color: red;">אינה בהכרח רובוט</div>
  </div>

</div>


<div v-motion v-click
  :initial="{ y: 50, opacity: 0 }"
  :enter="{ y: 0, opacity: 1 }"
  style="position: absolute; left: 28%; bottom: 70px; transform: translateX(-50%); font-size: 23px; text-align: center;"
>
  רובוט הוא מכונה המתאימה את עצמה לסביבה
</div>

---

# למה צריך רובוטים מעופפים?

<div style="position: absolute; left: 100px; top: 120px; text-align: center;">
  <img src="https://images1.ynet.co.il/PicServer4/2016/05/10/6995350/01.jpg" alt="צילום אווירי" width="250">
  <h2>חקלאות</h2>
</div>

<div style="position: absolute; left: 100px; top: 350px; text-align: center;">
  <img src="https://www.israelhayom.co.il/wp-content/uploads/2023/12/19/19/MEK22.jpg" width="250">
  <h2>צבא</h2>
</div>

<div style="position: absolute; left: 670px; top: 350px; text-align: center;">
  <img src="https://res.cloudinary.com/tbmg/c_scale,w_400,f_auto,q_auto/v1702586265/sites/tb/articles/2023/briefs/TB-0323-p28_fig1.jpg" width="250">
  <h2>חקר הסביבה</h2>
</div>

<div style="position: absolute; left: 670px; top: 120px; text-align: center;">
  <img src="https://cdn.5280.com/2018/05/search-rescue-drone_Jason-Hatfield-960x640.jpg" width="250">
  <h2>חיפוש והצלה</h2>
</div>

<div style="position: absolute; left: 390px; top: 200px; text-align: center;">
  <div v-click v-motion  :initial="{ y: 50, opacity: 0 }"  :enter="{ y: 0, opacity: 1 }">
    <img src="/flying-robots.webp" width="250">
    <h2>רעיונות נוספים?</h2>
  </div>
</div>

---

# איך רחפן מתרומם? החוק השלישי של ניוטון

<div class="flex items-center justify-center gap-8" style="direction: rtl; position: absolute; top: 58%; left: 50%; transform: translate(-50%, -50%);">

  <div style="text-align: right; width: 900px;" class="text-xl leading-relaxed space-y-5">

  המדחף דוחף אוויר כלפי מטה, ולכן האוויר דוחף את המדחף כלפי מעלה - זהו <b>כוח הדחף</b>

  <div v-click>

  הדחף גדל עם ריבוע מהירות הסיבוב: $F = k\,\omega^2$ <br>
  <span class="text-base opacity-80">כדי להכפיל את הכוח, מספיק להגביר את המהירות פי $\sqrt{2}\approx 1.41$</span>

  </div>
  <div v-click>

  ריחוף במקום: סכום הכוחות מתאפס, $4F = mg$ <br>
  <span class="text-base opacity-80">רחפן של 400 גרם צריך כ-1 ניוטון מכל מנוע, בערך המשקל של חפיסת חמאה קטנה</span>

  </div>
  <div v-click>

  מגבירים את כל ארבעת המנועים ← $4F > mg$ ← הרחפן מאיץ כלפי מעלה

  </div>
  </div>

  <video src="/drone-closeup-hover.mp4" autoplay loop muted playsinline style="width: 1400px; border-radius: 12px;"></video>

</div>

---

# מה עושים כשהטיסן נוטה יותר מדי ימינה?

<div style="position: absolute; left: 50%; transform: translateX(-50%); top: 120px;">
  <img src="/lean-right-drone.jpg" width="600">
</div>

<div v-click>
<div v-motion
  :initial="{ y: 50, opacity: 0 }"
  :enter="{ y: 0, opacity: 1 }"
  style="position: absolute; left: 637px; top: 240px; font-size: 38px;"
>
  👆
</div>

<div v-motion
  :initial="{ y: 50, opacity: 0 }"
  :enter="{ y: 0, opacity: 1 }"
  style="position: absolute; left: 540px; top: 235px; font-size: 38px;"
>
  👆
</div>

<div v-motion
  :initial="{ y: 50, opacity: 0 }"
  :enter="{ y: 0, opacity: 1 }"
  style="position: absolute; left: 463px; top: 160px; font-size: 38px;"
>
👇
</div>

<div v-motion
  :initial="{ y: 50, opacity: 0 }"
  :enter="{ y: 0, opacity: 1 }"
  style="position: absolute; left: 328px; top: 123px; font-size: 38px;"
>
👇
</div>

<div v-motion
  :initial="{ y: 50, opacity: 0 }"
  :enter="{ y: 0, opacity: 1 }"
  style="position: absolute; left: 80px; top: 450px; font-size: 25px;"
>

מגבירים את שני המדחפים הימניים ומחלישים את שני המדחפים השמאליים

</div>

</div>

---

# מה עושים כשהטיסן נוטה יותר מדי קדימה?

<div style="position: absolute; left: 50%; transform: translateX(-50%); top: 130px;">
  <img src="/lean-forward-drone.jpg" width="600">
</div>

<div v-click>
<div v-motion
  :initial="{ y: 50, opacity: 0 }"
  :enter="{ y: 0, opacity: 1 }"
  style="position: absolute; left: 622px; top: 115px; font-size: 38px;"
>
  👇
</div>

<div v-motion
  :initial="{ y: 50, opacity: 0 }"
  :enter="{ y: 0, opacity: 1 }"
  style="position: absolute; left: 485px; top: 230px; font-size: 38px;"
>
  👆
</div>

<div v-motion
  :initial="{ y: 50, opacity: 0 }"
  :enter="{ y: 0, opacity: 1 }"
  style="position: absolute; left: 418px; top: 138px; font-size: 38px;"
>
👇
</div>

<div v-motion
  :initial="{ y: 50, opacity: 0 }"
  :enter="{ y: 0, opacity: 1 }"
  style="position: absolute; left: 263px; top: 220px; font-size: 38px;"
>
👆
</div>

<div v-motion
  :initial="{ y: 50, opacity: 0 }"
  :enter="{ y: 0, opacity: 1 }"
  style="position: absolute; left: 80px; top: 450px; font-size: 25px;"
>

מגבירים את שני המדחפים הקדמיים ומחלישים את שני המדחפים האחוריים

</div>

</div>

---

# מה יקרה אם כל המדחפים יפעלו באותו הכיוון?

<div v-click>
<div style="position: absolute; left: 50%; top: 52%; transform: translate(-50%, -50%);">
<div class="sketchfab-embed-wrapper"> <iframe title="flying-drone" 
width="720" height="380"
frameborder="0" allowfullscreen mozallowfullscreen="true" webkitallowfullscreen="true" allow="autoplay; fullscreen; xr-spatial-tracking" xr-spatial-tracking execution-while-out-of-viewport execution-while-not-rendered web-share src="https://sketchfab.com/models/671aa2d9139040d5995896f33a9d7a3a/embed?autospin=1&autostart=1&preload=1&transparent=1&ui_hint=0"> </iframe> </div>
</div>

<div v-motion
  :initial="{ y: 50, opacity: 0 }"
  :enter="{ y: 0, opacity: 1 }"
  style="position: absolute; bottom: 22px; left: 0; width: 100%; text-align: center; font-size: 25px;"
>

הרחפן יכנס לסבסוב 

</div>

</div>

---

# למה להליקופטר רגיל יש מדחף בזנב?

<div style="position: absolute; left: 50%; top: 100px; transform: translateX(-50%);">
<div class="sketchfab-embed-wrapper"> <iframe title="Trotter Fly chopper copter" frameborder="0" 
width="740" height="340"  
allowfullscreen mozallowfullscreen="true" webkitallowfullscreen="true" allow="autoplay; fullscreen; xr-spatial-tracking" xr-spatial-tracking execution-while-out-of-viewport execution-while-not-rendered web-share src="https://sketchfab.com/models/e79a07b4d48e49009d8ade1df7abc109/embed?autostart=1&preload=1&transparent=1"> </iframe> 
</div>
</div>

<div class="text-xl leading-relaxed" style="position: absolute; bottom: 26px; width: 90%; right: 5%; direction: rtl; text-align: center; text-wrap: balance;">
  <p v-click style="margin: 0;">המנוע מסובב את הרוטור לכיוון אחד, ולכן הרוטור מסובב את המנוע, ואיתו את כל גוף המסוק, <b>לכיוון ההפוך</b></p>
  <p v-click style="margin: 0;">המדחף בזנב דוחף את הזנב לצד השני, ומבטל את הסיבוב הזה</p>
</div>

---

# פתרון: שני מדחפים יפעלו עם כיוון השעון ושניים נגד

<div style="position: absolute; left: 50%; transform: translateX(-50%); top: 130px;">
  <img src="/rotation-dirs.svg" width="400">
</div>

---

# איך נסובב את הרחפן סביב צירו?

<div style="position: absolute; left: 50%; transform: translateX(-50%); top: 50px;">
  <img src="/rotation-target.svg" width="700">
</div>

---

#  איך נסובב את הרחפן סביב צירו?

<div style="position: absolute; left: 50%; transform: translateX(-50%); top: 130px;">
  <img src="/rotation-dirs.svg" width="400">
</div>


<div v-motion
  :initial="{ y: 50, opacity: 0 }"
  :enter="{ y: 0, opacity: 1 }"
  style="position: absolute; left: 520px; top: 160px; font-size: 38px;"
>
  👇
</div>

<div v-motion
  :initial="{ y: 50, opacity: 0 }"
  :enter="{ y: 0, opacity: 1 }"
  style="position: absolute; left: 660px; top: 390px; font-size: 38px;"
>
  👆
</div>

<div v-motion
  :initial="{ y: 50, opacity: 0 }"
  :enter="{ y: 0, opacity: 1 }"
  style="position: absolute; left: 295px; top: 400px; font-size: 38px;"
>
👇
</div>

<div v-motion
  :initial="{ y: 50, opacity: 0 }"
  :enter="{ y: 0, opacity: 1 }"
  style="position: absolute; left: 395px; top: 180px; font-size: 38px;"
>
👆
</div>

<div v-motion
  :initial="{ y: 50, opacity: 0 }"
  :enter="{ y: 0, opacity: 1 }"
  style="position: absolute; left: 100px; top: 480px; font-size: 25px;"
>

נגביר את שני המדחפים המסתובבים בכיוון השעון ונחליש את שני האחרים

</div>

---

# נקודה למחשבה

<div class="flex flex-col items-center justify-center" style="direction: rtl;">
  <div v-click>
    <h2>הפרש המהירויות בין המנועים יוצר כוח</h2>
  </div>

  <div v-click class="my-8">
    <img src="/nadneda.svg" style="width: 350px;">
  </div>

  <div>
    <h2 v-click>האם הכוח פרופורציונאלי ל:</h2>
    <ul class="list-none">
      <p v-click>🤔 זווית?</p>
      <p v-click>🤔 מהירות שבה הזווית משתנה?</p>
      <div v-click>
        <span v-mark="{ at: 8, color: 'red', type: 'circle' }">
          🤔 תאוצה (קצב שינוי המהירות) של הזווית?
        </span>
      </div>
    </ul>
  </div>



</div>

<div v-click style="position: absolute; left: 85%; top: 60%; transform: translate(-50%, -50%); text-align: center;">
    <img src="https://upload.wikimedia.org/wikipedia/commons/3/39/GodfreyKneller-IsaacNewton-1689.jpg" 
          style="width: 200px;">
    <h2>סר אייזק ניוטון</h2>
</div>
  
---

# נקודה למחשבה: ניסוי

<div class="text-xl" style="direction: rtl; text-align: center; margin-top: -6px; margin-bottom: 8px;">
  הזיזו את המחוון. לאיזה גרף יש <b>בדיוק אותה צורה</b> כמו לכוח?
</div>

<TiltLab />

---

# החוק השני של ניוטון, גרסת הסיבוב

<div class="flex items-start justify-center gap-10" style="direction: rtl; margin-top: 30px;">

  <div class="newton-text text-xl leading-relaxed space-y-5" style="width: 560px;">

  הפרש הדחף $\Delta F$ בין שני צדי הרחפן, במרחק $d$ מהמרכז, יוצר <b>מומנט כוח</b>:


  $$
  \tau = \Delta F \cdot d
  $$

  <p v-click>והמומנט קובע את <b>התאוצה הזוויתית</b>, לא את הזווית עצמה!</p>
  <p v-click>המשמעות: גם כשהפרש הכוחות חוזר לאפס, הרחפן ממשיך להסתובב מכוח האינרציה</p>

  </div>

  <div class="analogy">

  | תנועה בקו ישר | תנועה סיבובית |
  | :---: | :---: |
  | מקום $x$ | זווית $\theta$ |
  | כוח $F$ | מומנט $\tau$ |
  | מסה $m$ | מומנט התמד $I$ |
  | $F = m\,a$ | $\tau = I\,\alpha$ |

  </div>

</div>

<div v-click class="text-xl" style="position: absolute; bottom: 40px; left: 6%; width: 88%; direction: rtl; text-align: center;">
  💡 בדיוק כמו ברכב: דוושת הגז קובעת את התאוצה, לא את המקום
</div>

<style>
.analogy table { font-size: 22px; margin-top: 10px; }
.analogy th, .analogy td { padding: 10px 18px !important; white-space: nowrap; }
.newton-text p { text-wrap: balance; }
.analogy tr:last-child td { color: #1e5fd9; font-weight: 700; }
</style>

---
clicks: 3
---

# איך הרחפן זז קדימה? מפרקים את הכוח

<div class="flex items-center justify-center gap-6" style="direction: rtl; margin-top: 10px;">

  <div class="text-xl leading-relaxed space-y-6" style="width: 470px;">

  כדי לזוז קדימה, הרחפן קודם כל <b>נוטה</b> קדימה, וכך גם כוח הדחף נוטה

  <p v-click="1">את הדחף מפרקים לרכיב אנכי ולרכיב אופקי:</p>

  <div v-click="2">

  $F\cos\theta = mg$ <span class="text-base opacity-70">(לא נופלים)</span><br>
  $F\sin\theta = ma$ <span class="text-base opacity-70">(מאיצים קדימה)</span><br>
  <span class="text-2xl" style="color:#c62828;">$a = g\tan\theta$</span>

  </div>

  <div v-click="3" class="text-lg space-y-1">
    <p>נטייה של 10° ← תאוצה של כ-1.7 מטר לשנייה בריבוע</p>
    <p>נטייה של 30° ← כ-5.7 מטר לשנייה בריבוע, וצריך <b>15% יותר דחף</b> כדי לא לאבד גובה</p>
  </div>

  </div>

  <ForceDiagram :angle="25" :step="$clicks" :scale="1.05" />

</div>

---

# מה אם הרחפן סוטה בכל הכיוונים בבת אחת? 😱

<div style="position: absolute; left: 50%; transform: translateX(-50%); top: 130px;">
  <img src="/fix-all-dirs.svg" width="800">
</div>

<div v-motion v-click
  :initial="{ y: 550, opacity: 0 }"
  :enter="{ y: 350, opacity: 1 }"
  style="font-size: 25px; text-align: center;"
>
  ננצל את דרגות החופש שלנו כדי לשלוט בכל כיוון בנפרד
</div>

--- 

# מגדירים משתנים

<div style="position: absolute; left: 50%; transform: translateX(-50%); top: 110px;">
  <img src="/variables.svg" width="400">
</div>


<div v-motion v-click
  :initial="{ y: 550, opacity: 0 }"
  :enter="{ y: 390, opacity: 1 }"
  style="font-size: 15px; text-align: center;"
>

  נסמן את מהירויות המנועים ב- 
  $v_1, v_2, v_3$ 
  ו-
  $v_4$.
  <br/>
  האפס יהיה המהירות שתשאיר את הרחפן במקום. מספר  שלילי משמעותו האטה וחיובי האצה.

</div>

---

# שלושה צירי סיבוב

<div class="flex justify-center gap-8" style="direction: rtl; margin-top: -6px;">
  <RotationAxis kind="pitch" />
  <RotationAxis v-click kind="roll" />
  <RotationAxis v-click kind="yaw" />
</div>

<div v-click class="text-lg" style="position: absolute; bottom: 20px; width: 88%; right: 6%; direction: rtl; text-align: center;">

  סביב כל ציר, הפרש דחף יוצר <b>מומנט</b> $\tau$, והמומנט קובע את התאוצה הזוויתית סביב אותו ציר

</div>

---

# משוואות תנועה

<div style="position: absolute; left: 20%; transform: translate(-50%, -50%); top: 49%;">
  <img src="/variables.svg" width="260">
</div>


<div style="position: absolute; left: 68%; top: 49%; transform: translate(-50%, -50%) scale(1.2);">

  $$
  \begin{aligned}
    \overbrace{(v_1 + v_2)}^{\text{אחוריים}} 
    - \overbrace{(v_3 + v_4)}^{\text{קדמיים}} &= \text{מומנט עלרוד} \\[.2cm]
    \overbrace{(v_2 + v_3)}^{\text{שמאליים}} - \overbrace{(v_1 + v_4)}^{\text{ימניים}} &= \text{מומנט גלגול} \\[.2cm]
    \overbrace{(v_1 + v_3)}^{\text{עם השעון}} - \overbrace{(v_2 + v_4)}^{\text{נגד השעון}} &= \text{מומנט סבסוב} \\[.2cm]
    \phantom{(}v_1 + v_2\phantom{)} + \phantom{(}v_3 + v_4\phantom{)} &= \text{דחף כולל}
  \end{aligned}
  $$
</div>

<div v-click class="text-sm opacity-80" style="position: absolute; bottom: 14px; width: 90%; right: 5%; direction: rtl; text-align: center; text-wrap: balance;">

  רגע, הדחף הוא $k\,\omega^2$ ולא ליניארי! אבל אנחנו מודדים את $v_i$ כשינוי קטן סביב מהירות הריחוף, ובשינוי קטן כל פונקציה נראית כמו קו ישר (זה בדיוק מה שהנגזרת אומרת). את הקבועים, כמו המרחק מהמרכז, הכנסנו לתוך היחידות

</div>

---

# מהפקודות למנועים: הופכים את המערכת

<div class="text-xl" style="direction: rtl; text-align: center; margin-top: 10px;">
  המחשב יודע מה הוא <b>רוצה</b> (מומנט עלרוד, גלגול וסבסוב, ודחף כולל) - וצריך לדעת כמה לתת לכל מנוע
</div>

<div style="position: absolute; left: 50%; top: 46%; transform: translate(-50%, -50%) scale(1.4);">

  $$
  \begin{aligned}
    v_1 &= \tfrac14\big(F_{\text{עליה}} + \tau_{\text{עלרוד}} - \tau_{\text{גלגול}} + \tau_{\text{סבסוב}}\big) \\[.15cm]
    v_2 &= \tfrac14\big(F_{\text{עליה}} + \tau_{\text{עלרוד}} + \tau_{\text{גלגול}} - \tau_{\text{סבסוב}}\big) \\[.15cm]
    v_3 &= \tfrac14\big(F_{\text{עליה}} - \tau_{\text{עלרוד}} + \tau_{\text{גלגול}} + \tau_{\text{סבסוב}}\big) \\[.15cm]
    v_4 &= \tfrac14\big(F_{\text{עליה}} - \tau_{\text{עלרוד}} - \tau_{\text{גלגול}} - \tau_{\text{סבסוב}}\big)
  \end{aligned}
  $$
</div>

<div class="text-base opacity-70" style="position: absolute; top: 68%; width: 100%; left: 0; direction: rtl; text-align: center;">

  $F_{\text{עליה}}$ = דחף כולל &nbsp;·&nbsp; $\tau_{\text{עלרוד}}$ = מומנט עלרוד &nbsp;·&nbsp; $\tau_{\text{גלגול}}$ = מומנט גלגול &nbsp;·&nbsp; $\tau_{\text{סבסוב}}$ = מומנט סבסוב

</div>

<div v-click class="text-lg" style="position: absolute; bottom: 40px; width: 88%; right: 6%; direction: rtl; text-align: center;">
  זה <b>הפתרון של מערכת המשוואות מהשקף הקודם</b>: פותרים אותה פעם אחת, מראש, ובזמן הטיסה רק מציבים בנוסחה
  <br>
  <b>השאלה הקשה באמת: מאיפה המחשב יודע כמה עלרוד וכמה גלגול צריך?</b>
</div>

---

# מעגל משוב סגור

<div style="position: absolute; left: 50%; top: 40%; transform: translate(-50%, -50%) scale(2.5);">

```mermaid
flowchart LR
    classDef sensor fill:#e1f5fe
    classDef rotor fill:#ffecb3
    classDef drone fill:#f8bbd0
    classDef ctrl fill:#dcedc8
    classDef dist fill:#eeeeee

  T([זווית רצויה]) --> E((השוואה))
    E -->|שגיאה| C[בקר PID]:::ctrl
    C -->|פקודות| M[4 מנועים]:::rotor
    M -->|מומנטים| P[הרחפן]:::drone
    W[רוח והפרעות]:::dist -.-> P
    P -->|זווית בפועל| S[חיישנים]:::sensor
    S -->|זווית נמדדת| E
```
</div>

<div class="text-xl leading-relaxed" style="position: absolute; bottom: 45px; width: 88%; right: 6%; direction: rtl; text-align: right;">
  <p v-click><b>מעגל פתוח:</b> "תפעיל את המנוע השמאלי חזק יותר למשך חצי שנייה" - ומקווים לטוב</p>
  <p v-click><b>מעגל סגור:</b> מודדים ← משווים ליעד ← מתקנים ← מודדים שוב... מאות פעמים בשנייה</p>
  <p v-click>זה בדיוק מה שהופך את הרחפן ל<b>רובוט</b>: הוא מגיב למה שקורה בפועל</p>
</div>

---

# החיישנים: איך הרחפן יודע מה הזווית שלו?

<div class="flex items-center justify-center gap-10" style="direction: rtl; margin-top: 10px;">

  <div class="text-lg leading-relaxed space-y-4" style="width: 600px;">
    <p v-click>⚖️ <b>מד תאוצה</b> - מסה זעירה על קפיץ בתוך השבב. לפי חוק הוק, ההתארכות של הקפיץ מגלה את התאוצה. כשהרחפן במנוחה הוא מודד את כוח הכובד, וכך יודע איפה "למטה"</p>
    <p v-click>🌀 <b>ג'ירוסקופ</b> - מסה זעירה שרוטטת כל הזמן. כשהשבב מסתובב, כוח קוריוליס מסיט אותה הצידה, וכך נמדדת מהירות הסיבוב</p>
    <p v-click>🌡️ <b>ברומטר</b> - לחץ האוויר יורד ככל שעולים, וכך נמדד הגובה. <b>GPS</b> מודד את המיקום</p>
    <p v-click>🤝 הג'ירוסקופ מהיר אבל "נסחף" עם הזמן, ומד התאוצה לא נסחף אבל רועש מהרעידות של המנועים. המחשב משלב את שניהם</p>
  </div>

  <div class="text-center" style="width: 260px;">
    <img src="/apollo-imu.jpg" style="width: 260px; border-radius: 8px;">
    <p class="text-sm opacity-80">יחידת החיישנים של חללית אפולו (שנות ה-60). היום כל זה נכנס לשבב של כמה מילימטרים, שנמצא גם בטלפון שלכם</p>
  </div>

</div>

---

# בקר P: תיקון פרופורציונלי

<div class="flex items-center justify-center gap-8" style="direction: rtl; margin-top: 20px;">

  <div class="text-xl leading-relaxed space-y-5" style="width: 380px;">

  הרעיון הפשוט ביותר: ככל שהשגיאה גדולה יותר, כך מתקנים חזק יותר


  $$
  \tau = -K_p\,\theta
  $$

  <div v-click>

  זה בדיוק <b>חוק הוק</b> של קפיץ: $F = -kx$

  </div>
  <div v-click>

  ולכן $I\,\ddot\theta = -K_p\,\theta$ היא משוואה של <b>תנודה הרמונית</b>, עם תדירות זוויתית $\omega = \sqrt{K_p / I}$

  </div>

  <p v-click style="color:#c62828;">הרחפן מתנדנד לנצח! 😵‍💫</p>

  </div>

  <ResponsePlot preset="p" />

</div>

---
clicks: 3
---

# בקר D: בולם זעזועים

<div class="flex items-center justify-center gap-8" style="direction: rtl; margin-top: 20px;">

  <div class="text-xl leading-relaxed space-y-5" style="width: 380px;">

  מוסיפים תיקון שתלוי ב<b>מהירות</b> הסיבוב, כמו חיכוך או בולם זעזועים במכונית:


  $$
  \tau = -K_p\,\theta - K_d\,\dot\theta
  $$

  <p v-click="1">ריסון חלש ← עדיין מתנדנד, אבל דועך</p>
  <p v-click="2">ריסון קריטי ← חוזר הכי מהר, בלי לעבור את היעד</p>
  <p v-click="3">ריסון יתר ← איטי, "כמו לזוז בתוך דבש"</p>

  </div>

  <ResponsePlot preset="d" :show="$clicks" />

</div>

---
clicks: 3
---

# בקר I: הזיכרון

<div class="flex items-center justify-center gap-8" style="direction: rtl; margin-top: 20px;">

  <div class="text-xl leading-relaxed space-y-5" style="width: 380px;">

  נניח שנושבת <b>רוח קבועה</b>, או שהסוללה מותקנת קצת עקום

  <div v-click="1">

  בקר PD מגיע לשיווי משקל שבו "הקפיץ" מאזן את הרוח, ונשארת שגיאה קבועה: $\theta = \tau_{\text{רוח}}/K_p$

  </div>
  <div v-click="2">

  הפתרון: <b>לצבור</b> את השגיאה לאורך זמן, כלומר אינטגרל!


  $$
  \tau = -K_p\,\theta - K_d\,\dot\theta - K_i\!\int \theta\, dt
  $$

  </div>

  <p v-click="3">כל עוד יש שגיאה, האינטגרל ממשיך לגדול, עד שהוא מבטל את הרוח לגמרי</p>

  </div>

  <ResponsePlot preset="i" :show="$clicks >= 2 ? 2 : 1" />

</div>

---

# בקר PID: עבר, הווה ועתיד

<div style="position: absolute; left: 50%; top: 40%; transform: translate(-50%, -50%) scale(1.9);">

  $$
  u(t) = \textcolor{#1e5fd9}{\underbrace{K_p\, e(t)}_{\vphantom{Ag}\text{הווה}}}
       + \textcolor{#2e7d32}{\underbrace{K_i \int_0^t e\,dt}_{\vphantom{Ag}\text{עבר}}}
       + \textcolor{#8e24aa}{\underbrace{K_d\, \frac{de}{dt}}_{\vphantom{Ag}\text{עתיד}}}
  $$
</div>

<div class="text-xl leading-relaxed space-y-3" style="position: absolute; bottom: 60px; width: 88%; right: 6%; direction: rtl; text-align: right;">
  <p v-click><b style="color:#1e5fd9">P</b> - כמה רחוק אני מהיעד עכשיו?</p>
  <p v-click><b style="color:#2e7d32">I</b> - כמה זמן אני כבר רחוק מהיעד?</p>
  <p v-click><b style="color:#8e24aa">D</b> - לאן אני הולך, ובאיזו מהירות?</p>
  <p v-click>🎓 נגזרת ואינטגרל, בדיוק מה שלומדים בכיתה י"ב, רצים בתוך כל רחפן מאות פעמים בשנייה</p>
</div>

---

# נסו בעצמכם 🎮

<div style="margin-top: -6px;">
  <PidSimulator :kp="10" :ki="0" :kd="0" />
</div>

<div class="text-sm opacity-80" style="position: absolute; bottom: 14px; width: 90%; right: 5%; direction: rtl; text-align: center;">
  מה קורה כש-P גדול מאוד? כש-D גדול מאוד? מה קורה עם רוח קבועה, עם I ובלעדיו?
</div>

---

# מעגלים בתוך מעגלים

<div class="text-xl" style="direction: rtl; text-align: center; margin-top: 6px;">
  כל לולאה נותנת יעד ללולאה שבתוכה
</div>

<div class="cascade" style="direction: rtl; margin-top: 40px;">
  <div class="box" v-click>📍 <b>מיקום</b><br><span>"אני צריך להגיע לנקודה הבאה במופע"</span></div>
  <div class="arrow" v-click="1">←</div>
  <div class="box" v-click>🚀 <b>מהירות</b><br><span>"צריך להאיץ ימינה"</span></div>
  <div class="arrow" v-click="2">←</div>
  <div class="box" v-click>📐 <b>זווית</b><br><span>"צריך לנטות ימינה"</span></div>
  <div class="arrow" v-click="3">←</div>
  <div class="box" v-click>🌀 <b>קצב סיבוב</b><br><span>"צריך להסתובב ימינה"</span></div>
  <div class="arrow" v-click="4">←</div>
  <div class="box motors" v-click>⚙️ <b>מנועים</b><br><span>"להגביר את השמאליים"</span></div>
</div>

<div v-click class="text-lg" style="direction: rtl; text-align: center; margin-top: 40px;">
  הלולאות הפנימיות מהירות מאוד (אלפי פעמים בשנייה), והחיצוניות איטיות יותר (עשרות פעמים בשנייה)
</div>

<style>
.cascade { display: flex; align-items: center; justify-content: center; gap: 10px; }
.cascade .box { background: #f1f1dd; border-radius: 10px; padding: 12px 14px; text-align: center; font-size: 19px; width: 150px; }
.cascade .box span { font-size: 14px; opacity: 0.85; }
.cascade .box.motors { background: #ffecb3; }
.cascade .arrow { font-size: 28px; color: #888; }
</style>

---

# כתפי ענקים
<br>

<div class="grid grid-cols-3 gap-1">

<div>
  <div v-click>
    <h2 style="text-align: center;">ג'יימס וואט<br>1788</h2>
    <img src="/centrifugal-governor.png" style="width: 250px; height: 240px; object-fit: contain;">
    <p style="text-align: center; width:250px">הווסת הצנטריפוגלי: מעגל משוב מכני ששמר על מהירות קבועה של מנוע הקיטור</p>
  </div>
</div>

<div>
  <div v-click>
    <h2 style="text-align: center;">ג'יימס קלרק מקסוול<br>1868</h2>
    <img src="/maxwell.jpg" style="width: 250px; height: 240px; object-fit: cover;">
    <p style="text-align: center; width:250px">המאמר "על ווסתים": הניתוח המתמטי הראשון של יציבות במעגל משוב</p>
  </div>
</div>

<div>
  <div v-click>
    <h2 style="text-align: center;">ניקולאס מינורסקי<br>1922</h2>
    <img src="/minorsky.jpg" style="width: 250px; height: 240px; object-fit: cover;">
    <p style="text-align: center; width:250px">ניסח את בקר ה-PID כדי לנווט ספינות באופן אוטומטי</p>
  </div>
</div>

</div>

---

# סיכום

<br>

## רובוט הוא מכונה שמגיבה למציאות: מודדת, משווה ומתקנת
  #### זה מעגל המשוב הסגור, וזה מה שמבדיל רובוט ממכונה שרק מבצעת תוכנית

<br>

## רחפן הוא שיעור בפיזיקה
  #### המדחף דוחף אוויר למטה והאוויר דוחף אותו למעלה (החוק השלישי של ניוטון)
  #### הפרש הדחף יוצר מומנט, והמומנט קובע את התאוצה הזוויתית ($\tau = I\alpha$)
  #### הטיית הדחף יוצרת תנועה קדימה ($a = g\tan\theta$)

<br>

## בקר PID: קפיץ, בולם זעזועים וזיכרון
  #### נגזרת ואינטגרל מכיתה י"ב מייצבים כל רחפן, רכב אוטונומי וטייס אוטומטי

<div style="position: absolute; left: 40px; top: 270px; text-align: center;">
    <img src="/math-is-fun.webp" width="250">
</div>

---

# הוכחות אפס מידע


*  אני רוצה להוכיח למוכר שאני בעלים של כרטיס האשראי שלי,
  
*   אני לא רוצה לתת לו את המספר המלא של הכרטיס. 
  
* מוכר המקבל את המספר המלא, יכול להשתמש בו כדי לבצע רכישות נוספות או להעביר את המידע לאחרים.

* לכן, אני רוצה להוכיח למוכר שאני בעלים של הכרטיס בלי לתת לו מידע על המספר שלי. 
<br>
<br>
<br>
<br>
<br>
<br>
<br>
<br>
<br>


<div style="position: absolute; left: 440px; top: 280px; text-align: center;">
    <img src="/creditcard.png" width="170">
</div>

* זהו עקרון של הוכחת אפס מידע - ניתן להוכיח שאני יודע משהו בלי לחשוף את המידע המלא.

* זאת עוד דוגמה לשימוש במתמטיקה כדי לאפשר עולם טוב ובטוח יותר

---

# הוכחת אפס מידע לחידת סודוקו

<div style="position: absolute; left: 50%; top: 45%; transform: translate(-50%, -50%);">
  <iframe width="560" height="315" src="https://www.youtube.com/embed/FfeXX6OLq8w?si=FE1ixnFy6EqWiIYE&clip=UgkxNeeN3Ngg2GFTEXavx9nYkQnf5HHinvdA&clipt=EITyBhirzQg&rel=0" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
</div>

<div v-motion
  :initial="{ y: 50, opacity: 0 }"
  :enter="{ y: 0, opacity: 1 }"
  style="position: absolute; left: 20%; bottom: 30px; transform: translateX(-100px); font-size: 30px; text-align: center;"
>
  איך פגי תוכיח לויקטור שהיא יודעת איך לפתור חידת הסודוקו בלי לגלות לו מידע על הפתרון?
</div>
---

# פתרון


<div style="position: absolute; left: 50%; top: 50%; transform: translate(-50%, -50%); text-align: center;">
    <iframe width="560" height="315" 
    src="https://www.youtube.com/embed/FfeXX6OLq8w?si=ar12VxykopFDHcrU&amp;clip=UgkxIb59bI7mV-QV_nIHRG9ad5vePNLmgR9f&amp;clipt=EPi6CRjYjw0&amp;rel=0" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
</div>