# ApexLauncher, an open-source Minecraft launcher for Windows

لانشر ماين كرافت شخصي: مكتبة مودات، بروفايلات، وضع تركيز، وتشغيل بحساب أوفلاين أو بحساب مايكروسوفت.
A personal Minecraft launcher: mod library, profiles, focus mode, offline accounts and Microsoft sign-in.

---

## عربي

### بيعمل إيه
- ينزّل أي نسخة ماين كرافت من السيرفر الرسمي ويشغّلها.
- مكتبة مودات/شيدرز/مود باكات/ريسورس باكات من Modrinth، مفلترة على نسخة البروفايل واللودر قبل ما تتبعت (مفيش مود غير متوافق في القايمة).
- بروفايلات (نسخة + لودر + رام)، ولو مفيش بروفايل وقت التنزيل بيعمل واحد لوحده ويكمّل.
- مودات أداء تلقائية على فابريك (Sodium, Lithium, FerriteCore, Krypton).
- وضع تركيز: يقفل البرامج التقيلة اللي تختارها قبل اللعب ويرجّعها بعده.
- دخول مايكروسوفت بطريقة device code (مفيش باسورد بيعدي من البرنامج).

### التسطيب
1. نزّل `ApexLauncher-Setup.exe` وشغّله. بيتسطّب في `%LOCALAPPDATA%\ApexLauncher` (من غير صلاحيات أدمن).
2. بيعمل اختصار على الديسكتوب وفي قائمة ابدأ.
3. محتاج اتصال إنترنت أول مرة عشان ينزّل جافا 21 والنسخة.

### التحذير اللي بيظهر معناه إيه
الملف **مش موقّع رقمياً** (شهادة التوقيع بتتكلف فلوس سنوياً)، فـ Windows SmartScreen والمتصفح بيحذّروا من أي exe جديد مش موقّع. التحذير معناه «مش عارفين مين عمل الملف»، مش إن فيه فيروس.
- بصمة SHA-256 لكل نسخة تحت. تأكد منها قبل التشغيل: في PowerShell اكتب
  `Get-FileHash .\ApexLauncher-Setup.exe -Algorithm SHA256`
- لو البصمة مطابقة، الملف هو اللي خرج من هنا بالظبط.
- تقدر كمان ترفعه على virustotal.com وتشوف نتيجة كل محركات الحماية.

### إزاي تمسحه
- شغّل `Uninstall.bat` من `%LOCALAPPDATA%\ApexLauncher`، أو
- امسح فولدر `%LOCALAPPDATA%\ApexLauncher` والاختصارات يدوياً. مفيش أي حاجة بتتسجل في الريجستري.

### بصمات النسخ (SHA-256)
| النسخة | SHA-256 |
| --- | --- |
| 0.34 | `0d86906d8fed9e8145c75c070cc8e2c76808a1129535006ca992e274309fa006` |
| 0.21 | `5a86b4b2aef06dbc05ad8491fa190504224b2efbba5474803508a922151c3da0` |
| 0.20 | `4c4658ebac96ea08a090bab70ef18007eec027072b38228ee9202411fcd68efe` |
| 0.19 | `a83322d95145d71b2aec4426fd04a24b99fc6e643e725e7b014960a468622059` |

---

## English

### What it does
- Downloads any Minecraft version from the official servers and launches it.
- Mod / shader / modpack / resource-pack library from Modrinth, filtered by the profile's version and loader **at request time**, so incompatible items never appear.
- Profiles (version + loader + memory). If no profile exists when you download something, one is created automatically and the download carries on.
- Automatic performance mods on Fabric (Sodium, Lithium, FerriteCore, Krypton).
- Focus mode: closes the heavy apps you pick before playing and reopens them afterwards.
- Microsoft sign-in through the device-code flow (no password ever passes through the app).

### Install
1. Run `ApexLauncher-Setup.exe`. It installs per-user into `%LOCALAPPDATA%\ApexLauncher`, no admin rights.
2. It creates a desktop shortcut and a Start-menu entry.
3. First run needs internet: it fetches Java 21 and the game version.

### What the security warning means
The binary is **not code-signed** (a signing certificate costs money every year), so Windows SmartScreen and browsers warn about any new unsigned exe. The warning means "we don't know who built this", not "this contains a virus".
- Every release has a SHA-256 below. Check it before running:
  `Get-FileHash .\ApexLauncher-Setup.exe -Algorithm SHA256`
- If the hash matches, the file is byte-for-byte the one built here.
- You can also upload it to virustotal.com and read the engine results yourself.

### Uninstall
- Run `Uninstall.bat` in `%LOCALAPPDATA%\ApexLauncher`, or
- delete that folder and the shortcuts. Nothing is written to the registry.

### Release hashes (SHA-256)
| Version | SHA-256 |
| --- | --- |
| 0.34 | `0d86906d8fed9e8145c75c070cc8e2c76808a1129535006ca992e274309fa006` |
| 0.21 | `5a86b4b2aef06dbc05ad8491fa190504224b2efbba5474803508a922151c3da0` |
| 0.20 | `4c4658ebac96ea08a090bab70ef18007eec027072b38228ee9202411fcd68efe` |
| 0.19 | `a83322d95145d71b2aec4426fd04a24b99fc6e643e725e7b014960a468622059` |

### Source layout
```
src/apex/     the launcher (Java 17, Swing, no third-party runtime deps beyond image decoding)
installer/    the Windows setup program (C, Win32, embedded jar + icon)
native/       ApexHelper.exe source: process list / priority / kill without a console window
tools/        icon generator and the build script
```

### Honest limits
- The build is unsigned, so SmartScreen will keep warning until a certificate is used.
- The launcher itself was developed and rendered on Linux; the Windows installer, shortcuts and JVM fetch are verified from the code and PE headers, and are exercised on Windows by the person running it.
