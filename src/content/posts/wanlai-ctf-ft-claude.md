---
title: "WANLAI CTF (Ft.claude)"
description: "บันทึกการแข่งขัน WANLAI CTF ครอบคลุมโจทย์เกม การวิเคราะห์ไฟล์ Excel และ Android นิติวิทยาศาสตร์ และการวิเคราะห์สัญญาณ"
date: "2026-04-30"
category: "CTF"
archiveCategory: "Write-Up"
tags: ["ctf", "Write-Up", "Forensics"]
cover: "https://cdn-images-1.medium.com/max/1024/1*K47hGMyYWGQqGaI1G3o5dw.png"
language: "th"
draft: false
---

ไม่ได้แตะ CTF ตั้งแต่ Hack the Scammer

## MISC | Catergory

### 1. WANLAI Craft I

![](https://cdn-images-1.medium.com/max/1024/1*kmSzMWV09vw4t2inkl78XA.png)

ตัดไม้ ขุดหิน เปิดx-rayหาเพชร

### 2. WANLAI Craft II

![](https://cdn-images-1.medium.com/max/1024/1*9DSlo60iZ_-kBUZb0jSnJA.png)

เปิดx-rayหาลาวา ขุดออบซิเดียน ขุดเหล็ก ฟามsugarcane สุ่มเทรดชาวบ้านหาfortuneตีบวกใส่pickaxe

### 3. WANLAI Craft III

![](https://cdn-images-1.medium.com/max/1024/1*fTXJQwiDKgdDKVsGUoJU1A.png)

เปิด freecam หาที่ตามภาพใบ้ ยืนบนพรมฟ้าแล้ว check flag

### 4. Master Excel

![](https://cdn-images-1.medium.com/max/991/1*mpjXxkl1uLsGAIw-yvvDug.png)

![](https://cdn-images-1.medium.com/max/159/1*ZznLBUUL3OdJ_OUB3uhqPQ.png)

![](https://cdn-images-1.medium.com/max/1024/1*tcJCbfesShxrh_s1BFfeQA.png)

โจทย์ให้ไฟล์ wanlai\_excel.xlsm มา โดยมี hint ใน Sheet1 ว่า

“ให้ทุกคนวาดรูปโดยไปที่View\>Macroแล้วเลือกรูปที่จะวาดและค้นหา Flag ^\_^”🥀

![](https://cdn-images-1.medium.com/max/498/1*jBOxzqUbNFlirV17Z1ONLA.gif)

ไฟล์ .xls คือ Excel ที่มี Macro (VBA) แต่จริงๆ แล้วมันเป็นแค่ **ZIP file** ที่ rename extension มา สามารถ unzip เพื่อดูข้างในได้เลย

![](https://cdn-images-1.medium.com/max/569/1*CjBjzwRsbIgxALZNKrfa3w.png)

ไฟล์ที่สำคัญที่ได้มา:

ใน Excel ข้อความทุก cell ถูกเก็บรวมไว้ที่ xl/sharedStrings.xml ไม่ได้กระจายอยู่ตาม sheet แต่ละไฟล์ เปิดดูแล้วเจอ Base64 string 2 ตัว:

~~~
<si><t>V0FOTEFJe0VYQ0VMX1NBTk9PS19NQUlfSkFfTk9OR19OT05HKQ==</t></si>
<si><t>V0FOTEFJe0VYQ0VMX1NBTk9PS19NQUlfSkFfTk9OR19OT05HMik=</t></si>
~~~

![](https://cdn-images-1.medium.com/max/786/1*HeLweV5ui_tpyzgIzx5pMQ.png)

Decode Base64

~~~
WANLAI{EXCEL_SANOOK_MAI_JA_NONG_NONG)
WANLAI{EXCEL_SANOOK_MAI_JA_NONG_NONG2)
~~~

🚩Flag มี 40ตัว : WANLAI{EXCEL\_SANOOK\_MAI\_JA\_NONG\_NONG2)

### 5. Sanity Check

![](https://cdn-images-1.medium.com/max/985/1*ztXRfY_aP-8E0IM137-9ww.png)

![](https://cdn-images-1.medium.com/max/1024/1*7w2iAfSWqxh85GkOs20jFQ.png)

## MOBILE | Catergory

**1. Water Blessing**

![](https://cdn-images-1.medium.com/max/985/1*i-U16uX3KeukUEffsOhv6w.png)

ไฟล์ .apk นับเป็นไฟล์ zip ประเภทหนึ่ง unzip ดูข้างในเลย

![](https://cdn-images-1.medium.com/max/888/1*FlOf0zAKmgnt2k_XcRGPiQ.png)

คำใบ้บอกมาว่า “ค้นหาพรอันศักดิ์สิทธิ์ที่ซ่อนอยู่ในแอปพลิเคชันเทศกาลสงกรานต์”\
พรอันศักดิ์สิทธิ์ = blessing เลยลองหาไฟล์ชื่อ blessใน apk ดู

![](https://cdn-images-1.medium.com/max/847/1*BH7yDorIKG2XymzZ4aWvJw.png)

![](https://cdn-images-1.medium.com/max/1024/1*CiLw4CLe2tnNJQk2CxQeyA.png)

![](https://cdn-images-1.medium.com/max/608/1*kEesbCcfjUd5UEne-CrWxg.png)

ในไฟล์มี base64 V0FOTEFJe2VhZmRiM2FjZjYzMGVkNTk3MWMyNWQxODhkMGNiOTk1fQo=|

Decode Base64

~~~
WANLAI{eafdb3acf630ed5971c25d188d0cb995}
~~~

🚩Flag : WANLAI{eafdb3acf630ed5971c25d188d0cb995}

### 2. Festival Secret

โจทย์นี้สำรวจความเสี่ยงของการเก็บข้อมูลลับและการตรวจสอบสิทธิ์ไว้ในแอป Android ข้อมูลที่บรรจุในแอปควรถือว่าเปิดเผยต่อผู้ใช้ได้

### 3. Thai Guardian

โจทย์ใช้โค้ด Android และ native library ร่วมกันเพื่อสาธิตข้อจำกัดของการตรวจจับดีบักและการป้องกันการแก้ไขแอป

## FORENSIC | Catergory

### 1. Time Machine

![](https://cdn-images-1.medium.com/max/993/1*x05sen5RFHwd20DCPhDczw.png)

![](https://cdn-images-1.medium.com/max/257/1*2tjbVMXqKauHvzDjJa6EXQ.png)

โจทย์ให้ไฟล์ time\_machine.tar.gz แตกไฟล์ออกได้เลย

~~~
tar -xf time_machine.tar.gz
~~~

![](https://cdn-images-1.medium.com/max/275/1*m0ieZg3qYzfwVWzQv7EtFA.png)

![](https://cdn-images-1.medium.com/max/453/1*MzFx7T-Ef-CTpxHC5Ia9Yw.png)

mountดูไฟล์ไม่ได้เลยใช้ debugfs ดูด้านในไฟล์แทน

~~~
debugfs timebox.img -R 'ls -l /'
~~~

![](https://cdn-images-1.medium.com/max/947/1*HXNmaGFGTLlMb2DqZHSz5A.png)

~~~
     12   40755   photos/
     29  100644   README.txt
~~~

อ่าน README.txt

~~~
debugfs timebox.img -R 'cat README.txt'
~~~

![](https://cdn-images-1.medium.com/max/575/1*fOBx_dBWEhNEABEl5nHVjg.png)

~~~
รูปภาพจากทริปเที่ยวทะเลตราด กรกฎาคม 2010
ถ่ายโดย: สมชาย
"ความทรงจำที่ดีที่สุดซ่อนอยู่ในเวลา"
~~~

“ความทรงจำที่ดีที่สุดซ่อนอยู่ในเวลา” น่าจะมีอะไรซ่อนอยู่ใน timestamp\
เช็คดู inodeที่ 13–28 ตามรูป

~~~
for i in 13 14 15 16 17 18 19 20 21 22 23 24 25 26 27 28; do
    debugfs timebox.img -R "stat <$i>" 2>/dev/null | grep mtime
done
~~~

![](https://cdn-images-1.medium.com/max/854/1*C1lsUAJDlAh0Zd7l25EyGA.png)

เอาเวลา ตอนท้ายที่เป็นนาที,วินาที มาทำเป็นวินาที\
เขียน python + แปลงเป็น ASCII

~~~
python3 -c "
times = [
    (1,55),(0,51),(1,39),(1,54),(0,51),(1,56),
    (1,35),(1,56),(0,49),(1,49),(0,51),(1,55),
    (1,56),(0,52),(1,49),(1,52)
]
secret = ''
for m, s in times:
    total = m * 60 + s
    secret += chr(total)
print('Secret:', secret)
"
~~~

Secret: s3cr3t\_t1m3st4mp แปลงเป็น MD5

![](https://cdn-images-1.medium.com/max/1024/1*dynDjuCrmY1nMwdpufKM0A.png)

🚩Flag : WANLAI{3f65164863c251e7604c9c2351f1ae7d}

### 2. Sacred Signal

![](https://cdn-images-1.medium.com/max/1024/1*X2gDeXSok8CBFVAIDV-4Ug.png)

ตามคำใบ้ ตีความได้ว่า\
- ค่ากระจัดกระจาย = noise\
- มีบางช่วงที่นิ่งผิดปกติ = ค่าใกล้กันมาก\
- cosmic noise = ข้อมูลมั่ว\
- perfect harmony = ช่วงที่นิ่ง/ซ้ำ

![](https://cdn-images-1.medium.com/max/1024/1*Bz32atPG9XgrYiC0XdMebA.png)

ไฟล์ signal.log.txt เป็นชุดของตัวเลข float จำนวนมาก

สร้าง Python script วิเคราะห์ stable segments\
เขียน script หาช่วงที่ค่านิ่ง (std ต่ำ) และแปลง mean → ASCII (claudeเขียนให้)

~~~
python3 -c "
data=[float(l) for l in open('signal.log.txt')]
w=20
def std(a):
    m=sum(a)/len(a); return (sum((x-m)**2 for x in a)/len(a))**0.5
def mean(a): return sum(a)/len(a)
stds=[std(data[i:i+w]) for i in range(len(data)-w)]
stable=[i for i,s in enumerate(stds) if s<0.5]
groups=[]
s=p=stable[0]
for i in stable[1:]:
    if i-p>5: groups.append((s,p)); s=i
    p=i
groups.append((s,p))
print(''.join(chr(round(mean(data[g[0]:g[1]+w]))) for g in groups))"
~~~

![](https://cdn-images-1.medium.com/max/907/1*gamU41ZyFfnvFRZrK29ubQ.png)

~~~
2d248f4a162185c72d79abb98a568099
~~~

🚩Flag : WANLAI{2d248f4a162185c72d79abb98a568099}

## OSINT | Catergory

### 1. Apocalypse

![](https://cdn-images-1.medium.com/max/986/1*6Zdm49pe_UKPHRlsAj9o3A.png)

![](https://cdn-images-1.medium.com/max/1024/1*qOqDMWfG9ESP88-RDASAuw.jpeg)

![](https://cdn-images-1.medium.com/max/769/1*EIkghiXxLZIT_gYZzkYuOA.png)

![](https://cdn-images-1.medium.com/max/959/1*EUyqX0KiBCrQR8l7OKcAaQ.png)

🚩Flag : WANLAI{71c3616bc5496ca64708528ed529dbd6}

## RE (Reverse Engineering) | Catergory

### 1. SubSubSub

โจทย์นี้ใช้โปรแกรม PE32 ที่ตรวจสอบข้อมูลจากผู้เล่น การตรวจสอบที่ฝังอยู่ในโปรแกรมเป็นตัวอย่างว่าทำไมข้อมูลลับไม่ควรอยู่ในไบนารีที่แจกจ่าย

## CRYPTOGRAPHY | Catergory

## 1. Secret Melody

![](https://cdn-images-1.medium.com/max/989/1*lmD7k4slHgQLDqo4cPn9Tg.png)

![](https://cdn-images-1.medium.com/max/1024/1*kbrHe8HtB9UxgVX-VT_x1A.png)

![](https://cdn-images-1.medium.com/max/216/1*o4b2pbJgfnKw30AMY6jvhQ.png)

![](https://cdn-images-1.medium.com/max/1024/1*mcxTedWj_AMiZkGSds58yQ.png)

งมจนได้เปิดhint ไม่นึกว่าแ่งจะเป็น cipher

🚩Flag : WANLAI{e7d233c2baf71aadedebe98bd2c75f2e}

หมดแล่ว

![](https://cdn-images-1.medium.com/max/480/1*70VjW6imNODyLBbvoiattQ.gif)
