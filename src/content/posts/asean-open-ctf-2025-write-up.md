---
title: "ASEAN OPEN CTF 2025 Write-up"
description: "บันทึกการแข่งขัน ASEAN OPEN CTF 2025 พร้อมข้อสังเกตจากโจทย์เว็บ การวิเคราะห์โปรแกรม และการอ่านคำใบ้"
date: "2025-08-17"
category: "CTF"
archiveCategory: "Write-Up"
tags: ["ctf", "Write-Up"]
cover: "https://cdn-images-1.medium.com/max/1024/1*wM2_DgaYEuHgl2gZl9QwZQ.png"
language: "th"
draft: false
---

![](https://cdn-images-1.medium.com/max/220/1*UDGJkIWn1LSEzqtWKT6yNg.gif)

## 1.Sanity Test

โจทย์แรกเป็นการตรวจสอบว่าผู้เล่นสามารถเข้าถึงบริการทดสอบของการแข่งขันได้

## 2.EasyKloudy

โจทย์เว็บนี้ชี้ให้เห็นความสำคัญของการจำกัดการเข้าถึงไฟล์บนเซิร์ฟเวอร์และแยกข้อมูลภายในออกจากทรัพยากรสาธารณะ

## 3.mini_vault

![](https://cdn-images-1.medium.com/max/754/1*R2snuIIMnNIQPbEg_vSEig.png)

ข้อนี้คำใบ้บอกว่าให้ใช้ reverse engineering knowledge แก้โจทย์ อยากแรกเลยผมโหลดไฟล์ที่เขาให้มา ได้เป็นไฟล์ mini\_vault\
จากนั้นผมก็ลองเช็ก Stringsเล่นๆว่ามี flag มั้ย

~~~
strings mini_vault | grep flag
~~~

อ้าวเจอflagเลย🤑🤑🤑

![](https://cdn-images-1.medium.com/max/1024/1*nKmuJBObuVHgo0DNHY-OgA.png)

*🚩Flag: flag{2c403ffe30fe19479de4e3503fdd15d}*

## 4.BitTrader🤑🤑

โจทย์จำลองการเทรดนี้ให้ผู้เล่นสังเกตพฤติกรรมของแอปจากการใช้งาน บทเรียนคืออ่านคำใบ้และทดลองตามกติกาก่อนลงรายละเอียดทางเทคนิค

## Thank for coming !!
