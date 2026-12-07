import type { Chapter } from "@/types/book";

/**
 * Saytda o'qish (Reader) uchun to'liq matnlar — NAMUNAVIY kontent.
 * Kalit — kitob `slug`i. Backend ulanganda matn API/DB yoki EPUB fayldan olinadi.
 */
export const mockBookContents: Record<string, Chapter[]> = {
  /* ================================================================== */
  "dasturlash-asoslari-python": [
    {
      id: "sozboshi",
      title: "So‘zboshi",
      blocks: [
        {
          type: "paragraph",
          text: "Ushbu qo‘llanma dasturlash bilan endi tanishayotgan talabalar uchun yozildi. Bu yerda biror tilning barcha imkoniyatlarini yod olish emas, balki muammoni qismlarga bo‘lish, har bir qismni aniq ko‘rsatmalar ketma-ketligi bilan ifodalash va natijani tekshirish ko‘nikmasini shakllantirish maqsad qilingan.",
        },
        {
          type: "paragraph",
          text: "Misollar uchun Python tili tanlandi. Uning sintaksisi sodda va o‘qishga qulay, kodning ko‘rinishi deyarli oddiy ingliz tilidagi gapga o‘xshaydi. Shu bilan birga Python ilm-fan, ma’lumotlar tahlili, veb-ishlab chiqish va avtomatlashtirishda keng qo‘llaniladi — ya’ni bu yerda o‘rgangan bilimingiz kelajakda ham kerak bo‘ladi.",
        },
        {
          type: "paragraph",
          text: "Har bir bob nazariy qism, kod misollari va mustaqil ish uchun savollardan iborat. Misollarni shunchaki o‘qib chiqmang: ularni kompyuteringizda yozib ko‘ring, o‘zgartiring, ataylab xato qilib, dastur qanday javob berishini kuzating. Dasturlash — amaliyot orqali o‘rganiladigan hunar.",
        },
        {
          type: "quote",
          text: "Dastur avvalo odamlar o‘qishi uchun yoziladi, kompyuter uni bajarishi esa shunchaki qo‘shimcha natija.",
          cite: "Dasturchilar orasida mashhur tamoyil",
        },
      ],
    },
    {
      id: "dasturlash-nima",
      title: "1-bob. Dasturlash nima?",
      blocks: [
        {
          type: "paragraph",
          text: "Kompyuter juda tez, lekin o‘z-o‘zidan hech narsa qila olmaydigan qurilma. U faqat aniq va bir ma’noli buyruqlarni bajaradi. Dastur — ana shunday buyruqlarning tartiblangan to‘plami, dasturlash esa bu buyruqlarni kompyuter tushunadigan tilda yozish jarayonidir.",
        },
        {
          type: "paragraph",
          text: "Kundalik hayotda biz ham algoritmlarga amal qilamiz. Choy damlash retsepti, uydan universitetgacha bo‘lgan yo‘l yoki imtihonga tayyorgarlik rejasi — bularning barchasi ma’lum maqsadga olib boruvchi qadamlar ketma-ketligi. Farqi shundaki, odam noaniq ko‘rsatmani ham taxmin bilan to‘ldira oladi, kompyuter esa yo‘q.",
        },
        { type: "heading", text: "Algoritm va uning xossalari" },
        {
          type: "paragraph",
          text: "Algoritm — masalani yechish uchun bajariladigan aniq amallar ketma-ketligi. Yaxshi algoritm quyidagi xossalarga ega bo‘lishi kerak:",
        },
        {
          type: "list",
          items: [
            "Aniqlik — har bir qadam bir xil tushuniladi va ikki xil talqin qilinmaydi.",
            "Diskretlik — algoritm alohida, ketma-ket bajariladigan qadamlardan iborat.",
            "Natijaviylik — chekli sondagi qadamdan so‘ng natijaga erishiladi.",
            "Ommaviylik — algoritm bitta emas, shu turdagi barcha masalalar uchun ishlaydi.",
          ],
        },
        {
          type: "paragraph",
          text: "Masalan, ikki sonning kattasini topish algoritmini olaylik: birinchi sonni o‘qi; ikkinchi sonni o‘qi; agar birinchisi ikkinchisidan katta bo‘lsa, birinchisini chiqar, aks holda ikkinchisini chiqar. Bu ko‘rsatmalar har qanday ikki son uchun to‘g‘ri ishlaydi.",
        },
        { type: "heading", text: "Birinchi dastur" },
        {
          type: "paragraph",
          text: "An’anaga ko‘ra, yangi tilni o‘rganish ekranga salomlashuv matnini chiqarishdan boshlanadi. Python’da bu bitta qatordan iborat:",
        },
        { type: "code", text: 'print("Assalomu alaykum, Profi University!")' },
        {
          type: "paragraph",
          text: "Bu yerda print — tayyor funksiya, qavs ichidagi matn esa unga uzatilayotgan qiymat. Qo‘shtirnoq ichidagi har qanday belgilar ketma-ketligi satr (string) deb ataladi. Dasturni ishga tushirganingizda kompyuter matnni aynan qanday yozilgan bo‘lsa, shunday chiqaradi.",
        },
        {
          type: "paragraph",
          text: "Endi foydalanuvchidan ma’lumot so‘raydigan dastur yozamiz. Buning uchun input funksiyasidan foydalaniladi:",
        },
        {
          type: "code",
          text: 'ism = input("Ismingiz nima? ")\nprint("Xush kelibsiz,", ism)',
        },
        { type: "heading", text: "Mustaqil ish uchun savollar" },
        {
          type: "list",
          items: [
            "Kundalik hayotingizdagi bitta jarayonni algoritm ko‘rinishida yozing.",
            "Nima uchun kompyuterga beriladigan ko‘rsatmalar bir ma’noli bo‘lishi shart?",
            "Foydalanuvchining ismi va tug‘ilgan yilini so‘rab, ularni bitta gapda chiqaradigan dastur yozing.",
          ],
        },
      ],
    },
    {
      id: "ozgaruvchilar",
      title: "2-bob. O‘zgaruvchilar va ma’lumot turlari",
      blocks: [
        {
          type: "paragraph",
          text: "Dastur ishlashi davomida ma’lumotlarni eslab qolishi kerak: foydalanuvchi kiritgan son, hisoblash natijasi yoki fayldan o‘qilgan matn. Buning uchun o‘zgaruvchilar ishlatiladi. O‘zgaruvchini qiymat yozib qo‘yilgan nomli quti deb tasavvur qilish mumkin.",
        },
        {
          type: "code",
          text: 'kurs = 1\nfakultet = "Axborot texnologiyalari"\no_rtacha_baho = 4.6\nstipendiya_oladi = True',
        },
        {
          type: "paragraph",
          text: "Python’da o‘zgaruvchi e’lon qilish uchun alohida kalit so‘z kerak emas: nom yoziladi, tenglik belgisi qo‘yiladi va qiymat beriladi. Tenglik belgisi bu yerda matematikadagi tenglikni emas, balki «o‘ng tomondagi qiymatni chap tomondagi nomga bog‘la» degan buyruqni bildiradi.",
        },
        { type: "heading", text: "Asosiy ma’lumot turlari" },
        {
          type: "list",
          items: [
            "int — butun sonlar: 7, -15, 2024.",
            "float — kasr sonlar: 3.14, 0.5, -2.75.",
            "str — satrlar, ya’ni matn: \"Toshkent\", \"Python\".",
            "bool — mantiqiy qiymatlar: True (rost) yoki False (yolg‘on).",
          ],
        },
        {
          type: "paragraph",
          text: "O‘zgaruvchining turini type funksiyasi yordamida bilish mumkin. Turlar muhim, chunki ular qaysi amallarni bajarish mumkinligini belgilaydi: sonlarni qo‘shish mumkin, satrlarni esa birlashtirish (ulash) mumkin.",
        },
        {
          type: "code",
          text: 'print(10 + 5)        # 15\nprint("10" + "5")    # 105\nprint(type(4.6))     # <class \'float\'>',
        },
        { type: "heading", text: "Turlarni o‘zgartirish" },
        {
          type: "paragraph",
          text: "input funksiyasi har doim satr qaytaradi. Agar foydalanuvchi son kiritsa ham, u matn sifatida saqlanadi. Shuning uchun hisoblashdan oldin qiymatni kerakli turga o‘tkazish lozim:",
        },
        {
          type: "code",
          text: 'yil = int(input("Tug‘ilgan yilingiz: "))\nyosh = 2026 - yil\nprint("Siz", yosh, "yoshdasiz")',
        },
        {
          type: "paragraph",
          text: "Agar foydalanuvchi son o‘rniga harf kiritsa, int funksiyasi xatolik beradi. Xatoliklarni qayta ishlashni keyingi kurslarda o‘rganamiz; hozircha esa dastur aynan nimani kutayotganini foydalanuvchiga aniq yozib qo‘yish yaxshi odat ekanini yodda tuting.",
        },
        { type: "heading", text: "Nomlash qoidalari" },
        {
          type: "paragraph",
          text: "O‘zgaruvchi nomi harf yoki pastki chiziq bilan boshlanadi, unda bo‘sh joy bo‘lmaydi. Nom ma’noli bo‘lishi kerak: x yoki a o‘rniga talaba_soni, umumiy_narx kabi nomlar kodni o‘qishni ancha osonlashtiradi. Python’da so‘zlarni pastki chiziq bilan ajratish qabul qilingan.",
        },
      ],
    },
    {
      id: "shartlar-sikllar",
      title: "3-bob. Shartlar va sikllar",
      blocks: [
        {
          type: "paragraph",
          text: "Hozirgacha yozgan dasturlarimiz buyruqlarni yuqoridan pastga qarab birma-bir bajardi. Haqiqiy masalalarda esa dastur vaziyatga qarab qaror qabul qilishi yoki bir amalni ko‘p marta takrorlashi kerak bo‘ladi. Buning uchun shart va sikl operatorlari mavjud.",
        },
        { type: "heading", text: "if, elif, else" },
        {
          type: "paragraph",
          text: "Shart operatori mantiqiy ifodani tekshiradi va u rost bo‘lsa, tegishli kod blokini bajaradi. Python’da blok chegarasi qavslar bilan emas, satr boshidagi bo‘sh joy (odatda to‘rtta probel) bilan belgilanadi.",
        },
        {
          type: "code",
          text: 'ball = int(input("Ballingiz: "))\n\nif ball >= 86:\n    print("A’lo")\nelif ball >= 71:\n    print("Yaxshi")\nelif ball >= 56:\n    print("Qoniqarli")\nelse:\n    print("Qayta topshirish kerak")',
        },
        {
          type: "paragraph",
          text: "Shartlar yuqoridan pastga qarab tekshiriladi va birinchi rost chiqqan shartning bloki bajariladi. Shuning uchun shartlar tartibi muhim: agar birinchi navbatda ball >= 56 ni tekshirsak, 90 ball olgan talaba ham «Qoniqarli» bahosini olib qo‘yardi.",
        },
        { type: "heading", text: "for sikli" },
        {
          type: "paragraph",
          text: "for sikli ketma-ketlikdagi har bir element uchun bir xil amalni bajaradi. range funksiyasi sonlar ketma-ketligini hosil qiladi:",
        },
        {
          type: "code",
          text: "for i in range(1, 6):\n    print(i, \"ning kvadrati:\", i * i)",
        },
        { type: "heading", text: "while sikli" },
        {
          type: "paragraph",
          text: "while sikli shart rost bo‘lgan muddatda ishlaydi. U takrorlanishlar soni oldindan noma’lum bo‘lgan holatlarda qulay — masalan, foydalanuvchi to‘g‘ri parol kiritmaguncha so‘rab turish.",
        },
        {
          type: "code",
          text: 'parol = ""\nwhile parol != "profi2026":\n    parol = input("Parolni kiriting: ")\nprint("Xush kelibsiz!")',
        },
        {
          type: "paragraph",
          text: "Sikl bilan ishlaganda uning albatta tugashiga ishonch hosil qiling. Agar shart hech qachon yolg‘onga aylanmasa, dastur cheksiz siklga tushib qoladi va to‘xtamaydi.",
        },
        { type: "heading", text: "Mustaqil ish uchun savollar" },
        {
          type: "list",
          items: [
            "1 dan 100 gacha bo‘lgan juft sonlar yig‘indisini hisoblang.",
            "Foydalanuvchi kiritgan sonning tub yoki tub emasligini aniqlang.",
            "Ko‘paytirish jadvalini ekranga chiqaradigan dastur yozing.",
          ],
        },
      ],
    },
    {
      id: "funksiyalar",
      title: "4-bob. Funksiyalar",
      blocks: [
        {
          type: "paragraph",
          text: "Dastur kattalashgani sari unda bir xil kod bo‘laklari takrorlana boshlaydi. Funksiya — nom berilgan va kerakli joyda qayta chaqirish mumkin bo‘lgan kod bloki. Funksiyalar dasturni mantiqiy qismlarga ajratadi, uni tushunish, tekshirish va o‘zgartirishni osonlashtiradi.",
        },
        {
          type: "code",
          text: "def ortacha(baholar):\n    return sum(baholar) / len(baholar)\n\nnatija = ortacha([5, 4, 5, 3])\nprint(\"O‘rtacha baho:\", natija)",
        },
        {
          type: "paragraph",
          text: "Funksiya def kalit so‘zi bilan e’lon qilinadi. Qavs ichidagi nomlar parametrlar deyiladi — ular funksiyaga tashqaridan beriladigan qiymatlarni qabul qiladi. return operatori natijani funksiyani chaqirgan joyga qaytaradi.",
        },
        { type: "heading", text: "Yaxshi funksiyaning belgilari" },
        {
          type: "list",
          items: [
            "Bitta vazifani bajaradi va nomi shu vazifani aniq ifodalaydi.",
            "Qisqa — odatda ekranning bir qismiga sig‘adi.",
            "Natijani ekranga chiqarish o‘rniga qaytaradi, shunda uni boshqa joyda ham ishlatish mumkin.",
            "Tashqi o‘zgaruvchilarga emas, parametrlarga tayanadi.",
          ],
        },
        { type: "heading", text: "Standart qiymatli parametrlar" },
        {
          type: "paragraph",
          text: "Parametrga standart qiymat berish mumkin. Bunda funksiyani chaqirishda shu parametr ko‘rsatilmasa, standart qiymat ishlatiladi:",
        },
        {
          type: "code",
          text: 'def salomlash(ism, til="uz"):\n    if til == "en":\n        return f"Hello, {ism}!"\n    return f"Salom, {ism}!"\n\nprint(salomlash("Aziza"))\nprint(salomlash("John", til="en"))',
        },
        {
          type: "paragraph",
          text: "Bu misolda f-satrlardan ham foydalandik: qo‘shtirnoq oldidagi f harfi satr ichida jingalak qavslarga o‘zgaruvchi qiymatini qo‘yish imkonini beradi. Bu matnni yig‘ishning eng qulay va o‘qilishi oson usuli.",
        },
      ],
    },
    {
      id: "royxatlar",
      title: "5-bob. Ro‘yxatlar va lug‘atlar",
      blocks: [
        {
          type: "paragraph",
          text: "Ko‘pincha bitta qiymat emas, qiymatlar to‘plami bilan ishlashga to‘g‘ri keladi: guruhdagi talabalar ro‘yxati, oylik harorat ko‘rsatkichlari yoki kitoblar katalogi. Python’da buning uchun ro‘yxat (list) va lug‘at (dict) tuzilmalari mavjud.",
        },
        { type: "heading", text: "Ro‘yxatlar" },
        {
          type: "code",
          text: 'talabalar = ["Aziza", "Bobur", "Dilnoza"]\ntalabalar.append("Jamshid")\nprint(talabalar[0])      # Aziza\nprint(len(talabalar))    # 4',
        },
        {
          type: "paragraph",
          text: "Ro‘yxat elementlari tartiblangan va ularga indeks orqali murojaat qilinadi. Indekslash noldan boshlanadi: birinchi element — talabalar[0], ikkinchisi — talabalar[1]. append metodi ro‘yxat oxiriga yangi element qo‘shadi.",
        },
        { type: "heading", text: "Lug‘atlar" },
        {
          type: "paragraph",
          text: "Lug‘at «kalit — qiymat» juftliklarini saqlaydi. Agar ro‘yxatda elementni tartib raqami bo‘yicha topsak, lug‘atda uni ma’noli kalit bo‘yicha topamiz:",
        },
        {
          type: "code",
          text: 'kitob = {\n    "nomi": "Dasturlash asoslari",\n    "muallif": "Jasur Karimov",\n    "yil": 2024,\n}\nprint(kitob["muallif"])\nkitob["sahifalar"] = 212',
        },
        {
          type: "paragraph",
          text: "Aslida siz hozir o‘qiyotgan elektron kutubxona ham shunga o‘xshash tuzilmalar ustiga qurilgan: har bir kitob — kalitlari nomi, muallifi, yili va boshqa ma’lumotlardan iborat yozuv, katalog esa ana shunday yozuvlarning ro‘yxati.",
        },
        { type: "heading", text: "Ro‘yxat ustida sikl" },
        {
          type: "code",
          text: 'baholar = {"Aziza": 92, "Bobur": 78, "Dilnoza": 85}\n\nfor ism, ball in baholar.items():\n    holat = "o‘tdi" if ball >= 56 else "o‘tmadi"\n    print(f"{ism}: {ball} — {holat}")',
        },
      ],
    },
    {
      id: "xulosa",
      title: "Xulosa",
      blocks: [
        {
          type: "paragraph",
          text: "Siz dasturlashning asosiy qurilish bloklari bilan tanishdingiz: o‘zgaruvchilar, ma’lumot turlari, shartlar, sikllar, funksiyalar va ma’lumotlar tuzilmalari. Eng murakkab dasturlar ham aynan shu bloklarning turli kombinatsiyalaridan tashkil topadi.",
        },
        {
          type: "paragraph",
          text: "Keyingi qadam — kichik, lekin haqiqiy loyihalar ustida ishlash. Masalan, guruhingiz baholarini hisoblaydigan dastur, shaxsiy xarajatlar daftari yoki kutubxonadagi kitoblarni qidiruvchi kichik ilova. Har bir loyiha yangi savollarni keltirib chiqaradi va ularga javob izlash eng samarali o‘rganish usulidir.",
        },
        {
          type: "quote",
          text: "Har kuni oz-ozdan, lekin to‘xtovsiz mashq qiling. Izchillik iqtidordan ko‘ra muhimroq.",
        },
      ],
    },
  ],

  /* ================================================================== */
  "iqtisodiyot-nazariyasiga-kirish": [
    {
      id: "kirish",
      title: "Kirish",
      blocks: [
        {
          type: "paragraph",
          text: "Har kuni biz ko‘plab iqtisodiy qarorlar qabul qilamiz: stipendiyani nimaga sarflash, qaysi transportda borish, bo‘sh vaqtni ishlashga yoki o‘qishga bag‘ishlash. Iqtisodiyot nazariyasi aynan shu tanlovlar qanday qilinishini va ular jamiyat miqyosida qanday natijalarga olib kelishini o‘rganadi.",
        },
        {
          type: "paragraph",
          text: "Mazkur qo‘llanma birinchi kurs talabalari uchun mo‘ljallangan. Unda murakkab formulalardan ko‘ra asosiy g‘oyalarni tushunishga e’tibor qaratilgan. Har bir tushuncha kundalik hayotdan olingan misollar orqali tushuntiriladi.",
        },
      ],
    },
    {
      id: "fan-sifatida",
      title: "1-bob. Iqtisodiyot fan sifatida",
      blocks: [
        {
          type: "paragraph",
          text: "Iqtisodiyotning markaziy muammosi — cheklanganlik. Insonlarning ehtiyojlari cheksiz, ularni qondirish uchun zarur bo‘lgan resurslar — yer, mehnat, kapital, vaqt — esa cheklangan. Shu sababli har qanday jamiyat nimani, qanday usulda va kim uchun ishlab chiqarish kerakligini hal qilishi lozim.",
        },
        { type: "heading", text: "Muqobil xarajat" },
        {
          type: "paragraph",
          text: "Biror narsani tanlash boshqa narsadan voz kechishni anglatadi. Tanlangan variant uchun voz kechilgan eng yaxshi muqobil variantning qiymati muqobil xarajat deyiladi. Masalan, kechqurun ikki soat ishlab pul topish o‘rniga imtihonga tayyorlansangiz, shu ikki soatlik ish haqi tayyorgarlikning muqobil xarajati bo‘ladi.",
        },
        {
          type: "quote",
          text: "Bepul tushlik bo‘lmaydi.",
          cite: "Iqtisodchilar orasida mashhur ibora",
        },
        {
          type: "paragraph",
          text: "Bu ibora muqobil xarajat g‘oyasini qisqa ifodalaydi: hatto pul to‘lamagan narsangiz uchun ham vaqt, imkoniyat yoki boshqa resurs bilan haq to‘laysiz.",
        },
        { type: "heading", text: "Mikro va makroiqtisodiyot" },
        {
          type: "list",
          items: [
            "Mikroiqtisodiyot alohida iste’molchi, firma va bozorlarning xatti-harakatini o‘rganadi: narx qanday shakllanadi, firma qancha mahsulot ishlab chiqaradi.",
            "Makroiqtisodiyot iqtisodiyotni yaxlit holda ko‘rib chiqadi: yalpi ichki mahsulot, inflyatsiya, ishsizlik va iqtisodiy o‘sish.",
          ],
        },
        {
          type: "paragraph",
          text: "Bu ikki yo‘nalish bir-birini to‘ldiradi. Millionlab alohida qarorlar yig‘indisi makroiqtisodiy manzarani hosil qiladi, makroiqtisodiy holat esa o‘z navbatida har bir oila va firmaning qarorlariga ta’sir ko‘rsatadi.",
        },
      ],
    },
    {
      id: "talab-taklif",
      title: "2-bob. Talab va taklif",
      blocks: [
        {
          type: "paragraph",
          text: "Bozor — xaridorlar va sotuvchilar uchrashadigan har qanday joy yoki mexanizm. U dehqon bozori, onlayn do‘kon yoki valyuta birjasi bo‘lishi mumkin. Bozordagi narxlar ikki kuch — talab va taklifning o‘zaro ta’siri natijasida shakllanadi.",
        },
        { type: "heading", text: "Talab qonuni" },
        {
          type: "paragraph",
          text: "Talab — xaridorlarning ma’lum narxda sotib olishga tayyor va qodir bo‘lgan mahsulot miqdori. Talab qonuniga ko‘ra, boshqa sharoitlar o‘zgarmagan holda mahsulot narxi oshsa, unga bo‘lgan talab miqdori kamayadi, narx tushsa — ortadi.",
        },
        {
          type: "paragraph",
          text: "Narxdan tashqari talabga quyidagi omillar ham ta’sir qiladi:",
        },
        {
          type: "list",
          items: [
            "Iste’molchilarning daromadi.",
            "O‘rinbosar va to‘ldiruvchi tovarlarning narxlari.",
            "Did va afzalliklar, moda.",
            "Kelajakdagi narxlar haqidagi kutilmalar.",
            "Xaridorlar soni.",
          ],
        },
        { type: "heading", text: "Taklif qonuni" },
        {
          type: "paragraph",
          text: "Taklif — sotuvchilarning ma’lum narxda sotishga tayyor bo‘lgan mahsulot miqdori. Taklif qonuniga ko‘ra, narx oshgani sari ishlab chiqaruvchilar ko‘proq mahsulot taklif qiladi, chunki yuqori narx ko‘proq foyda va’da qiladi.",
        },
        {
          type: "paragraph",
          text: "Taklifga ishlab chiqarish xarajatlari, texnologiya, soliqlar, subsidiyalar va bozordagi sotuvchilar soni ta’sir ko‘rsatadi. Masalan, yangi texnologiya ishlab chiqarishni arzonlashtirsa, har bir narx darajasida taklif ortadi.",
        },
      ],
    },
    {
      id: "muvozanat",
      title: "3-bob. Bozor muvozanati",
      blocks: [
        {
          type: "paragraph",
          text: "Talab va taklif egri chiziqlari kesishgan nuqta bozor muvozanati deyiladi. Bu nuqtada xaridorlar sotib olmoqchi bo‘lgan miqdor sotuvchilar sotmoqchi bo‘lgan miqdorga teng bo‘ladi. Unga mos narx muvozanat narxi deb ataladi.",
        },
        { type: "heading", text: "Taqchillik va ortiqcha mahsulot" },
        {
          type: "paragraph",
          text: "Agar narx muvozanat darajasidan past bo‘lsa, talab miqdori taklifdan oshib ketadi va taqchillik yuzaga keladi: navbatlar paydo bo‘ladi, sotuvchilar narxni ko‘tarish imkoniyatiga ega bo‘ladi. Aksincha, narx muvozanatdan yuqori bo‘lsa, mahsulot sotilmay qoladi va sotuvchilar narxni pasaytirishga majbur bo‘ladi.",
        },
        {
          type: "paragraph",
          text: "Shunday qilib, erkin bozorda narx o‘z-o‘zidan muvozanat tomon harakatlanadi. Adam Smit bu jarayonni «ko‘rinmas qo‘l» deb atagan edi: hech kim markazdan boshqarmasa ham, alohida qarorlar natijasida resurslar taqsimoti tartibga tushadi.",
        },
        { type: "heading", text: "Muvozanatning siljishi" },
        {
          type: "paragraph",
          text: "Talab yoki taklifga ta’sir qiluvchi omil o‘zgarsa, muvozanat yangi nuqtaga ko‘chadi. Misol: yozda muzqaymoqqa talab ortadi — muvozanat narxi ham, sotilgan miqdor ham oshadi. Agar sut narxi qimmatlashsa, muzqaymoq taklifi kamayadi — narx oshadi, sotilgan miqdor esa kamayadi.",
        },
        {
          type: "list",
          items: [
            "Talab ortsa: narx ↑, miqdor ↑.",
            "Talab kamaysa: narx ↓, miqdor ↓.",
            "Taklif ortsa: narx ↓, miqdor ↑.",
            "Taklif kamaysa: narx ↑, miqdor ↓.",
          ],
        },
      ],
    },
    {
      id: "pul-inflyatsiya",
      title: "4-bob. Pul va inflyatsiya",
      blocks: [
        {
          type: "paragraph",
          text: "Pul bo‘lmagan dunyoda odamlar tovarni tovarga almashtirishga majbur bo‘lardi. Bu barter deyiladi va u juda noqulay: non sotuvchi poyabzal xohlasa, unga aynan non xohlaydigan poyabzalchini topish kerak bo‘ladi. Pul bu muammoni hal qiladi.",
        },
        { type: "heading", text: "Pulning funksiyalari" },
        {
          type: "list",
          items: [
            "Ayirboshlash vositasi — tovar va xizmatlarni sotib olishda qo‘llaniladi.",
            "Qiymat o‘lchovi — turli tovarlarning qiymatini bir xil birlikda taqqoslash imkonini beradi.",
            "Jamg‘arish vositasi — xarid qobiliyatini kelajakka ko‘chirish imkonini beradi.",
          ],
        },
        { type: "heading", text: "Inflyatsiya" },
        {
          type: "paragraph",
          text: "Inflyatsiya — narxlar umumiy darajasining barqaror o‘sishi. Inflyatsiya davrida bir xil miqdordagi pulga avvalgidan kamroq tovar sotib olish mumkin bo‘ladi, ya’ni pulning xarid qobiliyati pasayadi.",
        },
        {
          type: "paragraph",
          text: "Inflyatsiya odatda iste’mol narxlari indeksi orqali o‘lchanadi. Statistika idoralari oddiy oila xarid qiladigan tovar va xizmatlar «savati»ning narxini muntazam kuzatib boradi va uning o‘zgarishini foizda ifodalaydi.",
        },
        {
          type: "paragraph",
          text: "Mo‘tadil inflyatsiya iqtisodiyot uchun odatiy hol hisoblanadi. Biroq juda yuqori inflyatsiya jamg‘armalarni qadrsizlantiradi, rejalashtirishni qiyinlashtiradi va ayniqsa belgilangan daromadga ega bo‘lgan aholiga — pensionerlar va stipendiya oluvchilarga — og‘ir ta’sir qiladi.",
        },
      ],
    },
    {
      id: "makro-korsatkichlar",
      title: "5-bob. Makroiqtisodiy ko‘rsatkichlar",
      blocks: [
        {
          type: "paragraph",
          text: "Mamlakat iqtisodiyotining holatini baholash uchun bir nechta asosiy ko‘rsatkichlardan foydalaniladi. Ularni bilish yangiliklardagi iqtisodiy xabarlarni tushunish va ongli qarorlar qabul qilishga yordam beradi.",
        },
        { type: "heading", text: "Yalpi ichki mahsulot (YaIM)" },
        {
          type: "paragraph",
          text: "YaIM — mamlakat hududida ma’lum davr (odatda bir yil) mobaynida ishlab chiqarilgan barcha yakuniy tovar va xizmatlarning bozor qiymati. «Yakuniy» so‘zi muhim: oraliq mahsulotlar — masalan, non ishlab chiqarish uchun sotib olingan un — ikki marta hisoblanmasligi uchun alohida qo‘shilmaydi.",
        },
        {
          type: "paragraph",
          text: "Nominal YaIM joriy narxlarda, real YaIM esa inflyatsiya ta’siri chiqarib tashlangan holda hisoblanadi. Iqtisodiy o‘sish haqida gapirilganda odatda real YaIMning o‘zgarishi nazarda tutiladi.",
        },
        { type: "heading", text: "Ishsizlik darajasi" },
        {
          type: "paragraph",
          text: "Ishsizlik darajasi — ishlashni xohlaydigan va faol ish qidirayotgan, lekin ish topa olmagan odamlarning ishchi kuchidagi ulushi. Talabalar, pensionerlar va ish qidirmayotgan boshqa shaxslar ishchi kuchi tarkibiga kirmaydi.",
        },
        { type: "heading", text: "Xulosa o‘rnida" },
        {
          type: "paragraph",
          text: "Iqtisodiyot nazariyasi tayyor javoblar to‘plami emas, balki fikrlash usulidir. U har bir qarorning xarajati borligini, odamlar rag‘batlarga javob berishini va bozorlar resurslarni taqsimlashning kuchli vositasi ekanini ko‘rsatadi. Keyingi kurslarda bu g‘oyalar chuqurroq va miqdoriy usullar bilan o‘rganiladi.",
        },
      ],
    },
  ],
};
