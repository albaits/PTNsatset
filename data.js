// PTN Satset: data persaingan. Sumber lengkap ada di bagian Sumber data pada index.html
// PRODI: prodi|kursi SNBT 2026|peminat SNBT 2025 (SNPMB lewat pintarly.id; UNS, UPNVJ, UNJ, UPI, Unnes, Unesa lewat kampusimpian.com; Polnep lewat analitica.id)
const PRODI={
"UI":`Ilmu Hubungan Internasional|18|1281
Kriminologi|23|1583
Ilmu Komunikasi|44|2412
Keselamatan dan Kesehatan Kerja|27|1287
Bisnis Islam|15|625
Arsitektur Interior|15|621
Sastra Inggris|24|969
Pendidikan Dokter|90|3330
Sastra Cina|24|881
Ilmu Kesejahteraan Sosial|24|873
Ilmu Administrasi Niaga|50|1799
Bahasa dan Kebudayaan Korea|17|610
Ilmu Psikologi|99|3506
Arsitektur|24|824
Sastra Jepang|24|821
Ilmu Politik|24|819
Gizi|20|645
Manajemen|90|2782
Teknik Komputer|33|1018
Akuntansi|90|2720
Teknik Biomedis|15|447
Teknologi Bioproses|21|610
Ilmu Administrasi Negara|50|1448
Ilmu Komputer|75|2132
Ilmu Ekonomi Islam|15|421
Teknik Industri|71|1963
Sastra Jerman|17|441
Ilmu Hukum|171|4434
Ilmu Ekonomi|45|1147
Ilmu Perpustakaan|24|608
Ilmu Administrasi Fiskal|50|1250
Sistem Informasi|75|1863
Sosiologi|24|589
Antropologi Sosial|24|573
Aktuaria|24|569
Pendidikan Dokter Gigi|47|1114
Geologi|24|563
Sastra Arab|24|558
Ilmu Kesehatan Masyarakat|68|1527
Statistika|24|519
Sastra Indonesia|24|519
Teknik Lingkungan|36|775
Teknik Sipil|60|1258
Ilmu Sejarah|24|501
Teknik Elektro|45|916
Teknik Perkapalan|39|768
Farmasi|59|1154
Teknik Metalurgi dan Material|51|990
Teknik Mesin|60|1152
Sastra Belanda|24|445
Teknik Kimia|44|765
Kesehatan Lingkungan|20|343
Sastra Perancis|17|289
Matematika|24|401
Geofisika|24|401
Ilmu Keperawatan|75|1218
Ilmu Filsafat|24|363
Arkeologi Indonesia|24|342
Geografi|42|580
Sastra Rusia|24|310
Kimia|42|526
Biologi|41|372
Fisika|42|316
Sastra Jawa|24|146`,
"ITB":`Teknik Pertambangan dan Perminyakan, FTTM (Cirebon)|30|1584
STEI Komputasi|67|3526
Sekolah Bisnis dan Manajemen, SBM|55|2483
Teknik Pertambangan dan Perminyakan, FTTM|115|4975
FTSL Infrastruktur Sumber Daya Air dan Sanitasi Lingkungan|40|1173
Teknik Mesin dan Dirgantara, FTMD|100|2586
FTI Rekayasa Industri|55|1406
STEI Rekayasa|75|1802
Ilmu dan Teknologi Kebumian, FITB|130|2703
Sekolah Farmasi, SF|56|1138
FTSL Infrastruktur Sipil, Lingkungan, dan Kelautan|90|1554
Teknologi Industri, FTI (Cirebon)|33|567
Seni Rupa dan Desain, FSRD|110|1840
FTI Sistem dan Proses|105|1485
Ilmu dan Teknologi Kebumian, FITB (Cirebon)|30|373
SITH Rekayasa|75|788
FMIPA Matematika|60|609
SITH Sains|42|413
SITH (Cirebon)|18|176
FMIPA IPA|98|901
Seni Rupa dan Desain, FSRD (Cirebon)|51|369`,
"UGM":`Ilmu Komunikasi|24|1668
Kedokteran|53|3155
Psikologi|68|3601
Ilmu Hubungan Internasional|24|1248
Teknologi Informasi|29|1459
Manajemen|45|2262
Akuntansi|45|2121
Ilmu Komputer|27|1237
Pariwisata|21|942
Teknik Industri|36|1613
Teknik Sipil|33|1359
Hukum|96|3654
Manajemen dan Kebijakan Publik|24|907
Teknik Geologi|36|1306
Pembangunan Sosial dan Kesejahteraan|24|850
Arsitektur|24|843
Gizi|30|1048
Sastra Inggris|21|715
Teknik Biomedis|18|604
Teknik Infrastruktur Lingkungan|15|478
Teknologi Pangan dan Hasil Pertanian|33|1003
Politik dan Pemerintahan|24|707
Kedokteran Gigi|45|1259
Bahasa dan Kebudayaan Korea|18|501
Ilmu Keperawatan|36|986
Teknik Nuklir|15|406
Ilmu Ekonomi|30|802
Bahasa dan Kebudayaan Jepang|18|472
Farmasi|72|1868
Teknik Elektro|35|908
Statistika|20|505
Teknik Mesin|51|1275
Ilmu Aktuaria|17|401
Mikrobiologi Pertanian|11|255
Ekonomi Pertanian dan Agribisnis|27|621
Sosiologi|24|542
Teknik Kimia|42|878
Perencanaan Wilayah dan Kota|23|480
Sastra Arab|21|438
Penyuluhan dan Komunikasi Pertanian|9|187
Pembangunan Wilayah|24|460
Bahasa dan Sastra Indonesia|30|558
Geofisika|21|381
Arkeologi|21|377
Higiene Gigi|17|301
Bahasa dan Sastra Prancis|14|240
Teknik Geodesi|35|597
Antropologi Budaya|30|511
Teknik Sumber Daya Air|15|245
Matematika|20|318
Ilmu Tanah|23|363
Geografi Lingkungan|35|535
Bahasa, Sastra, dan Budaya Jawa|15|225
Teknik Pertanian|29|426
Sejarah|18|261
Kedokteran Hewan|60|853
Elektronika dan Instrumentasi|27|373
Teknologi Industri Pertanian|30|411
Agronomi|24|318
Teknik Fisika|36|477
Teknologi Hasil Perikanan|23|297
Kartografi dan Penginderaan Jauh|30|326
Kehutanan|90|972
Ilmu dan Industri Peternakan|90|931
Kimia|45|459
Proteksi Tanaman|23|234
Filsafat|45|427
Manajemen Sumberdaya Akuatik|23|216
Akuakultur|23|212
Biologi|68|583
Fisika|21|171`,
"ITS":`Teknik Sipil (D4)|42|2432
Bisnis Digital|18|783
Kedokteran|15|546
Rekayasa Kecerdasan Artifisial|18|552
Teknik Informatika|84|2253
Manajemen Bisnis|36|938
Teknik Industri|60|1515
Teknik Mesin|60|1506
Statistika Bisnis (D4)|56|1396
Teknologi Rekayasa Kimia Industri (D4)|56|1384
Rekayasa Keselamatan Proses|15|346
Teknik Sipil|59|1350
Teknik Lingkungan|39|816
Teknik Elektro|72|1488
Teknik Lepas Pantai|36|712
Teknologi Rekayasa Konversi Energi (D4)|42|793
Arsitektur|36|678
Analitika Logistik Terapan (D4)|16|291
Rekayasa Perangkat Lunak|18|324
Teknik Pangan|24|431
Sistem Informasi|63|1090
Sains Data|15|256
Inovasi Digital|15|242
Teknik Komputer|42|671
Teknologi Rekayasa Manufaktur (D4)|42|658
Teknik Material|60|932
Teknik Biomedik|36|544
Teknik Geofisika|30|446
Teknik Kimia|60|886
Bioteknologi|16|231
Desain Komunikasi Visual|48|665
Teknologi Kedokteran|36|497
Teknik Perkapalan|54|733
Teknologi Rekayasa Otomasi (D4)|56|729
Teknologi Informasi|50|622
Teknik Telekomunikasi|24|298
Teknologi Rekayasa Instrumentasi (D4)|56|680
Perencanaan Wilayah dan Kota|51|610
Teknik Geomatika|39|463
Teknik Kelautan|54|626
Teknologi Rekayasa Konstruksi Bangunan Air (D4)|42|473
Teknik Sistem Perkapalan|63|612
Sains Aktuaria|36|335
Teknik Transportasi Laut|36|319
Statistika|60|525
Teknik Sistem Perkapalan (gelar ganda ITS–Jerman)|27|227
Sains Komunikasi|18|149
Sains Analitik dan Instrumentasi Kimia|24|167
Studi Pembangunan|54|374
Desain Interior|36|240
Teknik Fisika|80|486
Desain Produk Industri|48|290
Biologi|48|262
Kimia|80|383
Matematika|80|284
Fisika|68|193`,
"Unair":`Kedokteran|90|3138
Psikologi|81|2349
Ilmu Komunikasi|45|1205
Teknik Biomedis|27|692
Farmasi|84|1999
Teknik Industri|36|840
Kedokteran Gigi|75|1666
Manajemen|84|1782
Sistem Informasi|36|763
Ilmu Hukum|116|2418
Ilmu Hubungan Internasional|45|892
Administrasi Publik|42|826
Gizi|48|934
Teknik Robotika dan Kecerdasan Buatan|30|583
Akuntansi|80|1543
Teknik Lingkungan|33|626
Keperawatan|72|1336
Kesehatan Masyarakat|72|1327
Teknik Elektro|30|522
Ilmu Politik|33|510
Kesehatan Masyarakat (Banyuwangi)|30|445
Kedokteran (Banyuwangi)|15|222
Kebidanan|30|432
Ilmu Informasi dan Perpustakaan|39|533
Bahasa dan Sastra Jepang|30|406
Antropologi|30|400
Kedokteran Hewan (Banyuwangi)|30|380
Teknologi Sains Data|36|442
Ilmu Ekonomi|66|808
Kedokteran Hewan|72|803
Sosiologi|39|431
Bahasa dan Sastra Indonesia|30|325
Kimia|27|292
Biologi|27|263
Statistika|36|331
Bahasa dan Sastra Inggris|75|682
Rekayasa Nanoteknologi|30|266
Ekonomi Islam|60|520
Ilmu Sejarah|24|205
Matematika|30|219
Akuakultur|48|318
Teknologi Hasil Perikanan|42|265
Fisika|24|143
Akuakultur (Banyuwangi)|30|115`,
"UB":`Kedokteran|96|3295
Farmasi|54|1695
Pendidikan Dokter Gigi|50|1532
Psikologi|87|2358
Ilmu Komunikasi|84|2187
Kewirausahaan|32|810
Teknik Industri|66|1670
Teknik Informatika|84|1951
Ilmu Gizi|54|1243
Teknik Sipil|56|1238
Kehutanan|30|638
Sains Data|21|416
Pariwisata|50|899
Administrasi Bisnis|140|2504
Manajemen|113|1969
Teknik Lingkungan|60|1036
Ilmu Keperawatan|66|1102
Sastra Cina|38|634
Teknik Mesin|66|1087
Sistem Informasi|84|1353
Arsitektur|56|891
Ilmu Hukum|200|3147
Teknik Geofisika|29|453
Teknologi Pangan|75|1157
Perencanaan Wilayah dan Kota|56|859
Teknik Elektro|66|1005
Teknik Kimia|45|675
Hubungan Internasional|75|1103
Perpajakan|83|1180
Administrasi Publik|123|1744
Akuntansi|141|1933
Ekonomi, Keuangan dan Perbankan|71|921
Teknologi Informasi|60|749
Kebidanan|48|586
Ilmu Pemerintahan|54|658
Ilmu Politik|54|631
Teknik Komputer|60|699
Ekonomi Pembangunan|53|617
Bioteknologi|54|620
Ilmu Perpustakaan|33|350
Statistika|63|664
Pendidikan Dokter Hewan|72|757
Ilmu Aktuaria|30|308
Antropologi|35|357
Sastra Inggris|87|842
Sastra Jepang|57|539
Ekonomi Islam|47|437
Teknologi Bioproses|38|351
Sosiologi|63|563
Teknik Pertanian dan Biosistem|50|427
Agribisnis|156|1296
Teknik Industri Pertanian|105|777
Administrasi Pendidikan|33|233
Teknik Pengairan|56|390
Pendidikan Bahasa dan Sastra Indonesia|42|284
Pendidikan Bahasa Jepang|27|177
Ilmu Kelautan|54|347
Biologi|56|354
Kimia|63|373
Agroekoteknologi|269|1565
Agribisnis (Kediri)|56|322
Instrumentasi|34|189
Pendidikan Bahasa Inggris|68|374
Agrobisnis Perikanan|54|296
Peternakan|239|1251
Bioinformatika|18|94
Budidaya Perairan|54|276
Industri Peternakan Cerdas|30|147
Manajemen Sumberdaya Perairan|54|262
Bahasa dan Sastra Prancis|33|154
Agroekoteknologi (Kediri)|56|255
Pendidikan Teknologi Informasi|54|244
Peternakan (Kediri)|56|230
Matematika|60|233
Fisika|33|127
Teknologi Hasil Perikanan|60|179
Pemanfaatan Sumberdaya Perikanan|57|167
Seni Rupa Murni|26|70
Akuakultur (Kediri)|56|110
Sosial Ekonomi Perikanan (Kediri)|56|101`,
"Unpad":`Teknik Informatika|35|2487
Bisnis Digital|37|2089
Ilmu Komunikasi|46|2459
Manajemen|50|2230
Psikologi|71|3089
Akuntansi|48|2019
Ilmu Administrasi Bisnis|45|1757
Administrasi Publik|40|1407
Ilmu Hubungan Internasional|42|1468
Farmasi|75|2408
Teknik Geologi|76|2388
Pendidikan Dokter Gigi|46|1428
Ilmu Hukum|132|4054
Antropologi|18|544
Pendidikan Dokter|100|2944
Sosiologi|19|552
Kedokteran Hewan|18|495
Sastra Inggris|42|1139
Ilmu Kesejahteraan Sosial|23|609
Teknik Elektro|42|1095
Teknologi Pangan|58|1494
Hubungan Masyarakat|40|1012
Ilmu Politik|23|573
Ilmu Pemerintahan|29|704
Manajemen Komunikasi|47|1106
Geofisika|22|516
Televisi dan Film|47|1096
Ilmu Keperawatan|82|1885
Teknologi Industri Pertanian|28|599
Sastra Jepang|39|834
Ilmu Aktuaria|19|396
Ilmu Ekonomi|41|825
Agribisnis|58|1020
Administrasi Bisnis (Pangandaran)|18|312
Jurnalistik|47|747
Sastra Jerman|25|390
Sastra Indonesia|37|572
Statistika|46|685
Teknik Pertanian|48|701
Keperawatan (Pangandaran)|23|299
Ekonomi Islam|50|650
Perpustakaan dan Sains Informasi|41|512
Ilmu Kelautan|58|707
Kimia|40|483
Ilmu Komunikasi (Pangandaran)|21|252
Sastra Perancis|30|310
Sastra Arab|50|485
Agroteknologi|134|1297
Biologi|53|480
Sastra Sunda|30|268
Ilmu Sejarah|50|392
Matematika|45|352
Ilmu Peternakan|161|1126
Peternakan (Pangandaran)|18|123
Sastra Rusia|27|174
Perikanan|92|572
Fisika|45|233
Perikanan (Pangandaran)|30|144`,
"Undip":`Kedokteran Gigi|15|986
Keselamatan dan Kesehatan Kerja|41|2565
Bisnis Digital|36|1873
Farmasi|30|1151
Psikologi|120|3327
Teknik Industri|72|1930
Administrasi Bisnis|84|2169
Teknik Geologi|57|1426
Teknik Sipil|75|1836
Informatika|75|1776
Ilmu Komunikasi|84|1946
Kedokteran|90|2042
Gizi|53|1167
Keperawatan|83|1704
Akuntansi|117|2387
Teknik Lingkungan|66|1329
Teknik Mesin|69|1331
Kesehatan Masyarakat|123|2309
Administrasi Publik|75|1383
Teknologi Pangan|72|1296
Teknik Komputer|63|1100
Manajemen|117|2006
Hubungan Internasional|63|1080
Teknik Elektro|69|1181
Arsitektur|66|1027
Hukum|276|4204
Bioteknologi|42|621
Teknik Geodesi|60|838
Agribisnis|66|892
Teknologi dan Bisnis Perikanan dan Kelautan|15|193
Sastra Inggris|65|821
Ilmu Pemerintahan|78|973
Teknik Kimia|75|902
Agroekoteknologi|66|787
Ekonomi|90|1034
Teknik Perkapalan|63|717
Perencanaan Wilayah dan Kota|75|838
Statistika|66|716
Ilmu Perpustakaan|59|627
Bahasa dan Kebudayaan Jepang|59|600
Antropologi Sosial|60|604
Peternakan|105|956
Ekonomi Islam|54|475
Biologi|63|450
Ilmu Kelautan|60|421
Kimia|63|421
Oseanografi|57|374
Akuakultur|45|285
Sastra Indonesia|77|483
Matematika|66|394
Manajemen Sumberdaya Perairan|48|269
Sejarah|62|327
Administrasi Publik (Rembang)|45|237
Perikanan Tangkap|38|179
Teknologi Hasil Perikanan|44|201
Fisika|63|272
Agribisnis (Batang)|30|101`,
"Unhas":`Teknik Pertambangan|58|2065
Teknik Informatika|64|1961
Pendidikan Dokter|132|3172
Pendidikan Dokter Gigi|80|1895
Psikologi|53|1095
Farmasi|90|1746
Teknik Industri|60|1043
Hukum Administrasi Negara|36|613
Teknik Sipil|76|1137
Ilmu Komunikasi|71|1062
Sistem Informasi|58|833
Teknik Geologi|65|914
Ilmu Hukum|178|2477
Ilmu Gizi|75|997
Fisioterapi|47|606
Teknik Metalurgi dan Material|40|508
Administrasi Publik|60|761
Ilmu Keperawatan|87|1062
Manajemen|154|1739
Kesehatan Masyarakat|175|1961
Akuntansi|130|1326
Teknik Lingkungan|65|621
Ilmu Hubungan Internasional|70|667
Teknik Mesin|65|585
Ekonomi dan Bisnis Islam|38|340
Kedokteran Hewan|65|550
Teknik Arsitektur|60|497
Teknik Elektro|95|746
Perencanaan Wilayah dan Kota|50|388
Statistika|44|312
Ilmu Pemerintahan|65|437
Pariwisata|54|360
Ilmu Politik|46|306
Teknik Perkapalan|55|334
Agribisnis|95|576
Ilmu dan Teknologi Pangan|70|408
Sastra Inggris|99|517
Ilmu Aktuaria|53|247
Teknik Pertanian|67|311
Bahasa Mandarin dan Kebudayaan Tiongkok|68|313
Agroteknologi|110|470
Kehutanan|162|677
Ekonomi Pembangunan|135|553
Sastra Arab|45|183
Kimia|55|214
Teknologi Industri Pertanian|45|159
Geofisika|55|189
Teknik Geodesi|36|121
Biologi|66|216
Sastra Jepang|84|267
Teknik Sistem Perkapalan|62|196
Sosiologi|71|219
Sastra Indonesia|75|218
Ilmu Sejarah|46|131
Matematika|44|124
Antropologi|62|161
Teknik Kelautan|77|191
Arkeologi|60|144
Sastra Perancis|17|39
Rekayasa Kehutanan|54|113
Ilmu Tanah|85|170
Agrobisnis Perikanan|76|143
Ilmu Kelautan|122|224
Konservasi Hutan|43|78
Manajemen Sumberdaya Perairan|64|116
Fisika|44|79
Peternakan|225|387
Proteksi Tanaman|82|133
Sastra Daerah|17|26
Pemanfaatan Sumberdaya Perikanan|47|68
Budidaya Perairan|60|86
Teknologi Hasil Perikanan|47|62`,
"Unsri":`Teknik Pertambangan|70|2533
Pendidikan Dokter Gigi|32|1084
Psikologi|32|930
Farmasi|50|1403
Pendidikan Guru Sekolah Dasar|52|1405
Gizi|41|1105
Pendidikan Dokter|100|2107
Teknik Geologi|44|920
Ilmu Keperawatan|48|959
Manajemen|85|1520
Teknik Sipil|70|1118
Akuntansi|85|1329
Teknik Informatika|80|1226
Teknik Mesin|70|1067
Ilmu Kesehatan Masyarakat|100|1510
Kesehatan Lingkungan|41|596
Teknik Elektro|70|1015
Ilmu Komunikasi|89|1266
Sistem Informasi|80|1109
Administrasi Publik|90|1231
Bimbingan dan Konseling|55|704
Pendidikan Bahasa, Sastra Indonesia dan Daerah|40|493
Teknik Pertanian|50|562
Ilmu Hukum|206|2232
Pendidikan Pancasila dan Kewarganegaraan|40|399
Pendidikan Bahasa Inggris|46|417
Teknik Kimia|70|558
Sistem Komputer|80|633
Agribisnis|95|702
Arsitektur|44|319
Pendidikan Biologi|50|338
Agroekoteknologi|50|324
Ekonomi Pembangunan|85|550
Pendidikan Sejarah|44|283
Pendidikan Matematika|48|299
Ilmu Hubungan Internasional|89|554
Pendidikan Ekonomi|40|240
Teknologi Hasil Pertanian|50|289
Pendidikan Jasmani dan Kesehatan|50|276
Sosiologi|75|406
Ilmu Tanah|50|241
Biologi|48|204
Ilmu Kelautan|48|191
Pendidikan Anak Usia Dini|50|190
Peternakan|50|181
Pendidikan Teknik Mesin|50|175
Agronomi|50|161
Proteksi Tanaman|50|160
Pendidikan Masyarakat|50|149
Pendidikan Kimia|50|140
Kimia|48|127
Matematika|48|116
Budidaya Perairan|50|117
Teknologi Hasil Perikanan|50|114
Pendidikan Fisika|50|113
Fisika|48|83`,
"UPNYK":`Teknik Pertambangan|129|4322
Teknik Perminyakan|106|2734
Metalurgi|68|1334
Teknik Geologi|161|2777
Teknik Industri|139|2377
Teknik Lingkungan|99|1619
Ilmu Komunikasi|139|1928
Teknik Informatika|130|1589
Ilmu Administrasi Bisnis|138|1641
Teknik Geofisika|66|784
Sistem Informasi|101|1140
Hubungan Masyarakat|111|1241
Akuntansi|216|2005
Agribisnis|133|1083
Manajemen|354|2832
Teknik Kimia|137|1087
Teknik Geomatika|62|457
Ilmu Tanah|86|595
Ilmu Hubungan Internasional|137|868
Ekonomi Pembangunan|192|1191
Agroteknologi|173|1065`,
"UNS":`Agribisnis|49|860
Agroteknologi|55|801
Akuntansi|53|1681
Arsitektur|39|644
Bahasa Mandarin dan Kebudayaan Tiongkok|23|418
Bahasa Mandarin untuk Komunikasi Bisnis dan Profesional (D4)|30|819
Bimbingan dan Konseling|27|725
Biologi|27|282
Bisnis Digital|41|1860
Demografi dan Pencatatan Sipil (D4)|45|1924
Desain Interior|27|215
Desain Komunikasi Visual|45|694
Desain Mode|30|78
Ekonomi Pembangunan|55|919
Farmasi|24|1386
Fisika|45|179
Hubungan Internasional|27|594
Ilmu Administrasi Negara (Kebumen)|40|160
Ilmu Administrasi Negara|44|1058
Ilmu dan Teknologi Pangan|36|1018
Ilmu Hukum|180|2827
Ilmu Komunikasi|43|1652
Ilmu Lingkungan|27|514
Ilmu Sejarah|26|272
Ilmu Tanah|39|454
Kebidanan|21|413
Kedokteran|73|2520
Keperawatan Anestesiologi (D4)|23|4427
Keselamatan dan Kesehatan Kerja (D4)|43|5660
Kimia|27|261
Manajemen|60|2036
Matematika|54|295
Pemasaran Digital (D4)|36|2690
Pendidikan Administrasi Perkantoran|30|432
Pendidikan Akuntansi|27|294
Pendidikan Bahasa dan Sastra Indonesia dan Daerah|28|502
Pendidikan Bahasa Inggris|27|546
Pendidikan Bahasa Jawa|27|248
Pendidikan Biologi|30|343
Pendidikan Ekonomi|36|349
Pendidikan Fisika|46|124
Pendidikan Geografi|27|238
Pendidikan Guru PAUD|25|204
Pendidikan Guru Sekolah Dasar (Kebumen)|37|427
Pendidikan Guru Sekolah Dasar (Surakarta)|66|1331
Pendidikan IPA|24|206
Pendidikan Jasmani, Kesehatan, dan Rekreasi|48|548
Pendidikan Kepelatihan Olahraga|50|466
Pendidikan Kimia|50|215
Pendidikan Luar Biasa|24|246
Pendidikan Matematika|30|317
Pendidikan Pancasila dan Kewarganegaraan|27|271
Pendidikan Sejarah|27|227
Pendidikan Seni Rupa|40|93
Pendidikan Sosiologi Antropologi|25|309
Pendidikan Teknik Bangunan|45|179
Pendidikan Teknik Informatika dan Komputer|27|433
Pendidikan Teknik Mesin|45|201
Pengelolaan Hutan|30|492
Penyuluhan dan Komunikasi Pertanian|36|381
Perbankan dan Keuangan Digital (D4)|40|2240
Perencanaan Wilayah dan Kota|34|705
Peternakan|76|836
Proteksi Tanaman|40|198
Psikologi|90|2094
Sains Data|18|441
Sastra Arab|26|262
Sastra Jawa|43|150
Sastra Indonesia|26|304
Sastra Inggris|27|613
Seni Rupa|30|62
Sosiologi|45|619
Statistika|33|399
Teknik Elektro|24|828
Teknik Industri|39|1366
Teknik Informatika|45|1579
Teknik Informatika (Kebumen)|26|110
Teknik Kimia|36|559
Teknik Mesin|48|1223
Teknik Sipil|54|1519
Teknologi Pendidikan|30|233
Teknologi Rekayasa Manufaktur (D4)|30|807`,
"UPNVJ":`Akuntansi|160|2254
Ekonomi Pembangunan|60|1085
Ekonomi Syariah|60|760
Farmasi|30|1126
Fisioterapi|35|880
Gizi|70|1165
Hubungan Internasional|120|1264
Hukum|241|2762
Ilmu Komunikasi|181|3832
Ilmu Politik|100|928
Kajian Film, Televisi, dan Media|20|974
Kedokteran|103|2138
Keperawatan|71|1407
Kesehatan Masyarakat|105|2063
Manajemen|161|2386
Sains Data|18|334
Sains Informasi|60|651
Sistem Informasi|105|1844
Teknik Elektro|60|761
Teknik Industri|70|1744
Teknik Informatika|106|1442
Teknik Mesin|71|1000
Teknik Perkapalan|37|658`,
"UNJ":`Administrasi Perkantoran Digital (D4)|44|3198
Akuntansi|59|2350
Akuntansi Sektor Publik (D4)|44|2158
Bimbingan dan Konseling|39|752
Biologi|38|377
Bisnis Digital|54|2408
Desain Mode (D4)|18|782
Fisika|31|151
Geografi|30|484
Hubungan Masyarakat dan Komunikasi Digital (D4)|45|4684
Ilmu Hukum|30|1554
Ilmu Keolahragaan|36|316
Ilmu Komputer|25|1437
Ilmu Komunikasi|24|2780
Kepelatihan Kecabangan Olahraga|41|239
Kimia|30|300
Kosmetik dan Perawatan Kecantikan (D4)|28|1447
Manajemen|71|2601
Manajemen Pelabuhan dan Logistik Maritim (D4)|18|1333
Manajemen Pendidikan|45|540
Matematika|30|240
Olahraga Rekreasi|45|160
Pemasaran Digital (D4)|44|1889
Pendidikan Administrasi Perkantoran|44|688
Pendidikan Agama Islam|45|873
Pendidikan Akuntansi|50|363
Pendidikan Bahasa Arab|60|547
Pendidikan Bahasa Indonesia|36|441
Pendidikan Bahasa Inggris|45|693
Pendidikan Bahasa Jepang|36|617
Pendidikan Bahasa Jerman|37|291
Pendidikan Bahasa Mandarin|27|346
Pendidikan Bahasa Prancis|36|224
Pendidikan Biologi|36|256
Pendidikan Bisnis|45|551
Pendidikan Ekonomi|44|392
Pendidikan Fisika|24|100
Pendidikan Geografi|36|268
Pendidikan Guru PAUD|37|400
Pendidikan Guru Sekolah Dasar|59|1442
Pendidikan IPS|36|267
Pendidikan Jasmani|89|374
Pendidikan Kepelatihan Olahraga|54|313
Pendidikan Kesejahteraan Keluarga|18|212
Pendidikan Khusus|45|253
Pendidikan Kimia|29|116
Pendidikan Masyarakat|45|396
Pendidikan Matematika|36|282
Pendidikan Musik|23|121
Pendidikan Pancasila dan Kewarganegaraan|36|276
Pendidikan Sejarah|36|306
Pendidikan Seni Rupa|23|223
Pendidikan Sosiologi|36|421
Pendidikan Tari|36|158
Pendidikan Tata Boga|18|644
Pendidikan Tata Busana|18|383
Pendidikan Tata Rias|27|598
Pendidikan Teknik Bangunan|29|216
Pendidikan Teknik Elektro|27|259
Pendidikan Teknik Elektronika|27|120
Pendidikan Teknik Informatika dan Komputer|26|513
Pendidikan Teknik Mesin|27|200
Perpustakaan dan Sains Informasi|24|460
Psikologi|135|3621
Rekayasa Keselamatan Kebakaran|18|536
Sastra Indonesia|36|507
Sastra Inggris|60|1259
Seni Kuliner dan Pengolahan Jasa Makanan (D4)|19|1638
Sistem dan Teknologi Informasi|18|1150
Sosiologi|24|637
Statistika|24|444
Teknik Mesin|28|926
Teknologi Pendidikan|41|282
Teknologi Rekayasa Konstruksi Bangunan Gedung (D4)|24|632
Teknologi Rekayasa Manufaktur (D4)|18|415
Teknologi Rekayasa Otomasi (D4)|27|519
Usaha Perjalanan Wisata (D4)|36|1297`,
"UPI":`Administrasi Pendidikan|45|501
Akuntansi|60|1415
Arsitektur|32|659
Bahasa dan Sastra Indonesia|62|585
Bahasa dan Sastra Inggris|48|1045
Bimbingan dan Konseling|37|1146
Biologi|40|398
Bisnis Digital (Tasikmalaya)|44|733
Desain Komunikasi Visual|62|1015
Desain Produk Industri (Tasikmalaya)|36|88
Film dan Televisi|30|474
Fisika|32|153
Gizi|45|1122
Ilmu Ekonomi dan Keuangan Islam|50|547
Ilmu Hukum|40|1258
Ilmu Keolahragaan|68|448
Ilmu Komputer|40|1097
Ilmu Komunikasi|36|1741
Ilmu Pendidikan Agama Islam|40|756
Industri Pariwisata (Sumedang)|98|541
Kedokteran|15|695
Kepelatihan Fisik Olahraga|41|267
Keperawatan|53|1367
Keperawatan (Sumedang)|68|925
Kewirausahaan (Tasikmalaya)|53|307
Kimia|45|374
Logistik Kelautan (Serang)|61|233
Manajemen|60|1655
Manajemen Industri Katering|49|492
Manajemen Pemasaran Pariwisata|36|786
Manajemen Resort dan Leisure|42|582
Matematika|40|342
Mekatronika dan Kecerdasan Buatan (Purwakarta)|48|274
Musik|35|169
Pendidikan Akuntansi|61|494
Pendidikan Bahasa Arab|54|456
Pendidikan Bahasa Inggris|55|720
Pendidikan Bahasa Jepang|55|593
Pendidikan Bahasa Jerman|32|246
Pendidikan Bahasa Korea|36|431
Pendidikan Bahasa Prancis|52|194
Pendidikan Bahasa Sunda|46|315
Pendidikan Bahasa dan Sastra Indonesia|37|509
Pendidikan Biologi|40|361
Pendidikan Bisnis|60|600
Pendidikan Ekonomi|59|331
Pendidikan Fisika|30|107
Pendidikan Geografi|64|279
Pendidikan Guru PAUD (Cibiru)|93|249
Pendidikan Guru PAUD|60|228
Pendidikan Guru PAUD (Serang)|55|77
Pendidikan Guru PAUD (Tasikmalaya)|60|169
Pendidikan Guru PAUD (Purwakarta)|70|120
Pendidikan Guru Sekolah Dasar (Cibiru)|105|988
Pendidikan Guru Sekolah Dasar (Sumedang)|84|785
Pendidikan Guru Sekolah Dasar (Purwakarta)|81|513
Pendidikan Guru Sekolah Dasar (Tasikmalaya)|87|871
Pendidikan Guru Sekolah Dasar (Serang)|121|444
Pendidikan Guru Sekolah Dasar|83|1068
Pendidikan Ilmu Komputer|75|386
Pendidikan IPA|17|166
Pendidikan IPS|46|283
Pendidikan Jasmani, Kesehatan, dan Rekreasi|120|753
Pendidikan Kelautan dan Perikanan (Serang)|54|95
Pendidikan Kepelatihan Olahraga|60|435
Pendidikan Kesejahteraan Keluarga|41|260
Pendidikan Khusus|55|302
Pendidikan Kimia|46|236
Pendidikan Manajemen Perkantoran|77|650
Pendidikan Masyarakat|39|327
Pendidikan Matematika|44|376
Pendidikan Multimedia (Cibiru)|46|310
Pendidikan Pariwisata|42|518
Pendidikan Sejarah|46|396
Pendidikan Seni Musik|48|214
Pendidikan Seni Rupa dan Kerajinan|57|207
Pendidikan Seni Tari|69|183
Pendidikan Sistem dan Teknologi Informasi (Purwakarta)|53|195
Pendidikan Sosiologi|52|444
Pendidikan Tata Boga|44|1118
Pendidikan Tata Busana|43|456
Pendidikan Teknik Arsitektur|51|210
Pendidikan Teknik Bangunan|31|162
Pendidikan Teknik Elektro|53|181
Pendidikan Teknik Mesin|49|292
Pendidikan Teknik Otomasi Industri dan Robotika|38|194
Pendidikan Teknik Otomotif|58|176
Pendidikan Teknologi Agro Industri|35|313
Perpustakaan dan Sains Informasi|38|361
PGSD Pendidikan Jasmani|64|195
PGSD Pendidikan Jasmani (Sumedang)|84|156
Pendidikan Kewarganegaraan|43|255
Psikologi|76|2783
Rekayasa Perangkat Lunak (Cibiru)|69|447
Sains Informasi Geografi|58|436
Sistem Informasi Kelautan (Serang)|60|112
Sistem Telekomunikasi (Purwakarta)|67|226
Survei Pemetaan dan Informasi Geografis (D4)|45|1344
Teknik Elektro|41|686
Teknik Energi Terbarukan|24|323
Teknik Kimia|16|311
Teknik Komputer (Cibiru)|76|492
Teknik Logistik|40|401
Teknik Sipil|46|872
Teknologi Pangan|15|641
Teknologi Pendidikan|54|287`,
"Unnes":`Akuntansi|139|1788
Bimbingan dan Konseling|49|761
Biologi|32|257
Ekonomi dan Keuangan Islam|29|295
Ekonomi Pembangunan|96|815
Farmasi|47|1238
Fisika|38|107
Geografi|75|397
Gizi|57|937
Ilmu Hukum|292|2329
Ilmu Keolahragaan|42|226
Ilmu Komunikasi|43|1478
Ilmu Lingkungan|34|429
Ilmu Politik|84|430
Ilmu Sejarah|30|208
Kedokteran|17|722
Kesehatan Masyarakat|87|2017
Kimia|32|238
Manajemen|152|2011
Matematika|27|159
Pendidikan Seni Musik|33|94
Pendidikan Seni Tari|27|116
Pendidikan Guru PAUD|46|214
Pendidikan Administrasi Perkantoran|40|437
Pendidikan Akuntansi|41|211
Pendidikan Bahasa Arab|30|187
Pendidikan Bahasa dan Sastra Indonesia|66|653
Pendidikan Bahasa dan Sastra Jawa|35|207
Pendidikan Bahasa Inggris|67|561
Pendidikan Bahasa Jepang|40|282
Pendidikan Bahasa Mandarin|19|193
Pendidikan Bahasa Prancis|24|42
Pendidikan Biologi|41|329
Pendidikan Ekonomi|47|487
Pendidikan Fisika|43|113
Pendidikan Geografi|30|213
Pendidikan Guru Sekolah Dasar|190|1919
Pendidikan IPS|50|215
Pendidikan IPA|36|204
Pendidikan Jasmani, Kesehatan, dan Rekreasi|89|810
Pendidikan Jasmani Sekolah Dasar|31|232
Pendidikan Kepelatihan Olahraga|65|421
Pendidikan Kesejahteraan Keluarga|16|112
Pendidikan Kimia|43|147
Pendidikan Matematika|59|423
Pendidikan Nonformal|31|72
Pendidikan Pancasila dan Kewarganegaraan|47|325
Pendidikan Sejarah|31|191
Pendidikan Seni Rupa|33|76
Pendidikan Sosiologi dan Antropologi|45|373
Pendidikan Tata Boga|37|574
Pendidikan Tata Busana|31|335
Pendidikan Tata Kecantikan|39|432
Pendidikan Teknik Bangunan|28|126
Pendidikan Teknik Elektro|27|125
Pendidikan Teknik Informatika dan Komputer|39|365
Pendidikan Teknik Mesin|29|164
Pendidikan Teknik Otomotif|28|179
Psikologi|73|1471
Sastra Indonesia|31|268
Sastra Inggris|59|576
Sastra Jawa|15|75
Sastra Prancis|38|119
Seni Rupa|45|143
Sistem Informasi|37|761
Statistika dan Sains Data|29|296
Teknik Arsitektur|52|556
Teknik Elektro|51|700
Teknik Informatika|62|1362
Teknik Kimia|50|381
Teknik Komputer|21|429
Teknik Mesin|60|971
Teknik Sipil|58|980
Teknologi Pendidikan|41|198`,
"Unesa":`Administrasi Negara (D4)|75|4281
Agribisnis Digital|33|289
Akuakultur|37|92
Akuntansi|119|1552
Akuntansi (Magetan)|34|229
Analisis Performa Olahraga (D4)|55|95
Bimbingan dan Konseling|108|907
Bimbingan dan Konseling (Magetan)|37|316
Biologi|85|444
Biosains Hewan|38|59
Bisnis Digital|157|1621
Desain Grafis (D4)|37|613
Desain Komunikasi Visual|81|746
Ekonomi|121|838
Ekonomi Islam|125|561
Film dan Animasi|31|84
Fisika|46|138
Fisioterapi|15|674
Gizi|61|1399
Hubungan Internasional|56|538
Ilmu Administrasi Negara|108|1145
Ilmu Administrasi Negara (Magetan)|42|343
Ilmu Hukum|165|1842
Ilmu Hukum (Magetan)|83|417
Ilmu Keolahragaan|91|286
Ilmu Komunikasi|92|1712
Ilmu Komunikasi (Magetan)|68|479
Ilmu Politik|98|450
Kebidanan|16|301
Kecerdasan Artifisial|31|210
Kedokteran|15|767
Kepelatihan Olahraga (D4)|42|619
Keperawatan|16|984
Kimia|67|320
Manajemen|105|1970
Manajemen (Magetan)|67|601
Manajemen Informatika (D4)|72|1668
Manajemen Olahraga|42|131
Manajemen Pendidikan|125|440
Masase|50|38
Matematika|94|287
Musik|43|84
Pariwisata|34|537
Pendidikan Administrasi Perkantoran|132|686
Pendidikan Akuntansi|84|367
Pendidikan Bahasa dan Sastra Indonesia|105|749
Pendidikan Bahasa dan Sastra Indonesia (Magetan)|40|219
Pendidikan Bahasa dan Sastra Jawa|56|259
Pendidikan Bahasa Inggris|111|715
Pendidikan Bahasa Jepang|114|499
Pendidikan Bahasa Jerman|39|117
Pendidikan Bahasa Mandarin|66|332
Pendidikan Biologi|117|452
Pendidikan Bisnis|56|321
Pendidikan Ekonomi|82|303
Pendidikan Fisika|66|149
Pendidikan Geografi|91|353
Pendidikan Guru PAUD|128|376
Pendidikan Guru PAUD (Magetan)|26|48
Pendidikan Guru Sekolah Dasar|145|1772
Pendidikan Guru Sekolah Dasar (Magetan)|64|633
Pendidikan IPA|106|405
Pendidikan IPS|91|356
Pendidikan Jasmani, Kesehatan, dan Rekreasi|110|760
Pendidikan Jasmani, Kesehatan, dan Rekreasi (Magetan)|44|223
Pendidikan Kepelatihan Olahraga|141|618
Pendidikan Kepelatihan Olahraga (Magetan)|35|88
Pendidikan Kimia|73|227
Pendidikan Luar Biasa|64|217
Pendidikan Luar Sekolah|77|125
Pendidikan Matematika|125|405
Pendidikan Matematika (Magetan)|42|161
Pendidikan Pancasila dan Kewarganegaraan|85|361
Pendidikan Sejarah|97|332
Pendidikan Seni Drama, Tari, dan Musik|45|129
Pendidikan Seni Rupa|47|150
Pendidikan Tata Boga|133|602
Pendidikan Tata Busana|116|366
Pendidikan Tata Rias|76|602
Pendidikan Tata Rias (Magetan)|37|186
Pendidikan Teknik Bangunan|52|162
Pendidikan Teknik Elektro|60|172
Pendidikan Teknik Mesin|61|177
Pendidikan Teknologi Informasi|100|286
Perencanaan Wilayah dan Kota|45|453
Produksi Media (D4)|52|1090
Psikologi|173|2633
Sains Aktuaria|52|123
Sains Data|65|722
Sastra Indonesia|103|417
Sastra Inggris|91|721
Sastra Inggris (Magetan)|37|165
Sastra Jerman|49|180
Seni Rupa Murni|27|73
Sistem Informasi|85|1005
Sosiologi|125|656
Tata Boga (D4)|81|1847
Tata Busana (D4)|83|700
Teknik Elektro|86|889
Teknik Informatika|88|1364
Teknik Listrik (D4)|47|478
Teknik Mesin (D4)|40|991
Teknik Mesin|92|1068
Teknik Sipil (D4)|58|1715
Teknik Sipil|105|1177
Teknologi Pangan dan Hasil Pertanian|37|507
Teknologi Pendidikan|92|343
Teknologi Pendidikan (Magetan)|37|78
Teknologi Rekayasa Otomotif (D4)|54|221
Transportasi (D4)|47|487`,
"Polnep":`Akuntansi Perpajakan (D4)|33|433
Administrasi Negara (D4)|89|1075
Administrasi Bisnis (D3)|90|1113
Teknik Informatika (D3)|72|823
Perbankan dan Keuangan Digital (D4)|35|309
Teknik Sipil (D3)|70|573
Akuntansi (D3)|101|677
Teknik Mesin (D4)|41|296
Budidaya Tanaman Perkebunan (D4)|46|188
Teknik Mesin (D3)|43|260
Teknik Listrik (D3)|38|178
Manajemen Perkebunan (D4)|47|190
Akuntansi Sektor Publik (D4)|96|385
Teknologi Rekayasa Sistem Elektronika (D4)|37|141
Arsitektur (D3)|62|221
Arsitektur Bangunan Gedung (D4)|61|159
Administrasi Bisnis Otomotif (D4)|43|118
Perencanaan Perumahan dan Pemukiman (D4)|70|180
Teknologi Rekayasa Konstruksi Jalan dan Jembatan (D4)|48|67
Budidaya Perikanan (D3)|42|79
Pengelolaan Usaha Rekreasi (D4)|30|57
Pengolahan Hasil Perkebunan Terpadu (D4)|59|99
Desain Kawasan Binaan (D4)|39|30
Pengelolaan Hasil Perkebunan (Sanggau) (D3)|30|27
Pengolahan dan Penyimpanan Hasil Perikanan (D4)|33|22
Teknologi Penangkapan Ikan (D3)|32|20
Teknologi Pengolahan Hasil Perkebunan (Kapuas Hulu) (D3)|41|19
Akuntansi (Sanggau) (D3)|44|21
Teknologi Mesin (Sanggau) (D3)|19|7
Teknologi Informasi (Sukamara) (D3)|24|8
Teknik Sipil (Kapuas Hulu) (D3)|60|11
Teknologi Budidaya Perikanan (Kapuas Hulu) (D3)|17|6
Budi Daya Ikan (Sukamara) (D3)|16|2
Akuntansi Sektor Publik (Sukamara) (D4)|39|2`};
// RERATA: rata-rata skor UTBK peserta diterima, skala rata-rata 7 subtes. Rerata SNPMB 2024 digeser +8 (beda rata-rata 7 kampus ke survei 2026),
// dirata-rata dengan median survei @TakanashiKim 2026, lalu +20 karena surveinya memakai cara dibagi 8. ITS dan Undip hanya dari SNPMB, Unhas hanya dari survei, UNS hanya dari SNPMB, Unesa dari rerata 2026 per prodi (impresiupdate.id).
const RERATA={ITB:748,UI:727,UGM:719,ITS:702,Unair:684,Undip:681,Unpad:677,UB:662,UPNYK:655,Unhas:620,UNS:654,UPNVJ:650,Unnes:621,UNJ:620,Unesa:590};
// SNBP kampus lain: kursi dibanding peminat 2025 (kampusimpian.com, mengutip SNPMB), dibatasi 99.
// KETAT: prodi|keketatan SNBP %|keketatan mandiri %. UI: SNBP dan SIMAK 2026 (simak.ui.ac.id). Unair: SNBP 2025, mandiri 2025, Kedokteran SNBP 2026. Undip: mandiri = kursi 2026 / pendaftar 2025
const KETAT=`UGM: Kedokteran|2.68|1.04
UI: Akuntansi|4.3|1.92
UI: Antropologi Sosial|7.14|4.87
UI: Arkeologi Indonesia|10.74|8.9
UI: Arsitektur|4.72|3.72
UI: Arsitektur Interior|3.89|3.08
UI: Bahasa dan Kebudayaan Korea|5.58|6
UI: Biologi|7.87|6.55
UI: Bisnis Islam|4.17|3.27
UI: Farmasi|5.35|4.45
UI: Fisika|13.53|11.66
UI: Geofisika|8.25|5.79
UI: Geografi|10|9.77
UI: Geologi|6.35|3.96
UI: Gizi|3.49|3.66
UI: Ilmu Administrasi Fiskal|7.53|2.79
UI: Ilmu Administrasi Negara|9.88|3.31
UI: Ilmu Administrasi Niaga|7.17|2.23
UI: Aktuaria|4.29|3.86
UI: Ilmu Ekonomi|5.12|3.1
UI: Ilmu Ekonomi Islam|4.88|4.95
UI: Ilmu Filsafat|11.35|15.34
UI: Ilmu Hubungan Internasional|2.01|1.25
UI: Ilmu Hukum|6.75|3.03
UI: Ilmu Keperawatan|7.81|5.06
UI: Ilmu Kesehatan Masyarakat|8.88|3.05
UI: Ilmu Kesejahteraan Sosial|5.13|2.65
UI: Ilmu Komputer|5.95|5.16
UI: Ilmu Komunikasi|3.24|0.93
UI: Ilmu Perpustakaan|4.79|4.15
UI: Ilmu Politik|4.47|2.61
UI: Ilmu Psikologi|5.02|2.02
UI: Ilmu Sejarah|5.93|10.14
UI: Kesehatan Lingkungan|4.68|2.83
UI: Keselamatan dan Kesehatan Kerja|3.08|1.91
UI: Kimia|11.81|8.88
UI: Kriminologi|2.23|2.32
UI: Manajemen|4.44|1.4
UI: Matematika|5.82|6.1
UI: Pendidikan Dokter|2.76|0.42
UI: Pendidikan Dokter Gigi|5.34|1.62
UI: Sastra Arab|4.48|9.59
UI: Sastra Belanda|10.53|10.99
UI: Sastra Cina|3.8|4.23
UI: Sastra Jawa|19.75|36.49
UI: Sastra Indonesia|5.48|7.55
UI: Sastra Inggris|3.14|2.89
UI: Sastra Jepang|5.99|6.18
UI: Sastra Jerman|6.67|7.18
UI: Sastra Perancis|8.21|6.98
UI: Sastra Rusia|18.82|14.45
UI: Sistem Informasi|7.81|3.9
UI: Sosiologi|3.76|2.86
UI: Statistika|5.37|3.89
UI: Teknik Biomedis|3.24|3.3
UI: Teknologi Bioproses|5.38|4.08
UI: Teknik Elektro|5.81|3.59
UI: Teknik Industri|7.07|2.3
UI: Teknik Kimia|8.15|3.88
UI: Teknik Komputer|5.31|6.3
UI: Teknik Lingkungan|6.67|2.28
UI: Teknik Mesin|7.92|3.4
UI: Teknik Metalurgi dan Material|7.8|2.2
UI: Teknik Perkapalan|11.16|4.51
UI: Teknik Sipil|8.16|3.43
Unair: Kedokteran|4.08|
Unair: Farmasi|4.31|
Unair: Keperawatan|5.19|43.86
Unair: Sistem Informasi|5.31|
Unair: Teknik Biomedis|5.44|
Unair: Teknik Industri|5.66|
Unair: Kedokteran Gigi|6.36|
Unair: Gizi|7.12|
Unair: Kebidanan|7.37|59.76
Unair: Kedokteran (Banyuwangi)|7.8|
Unair: Kesehatan Masyarakat|8.02|
Unair: Teknik Lingkungan|8.27|
Unair: Teknik Elektro|8.3|
Unair: Teknologi Sains Data|9.38|31.03
Unair: Akuakultur|27.22|52.34
Unair: Teknik Robotika dan Kecerdasan Buatan|11.07|
Unair: Statistika|11.25|
Unair: Kimia|11.72|
Unair: Kesehatan Masyarakat (Banyuwangi)|11.79|52.34
Unair: Biologi|11.95|40.85
Unair: Kedokteran Hewan|12.79|
Unair: Matematika|14.02|45.33
Unair: Kedokteran Hewan (Banyuwangi)|15.27|36.36
Unair: Rekayasa Nanoteknologi|18.45|53.01
Unair: Fisika|20.66|52.94
Unair: Teknologi Hasil Perikanan|24.02|
Unair: Akuakultur (Banyuwangi)|36.62|
Unair: Ilmu Komunikasi|4.75|
Unair: Psikologi|5.16|
Unair: Akuntansi|5.27|
Unair: Manajemen|6.29|
Unair: Ilmu Hubungan Internasional|6.3|
Unair: Administrasi Publik|6.48|
Unair: Ilmu Hukum|7.25|
Unair: Bahasa dan Sastra Jepang|12.71|51.47
Unair: Ilmu Ekonomi|12.76|
Unair: Ilmu Politik|12.95|21.6
Unair: Antropologi|13.33|43.75
Unair: Bahasa dan Sastra Inggris|13.52|38.57
Unair: Ilmu Informasi dan Perpustakaan|15.81|51.72
Unair: Sosiologi|15.83|34.87
Unair: Bahasa dan Sastra Indonesia|16.08|48.61
Unair: Ekonomi Islam|17.99|40.1
Unair: Ilmu Sejarah|22.52|53.19
Undip: Hukum|9.4|6.86
Undip: Ekonomi|10.13|8.01
Undip: Ekonomi Islam|11.76|7.96
Undip: Manajemen|5.12|4.36
Undip: Bisnis Digital|3.03|2.15
Undip: Akuntansi|4.89|5.53
Undip: Administrasi Publik (Rembang)|13.89|21.37
Undip: Administrasi Publik|6.43|5.3
Undip: Administrasi Bisnis|4.28|3.64
Undip: Hubungan Internasional|7.39|3.88
Undip: Ilmu Pemerintahan|9.3|6.76
Undip: Ilmu Komunikasi|4.83|3.45
Undip: Ilmu Perpustakaan|10.37|14.37
Undip: Sastra Indonesia|11.17|15.92
Undip: Sastra Inggris|6.21|6.26
Undip: Bahasa dan Kebudayaan Jepang|9.87|14.35
Undip: Sejarah|13.46|13.9
Undip: Antropologi Sosial|10.42|8.69
Undip: Psikologi|4.15|4.05
Undip: Kesehatan Masyarakat|5.73|6.12
Undip: Keselamatan dan Kesehatan Kerja|2.17|2.62
Undip: Kedokteran|4.95|1.82
Undip: Kedokteran Gigi|1.96|0.91
Undip: Gizi|4|5.82
Undip: Keperawatan|3.19|13.31
Undip: Farmasi|1.99|2.55
Undip: Teknologi Pangan|4.96|4.7
Undip: Agribisnis|7.57|6.25
Undip: Agroekoteknologi|7.96|7.53
Undip: Agribisnis (Batang)|28.99|24.63
Undip: Peternakan|13.06|12.07
Undip: Matematika|13.52|20.18
Undip: Fisika|22.03|25.3
Undip: Biologi|12.68|15.64
Undip: Kimia|14.84|14.19
Undip: Statistika|7.42|12
Undip: Bioteknologi|5.58|8.7
Undip: Informatika|3.86|9.65
Undip: Oseanografi|16.59|22.28
Undip: Ilmu Kelautan||14.71
Undip: Manajemen Sumberdaya Perairan|13.57|21.87
Undip: Akuakultur|12.56|20.27
Undip: Teknologi Hasil Perikanan|12.57|19.11
Undip: Perikanan Tangkap|15.38|28.11
Undip: Teknologi dan Bisnis Perikanan dan Kelautan|11.76|7.63
Undip: Teknik Elektro|8.52|6.91
Undip: Teknik Mesin|7.03|6.15
Undip: Teknik Sipil|6.51|4.46
Undip: Arsitektur|8.45|9.48
Undip: Teknik Kimia|8.83|7.87
Undip: Teknik Lingkungan|7.16|5.54
Undip: Teknik Industri|4.95|3
Undip: Teknik Geodesi|11.55|9.18
Undip: Teknik Geologi|6.49|4.1
Undip: Perencanaan Wilayah dan Kota|10.47|9.59
Undip: Teknik Perkapalan|14.63|12.04
Undip: Teknik Komputer|7.05|9.11
ITB: Teknik Pertambangan dan Perminyakan, FTTM (Cirebon)|6.67|
ITB: STEI Komputasi|3.78|
ITB: Sekolah Bisnis dan Manajemen, SBM|4.75|
ITB: Teknik Pertambangan dan Perminyakan, FTTM|4.93|
ITB: FTSL Infrastruktur Sumber Daya Air dan Sanitasi Lingkungan|10.98|
ITB: Teknik Mesin dan Dirgantara, FTMD|8.23|
ITB: FTI Rekayasa Industri|7.12|
ITB: STEI Rekayasa|7.73|
ITB: Ilmu dan Teknologi Kebumian, FITB|14.08|
ITB: Sekolah Farmasi, SF|6.31|
ITB: FTSL Infrastruktur Sipil, Lingkungan, dan Kelautan|12.62|
ITB: Teknologi Industri, FTI (Cirebon)|5.87|
ITB: Seni Rupa dan Desain, FSRD|8.86|
ITB: FTI Sistem dan Proses|12.35|
ITB: Ilmu dan Teknologi Kebumian, FITB (Cirebon)|10.92|
ITB: SITH Rekayasa|19.53|
ITB: FMIPA Matematika|13.14|
ITB: SITH Sains|12.82|
ITB: SITH (Cirebon)|9.77|
ITB: FMIPA IPA|18.99|
ITB: Seni Rupa dan Desain, FSRD (Cirebon)|23.5|
UGM: Ilmu Komunikasi|3.77|
UGM: Psikologi|4.72|
UGM: Ilmu Hubungan Internasional|4.66|
UGM: Teknologi Informasi|3.72|
UGM: Manajemen|4.12|
UGM: Akuntansi|4.02|
UGM: Ilmu Komputer|3.95|
UGM: Pariwisata|5.04|
UGM: Teknik Industri|5.55|
UGM: Teknik Sipil|5.77|
UGM: Hukum|6.56|
UGM: Manajemen dan Kebijakan Publik|9.16|
UGM: Teknik Geologi|9.05|
UGM: Pembangunan Sosial dan Kesejahteraan|8.76|
UGM: Arsitektur|5.88|
UGM: Gizi|4.6|
UGM: Sastra Inggris|5.9|
UGM: Teknik Biomedis|6.55|
UGM: Teknik Infrastruktur Lingkungan|8.02|
UGM: Teknologi Pangan dan Hasil Pertanian|6.48|
UGM: Politik dan Pemerintahan|10.21|
UGM: Kedokteran Gigi|7.53|
UGM: Bahasa dan Kebudayaan Korea|8.04|
UGM: Ilmu Keperawatan|4.66|
UGM: Teknik Nuklir|6.28|
UGM: Ilmu Ekonomi|9.4|
UGM: Bahasa dan Kebudayaan Jepang|8.49|
UGM: Farmasi|5.21|
UGM: Teknik Elektro|7.44|
UGM: Statistika|6.47|
UGM: Teknik Mesin|9.29|
UGM: Ilmu Aktuaria|6.34|
UGM: Mikrobiologi Pertanian|7.8|
UGM: Ekonomi Pertanian dan Agribisnis|11.39|
UGM: Sosiologi|10.39|
UGM: Teknik Kimia|8.45|
UGM: Perencanaan Wilayah dan Kota|8.7|
UGM: Sastra Arab|7.81|
UGM: Penyuluhan dan Komunikasi Pertanian|9.57|
UGM: Pembangunan Wilayah|11.54|
UGM: Bahasa dan Sastra Indonesia|9.78|
UGM: Geofisika|9.95|
UGM: Arkeologi|11.41|
UGM: Higiene Gigi|9.94|
UGM: Bahasa dan Sastra Prancis|13.86|
UGM: Teknik Geodesi|15.02|
UGM: Antropologi Budaya|14.56|
UGM: Teknik Sumber Daya Air|14.15|
UGM: Matematika|9.62|
UGM: Ilmu Tanah|13.77|
UGM: Geografi Lingkungan|10.6|
UGM: Bahasa, Sastra, dan Budaya Jawa|14.15|
UGM: Teknik Pertanian|14.92|
UGM: Sejarah|10.14|
UGM: Kedokteran Hewan|15.42|
UGM: Elektronika dan Instrumentasi|14.59|
UGM: Teknologi Industri Pertanian|15.63|
UGM: Agronomi|16.22|
UGM: Teknik Fisika|15.97|
UGM: Teknologi Hasil Perikanan|16.67|
UGM: Kartografi dan Penginderaan Jauh|18.18|
UGM: Kehutanan|19.27|
UGM: Ilmu dan Industri Peternakan|24.66|
UGM: Kimia|16.85|
UGM: Proteksi Tanaman|10.31|
UGM: Filsafat|22.73|
UGM: Manajemen Sumberdaya Akuatik|20.91|
UGM: Akuakultur|19.49|
UGM: Biologi|19.77|
UGM: Fisika|14.09|
ITS: Teknik Sipil (D4)|7.03|
ITS: Bisnis Digital|3.17|
ITS: Kedokteran|2.6|
ITS: Rekayasa Kecerdasan Artifisial|3.96|
ITS: Teknik Informatika|4.19|
ITS: Manajemen Bisnis|5.39|
ITS: Teknik Industri|4.73|
ITS: Teknik Mesin|6.15|
ITS: Statistika Bisnis (D4)|14.6|
ITS: Teknologi Rekayasa Kimia Industri (D4)|13.25|
ITS: Rekayasa Keselamatan Proses|7.14|
ITS: Teknik Sipil|5.03|
ITS: Teknik Lingkungan|6.36|
ITS: Teknik Elektro|6.94|
ITS: Teknik Lepas Pantai|5.54|
ITS: Teknologi Rekayasa Konversi Energi (D4)|11.17|
ITS: Arsitektur|6.19|
ITS: Analitika Logistik Terapan (D4)|34.48|
ITS: Rekayasa Perangkat Lunak|6.42|
ITS: Teknik Pangan|6.18|
ITS: Sistem Informasi|5.73|
ITS: Sains Data|4.79|
ITS: Inovasi Digital|10|
ITS: Teknik Komputer|6.45|
ITS: Teknologi Rekayasa Manufaktur (D4)|13.22|
ITS: Teknik Material|8.79|
ITS: Teknik Biomedik|7.57|
ITS: Teknik Geofisika|6.34|
ITS: Teknik Kimia|6.66|
ITS: Bioteknologi|7.89|
ITS: Desain Komunikasi Visual|7.31|
ITS: Teknologi Kedokteran|9.27|
ITS: Teknik Perkapalan|8.19|
ITS: Teknologi Rekayasa Otomasi (D4)|15.49|
ITS: Teknologi Informasi|6.58|
ITS: Teknik Telekomunikasi|10.06|
ITS: Teknologi Rekayasa Instrumentasi (D4)|15.87|
ITS: Perencanaan Wilayah dan Kota|10.9|
ITS: Teknik Geomatika|8.9|
ITS: Teknik Kelautan|9.88|
ITS: Teknologi Rekayasa Konstruksi Bangunan Air (D4)|19.66|
ITS: Teknik Sistem Perkapalan|11.67|
ITS: Sains Aktuaria|8.92|
ITS: Teknik Transportasi Laut|11.35|
ITS: Statistika|10.18|
ITS: Teknik Sistem Perkapalan (gelar ganda ITS–Jerman)|13.04|
ITS: Sains Komunikasi|9.89|
ITS: Sains Analitik dan Instrumentasi Kimia|7.95|
ITS: Studi Pembangunan|16.67|
ITS: Desain Interior|12.83|
ITS: Teknik Fisika|13.25|
ITS: Desain Produk Industri|13.57|
ITS: Biologi|20.11|
ITS: Kimia|19.48|
ITS: Matematika|25.56|
ITS: Fisika|32.08|
UB: Kedokteran|4.81|
UB: Farmasi|2.99|
UB: Pendidikan Dokter Gigi|5.72|
UB: Psikologi|5.81|
UB: Ilmu Komunikasi|6.37|
UB: Kewirausahaan|6.69|
UB: Teknik Industri|5.38|
UB: Teknik Informatika|5.55|
UB: Ilmu Gizi|5.38|
UB: Teknik Sipil|7.07|
UB: Kehutanan|6.99|
UB: Sains Data|4.7|
UB: Pariwisata|7.17|
UB: Administrasi Bisnis|6.58|
UB: Manajemen|7.32|
UB: Teknik Lingkungan|8.6|
UB: Ilmu Keperawatan|4.8|
UB: Sastra Cina|6.81|
UB: Teknik Mesin|10.16|
UB: Sistem Informasi|7.64|
UB: Arsitektur|8.98|
UB: Ilmu Hukum|10.36|
UB: Teknik Geofisika|7.72|
UB: Teknologi Pangan|5.96|
UB: Perencanaan Wilayah dan Kota|10.54|
UB: Teknik Elektro|10.11|
UB: Teknik Kimia|7.96|
UB: Hubungan Internasional|9.3|
UB: Perpajakan|8.99|
UB: Administrasi Publik|10.75|
UB: Akuntansi|7.93|
UB: Ekonomi, Keuangan dan Perbankan|8.02|
UB: Teknologi Informasi|8.66|
UB: Kebidanan|7.59|
UB: Ilmu Pemerintahan|12.26|
UB: Ilmu Politik|14.73|
UB: Teknik Komputer|11.43|
UB: Ekonomi Pembangunan|9.83|
UB: Bioteknologi|8.51|
UB: Ilmu Perpustakaan|12.5|
UB: Statistika|11.4|
UB: Pendidikan Dokter Hewan|12.87|
UB: Ilmu Aktuaria|8.03|
UB: Antropologi|9.8|
UB: Sastra Inggris|11.27|
UB: Sastra Jepang|11.82|
UB: Ekonomi Islam|11.97|
UB: Teknologi Bioproses|9.77|
UB: Sosiologi|12.39|
UB: Teknik Pertanian dan Biosistem|13.31|
UB: Agribisnis|15.95|
UB: Teknik Industri Pertanian|15.95|
UB: Administrasi Pendidikan|14.67|
UB: Teknik Pengairan|19.07|
UB: Pendidikan Bahasa dan Sastra Indonesia|11.96|
UB: Pendidikan Bahasa Jepang|16.51|
UB: Ilmu Kelautan|20.2|
UB: Biologi|18.14|
UB: Kimia|14.84|
UB: Agroekoteknologi|24.06|
UB: Agribisnis (Kediri)|11.24|
UB: Instrumentasi|18.35|
UB: Pendidikan Bahasa Inggris|15.05|
UB: Agrobisnis Perikanan|24.31|
UB: Peternakan|22.51|
UB: Budidaya Perairan|24.65|
UB: Manajemen Sumberdaya Perairan|33.61|
UB: Bahasa dan Sastra Prancis|27.4|
UB: Agroekoteknologi (Kediri)|12.5|
UB: Pendidikan Teknologi Informasi|22.64|
UB: Peternakan (Kediri)|14.43|
UB: Matematika|20.1|
UB: Fisika|23.4|
UB: Teknologi Hasil Perikanan|27.21|
UB: Pemanfaatan Sumberdaya Perikanan|21.74|
UB: Seni Rupa Murni|31.91|
UB: Akuakultur (Kediri)|25.69|
UB: Sosial Ekonomi Perikanan (Kediri)|29.17|
Unpad: Teknik Informatika|1.45|
Unpad: Bisnis Digital|2.39|
Unpad: Ilmu Komunikasi|1.95|
Unpad: Manajemen|1.93|
Unpad: Psikologi|2.27|
Unpad: Akuntansi|2.24|
Unpad: Ilmu Administrasi Bisnis|2.99|
Unpad: Administrasi Publik|3.43|
Unpad: Ilmu Hubungan Internasional|3.46|
Unpad: Farmasi|2.08|
Unpad: Teknik Geologi|4.77|
Unpad: Pendidikan Dokter Gigi|4.26|
Unpad: Ilmu Hukum|4.71|
Unpad: Antropologi|2.79|
Unpad: Pendidikan Dokter|4.2|
Unpad: Sosiologi|2.6|
Unpad: Kedokteran Hewan|4.1|
Unpad: Sastra Inggris|3.25|
Unpad: Ilmu Kesejahteraan Sosial|4.02|
Unpad: Teknik Elektro|4.36|
Unpad: Teknologi Pangan|3.67|
Unpad: Hubungan Masyarakat|5.71|
Unpad: Ilmu Politik|3.97|
Unpad: Ilmu Pemerintahan|4.35|
Unpad: Manajemen Komunikasi|4.57|
Unpad: Geofisika|4.39|
Unpad: Televisi dan Film|5.96|
Unpad: Ilmu Keperawatan|2.04|
Unpad: Teknologi Industri Pertanian|5.68|
Unpad: Sastra Jepang|4.63|
Unpad: Ilmu Aktuaria|3.53|
Unpad: Ilmu Ekonomi|7.45|
Unpad: Agribisnis|6.53|
Unpad: Administrasi Bisnis (Pangandaran)|2.96|
Unpad: Jurnalistik|7.84|
Unpad: Sastra Jerman|10.17|
Unpad: Statistika|5.42|
Unpad: Teknik Pertanian|12.46|
Unpad: Keperawatan (Pangandaran)|3.41|
Unpad: Ekonomi Islam|9.51|
Unpad: Perpustakaan dan Sains Informasi|9.73|
Unpad: Ilmu Kelautan|13.78|
Unpad: Kimia|7.03|
Unpad: Ilmu Komunikasi (Pangandaran)|5.33|
Unpad: Sastra Perancis|16.36|
Unpad: Sastra Arab|15.19|
Unpad: Agroteknologi|11.19|
Unpad: Biologi|6.88|
Unpad: Sastra Sunda|19.31|
Unpad: Ilmu Sejarah|13.1|
Unpad: Matematika|6.44|
Unpad: Ilmu Peternakan|25.19|
Unpad: Peternakan (Pangandaran)|16.53|
Unpad: Sastra Rusia|18.75|
Unpad: Perikanan|21.78|
Unpad: Fisika|16.41|
Unpad: Perikanan (Pangandaran)|21.74|
Unhas: Teknik Pertambangan|1.45|
Unhas: Teknik Informatika|1.85|
Unhas: Pendidikan Dokter|4.37|
Unhas: Pendidikan Dokter Gigi|4.84|
Unhas: Psikologi|5.15|
Unhas: Farmasi|2.86|
Unhas: Teknik Industri|3.31|
Unhas: Hukum Administrasi Negara|9.05|
Unhas: Teknik Sipil|4.59|
Unhas: Ilmu Komunikasi|5.33|
Unhas: Sistem Informasi|3.58|
Unhas: Teknik Geologi|4.27|
Unhas: Ilmu Hukum|7.92|
Unhas: Ilmu Gizi|3.8|
Unhas: Fisioterapi|5.61|
Unhas: Teknik Metalurgi dan Material|7.11|
Unhas: Administrasi Publik|6.63|
Unhas: Manajemen|5.06|
Unhas: Akuntansi|6.74|
Unhas: Teknik Lingkungan|6.61|
Unhas: Ilmu Hubungan Internasional|9.28|
Unhas: Teknik Mesin|9.97|
Unhas: Ekonomi dan Bisnis Islam|9.76|
Unhas: Kedokteran Hewan|13.47|
Unhas: Teknik Arsitektur|7.77|
Unhas: Teknik Elektro|9.71|
Unhas: Perencanaan Wilayah dan Kota|8.08|
Unhas: Statistika|6.39|
Unhas: Ilmu Pemerintahan|11.93|
Unhas: Pariwisata|9.44|
Unhas: Teknik Perkapalan|13.21|
Unhas: Agribisnis|14.81|
Unhas: Ilmu dan Teknologi Pangan|11.64|
Unhas: Sastra Inggris|19.3|
Unhas: Ilmu Aktuaria|7.89|
Unhas: Teknik Pertanian|15|
Unhas: Bahasa Mandarin dan Kebudayaan Tiongkok|20.45|
Unhas: Agroteknologi|22.28|
Unhas: Kehutanan|24.03|
Unhas: Ekonomi Pembangunan|14.12|
Unhas: Sastra Arab|30.95|
Unhas: Kimia|10.84|
Unhas: Teknologi Industri Pertanian|24.11|
Unhas: Geofisika|12.12|
Unhas: Teknik Geodesi|26.32|
Unhas: Biologi|15.85|
Unhas: Sastra Jepang|37.97|
Unhas: Teknik Sistem Perkapalan|37.3|
Unhas: Sosiologi|23.57|
Unhas: Sastra Indonesia|36.18|
Unhas: Ilmu Sejarah|33.63|
Unhas: Matematika|12.58|
Unhas: Antropologi|20.83|
Unhas: Teknik Kelautan|23.48|
Unhas: Arkeologi|34.65|
Unhas: Sastra Perancis|99|
Unhas: Rekayasa Kehutanan|47.13|
Unhas: Ilmu Tanah|34.09|
Unhas: Agrobisnis Perikanan|43.42|
Unhas: Ilmu Kelautan|44.72|
Unhas: Konservasi Hutan|34.41|
Unhas: Manajemen Sumberdaya Perairan|50|
Unhas: Fisika|20.45|
Unhas: Peternakan|90|
Unhas: Proteksi Tanaman|42.16|
Unhas: Sastra Daerah|86.96|
Unhas: Pemanfaatan Sumberdaya Perikanan|99|
Unhas: Budidaya Perairan|53.23|
Unhas: Teknologi Hasil Perikanan|44|
Unsri: Teknik Pertambangan|2.25|
Unsri: Pendidikan Dokter Gigi|2.7|
Unsri: Psikologi|3.05|
Unsri: Farmasi|1.93|
Unsri: Pendidikan Guru Sekolah Dasar|1.38|
Unsri: Gizi|2.7|
Unsri: Pendidikan Dokter|4.44|
Unsri: Teknik Geologi|4.17|
Unsri: Ilmu Keperawatan|2.59|
Unsri: Manajemen|2.7|
Unsri: Teknik Sipil|5.25|
Unsri: Akuntansi|3.29|
Unsri: Teknik Informatika|3.85|
Unsri: Teknik Mesin|6.88|
Unsri: Ilmu Kesehatan Masyarakat|4.98|
Unsri: Kesehatan Lingkungan|5.67|
Unsri: Teknik Elektro|7.32|
Unsri: Ilmu Komunikasi|6.74|
Unsri: Sistem Informasi|4.18|
Unsri: Administrasi Publik|5.55|
Unsri: Bimbingan dan Konseling|2.62|
Unsri: Pendidikan Bahasa, Sastra Indonesia dan Daerah|3.76|
Unsri: Teknik Pertanian|6.56|
Unsri: Ilmu Hukum|8.11|
Unsri: Pendidikan Pancasila dan Kewarganegaraan|3.82|
Unsri: Pendidikan Bahasa Inggris|4.26|
Unsri: Teknik Kimia|8.27|
Unsri: Sistem Komputer|6.43|
Unsri: Agribisnis|10.84|
Unsri: Arsitektur|7.75|
Unsri: Pendidikan Biologi|4.95|
Unsri: Agroekoteknologi|9.06|
Unsri: Ekonomi Pembangunan|10.34|
Unsri: Pendidikan Sejarah|5.21|
Unsri: Pendidikan Matematika|5.54|
Unsri: Ilmu Hubungan Internasional|16.48|
Unsri: Pendidikan Ekonomi|6.62|
Unsri: Teknologi Hasil Pertanian|11.74|
Unsri: Pendidikan Jasmani dan Kesehatan|12.94|
Unsri: Sosiologi|20.32|
Unsri: Ilmu Tanah|16.38|
Unsri: Biologi|13.04|
Unsri: Ilmu Kelautan|19.01|
Unsri: Pendidikan Anak Usia Dini|8.62|
Unsri: Peternakan|22.14|
Unsri: Pendidikan Teknik Mesin|20.41|
Unsri: Agronomi|18.47|
Unsri: Proteksi Tanaman|18.13|
Unsri: Pendidikan Masyarakat|12.66|
Unsri: Pendidikan Kimia|9.62|
Unsri: Kimia|18.12|
Unsri: Matematika|16.88|
Unsri: Budidaya Perairan|34.52|
Unsri: Teknologi Hasil Perikanan|32.95|
Unsri: Pendidikan Fisika|13.25|
Unsri: Fisika|31.25|
UPNYK: Teknik Pertambangan|4.17|
UPNYK: Teknik Perminyakan|7.35|
UPNYK: Metalurgi|5.77|
UPNYK: Teknik Geologi|6.08|
UPNYK: Teknik Industri|8.33|
UPNYK: Teknik Lingkungan|6.8|
UPNYK: Ilmu Komunikasi|8.19|
UPNYK: Teknik Informatika|7.49|
UPNYK: Ilmu Administrasi Bisnis|7.39|
UPNYK: Teknik Geofisika|10.2|
UPNYK: Sistem Informasi|8.11|
UPNYK: Hubungan Masyarakat|13.25|
UPNYK: Akuntansi|12.07|
UPNYK: Agribisnis|11.98|
UPNYK: Manajemen|15.2|
UPNYK: Teknik Kimia|12.9|
UPNYK: Teknik Geomatika|14.63|
UPNYK: Ilmu Tanah|18.27|
UPNYK: Ilmu Hubungan Internasional|16.55|
UPNYK: Ekonomi Pembangunan|15.68|
UPNYK: Agroteknologi|15.98|
UNS: Agribisnis|5.85|
UNS: Agroteknologi|6.86|
UNS: Akuntansi|2.82|
UNS: Arsitektur|6.24|
UNS: Bahasa Mandarin dan Kebudayaan Tiongkok|9.66|
UNS: Bahasa Mandarin untuk Komunikasi Bisnis dan Profesional (D4)|14.88|
UNS: Bimbingan dan Konseling|4.49|
UNS: Biologi|9.78|
UNS: Bisnis Digital|2.4|
UNS: Demografi dan Pencatatan Sipil (D4)|11.45|
UNS: Desain Interior|11.92|
UNS: Desain Komunikasi Visual|6.52|
UNS: Desain Mode|27.27|
UNS: Ekonomi Pembangunan|6.29|
UNS: Farmasi|1.45|
UNS: Fisika|19.42|
UNS: Hubungan Internasional|5.2|
UNS: Ilmu Administrasi Negara (Kebumen)|29.27|
UNS: Ilmu Administrasi Negara|4.67|
UNS: Ilmu dan Teknologi Pangan|3.83|
UNS: Ilmu Hukum|9.26|
UNS: Ilmu Komunikasi|2.79|
UNS: Ilmu Lingkungan|6.18|
UNS: Ilmu Sejarah|10.37|
UNS: Ilmu Tanah|11.45|
UNS: Kebidanan|3.41|
UNS: Kedokteran|3.93|
UNS: Keperawatan Anestesiologi (D4)|0.94|
UNS: Keselamatan dan Kesehatan Kerja (D4)|2.43|
UNS: Kimia|11.25|
UNS: Manajemen|2.52|
UNS: Matematika|9.22|
UNS: Pemasaran Digital (D4)|6.05|
UNS: Pendidikan Administrasi Perkantoran|7.69|
UNS: Pendidikan Akuntansi|9.31|
UNS: Pendidikan Bahasa dan Sastra Indonesia dan Daerah|4.97|
UNS: Pendidikan Bahasa Inggris|4.29|
UNS: Pendidikan Bahasa Jawa|10.08|
UNS: Pendidikan Biologi|7.3|
UNS: Pendidikan Ekonomi|8.82|
UNS: Pendidikan Fisika|22.13|
UNS: Pendidikan Geografi|11.02|
UNS: Pendidikan Guru PAUD|9.64|
UNS: Pendidikan Guru Sekolah Dasar (Kebumen)|7.19|
UNS: Pendidikan Guru Sekolah Dasar (Surakarta)|3.42|
UNS: Pendidikan IPA|9.88|
UNS: Pendidikan Jasmani, Kesehatan, dan Rekreasi|7.38|
UNS: Pendidikan Kepelatihan Olahraga|8.42|
UNS: Pendidikan Kimia|14.08|
UNS: Pendidikan Luar Biasa|12.37|
UNS: Pendidikan Matematika|5.7|
UNS: Pendidikan Pancasila dan Kewarganegaraan|6.95|
UNS: Pendidikan Sejarah|9.58|
UNS: Pendidikan Seni Rupa|30.38|
UNS: Pendidikan Sosiologi Antropologi|7.92|
UNS: Pendidikan Teknik Bangunan|22.69|
UNS: Pendidikan Teknik Informatika dan Komputer|6.19|
UNS: Pendidikan Teknik Mesin|16.98|
UNS: Pengelolaan Hutan|8.37|
UNS: Penyuluhan dan Komunikasi Pertanian|9.6|
UNS: Perbankan dan Keuangan Digital (D4)|6.74|
UNS: Perencanaan Wilayah dan Kota|6.41|
UNS: Peternakan|15.59|
UNS: Proteksi Tanaman|27.27|
UNS: Psikologi|4.9|
UNS: Sains Data|3.07|
UNS: Sastra Arab|8.67|
UNS: Sastra Jawa|19.12|
UNS: Sastra Indonesia|6.49|
UNS: Sastra Inggris|4.09|
UNS: Seni Rupa|35.29|
UNS: Sosiologi|9.46|
UNS: Statistika|5.95|
UNS: Teknik Elektro|3.83|
UNS: Teknik Industri|3.31|
UNS: Teknik Informatika|2.59|
UNS: Teknik Informatika (Kebumen)|19.23|
UNS: Teknik Kimia|6.7|
UNS: Teknik Mesin|3.95|
UNS: Teknik Sipil|4.39|
UNS: Teknologi Pendidikan|8.49|
UNS: Teknologi Rekayasa Manufaktur (D4)|15.38|
UPNVJ: Akuntansi|4.49|
UPNVJ: Ekonomi Pembangunan|4|
UPNVJ: Ekonomi Syariah|5.83|
UPNVJ: Farmasi|1.45|
UPNVJ: Fisioterapi|3.36|
UPNVJ: Gizi|3.78|
UPNVJ: Hubungan Internasional|8.38|
UPNVJ: Hukum|9.38|
UPNVJ: Ilmu Komunikasi|3.69|
UPNVJ: Ilmu Politik|9.03|
UPNVJ: Kajian Film, Televisi, dan Media|3.02|
UPNVJ: Kedokteran|4.42|
UPNVJ: Keperawatan|2.55|
UPNVJ: Kesehatan Masyarakat|4.09|
UPNVJ: Manajemen|4.32|
UPNVJ: Sains Data|3.91|
UPNVJ: Sains Informasi|6.82|
UPNVJ: Sistem Informasi|3.71|
UPNVJ: Teknik Elektro|3.95|
UPNVJ: Teknik Industri|3.01|
UPNVJ: Teknik Informatika|4.52|
UPNVJ: Teknik Mesin|5.37|
UPNVJ: Teknik Perkapalan|5.32|
UNJ: Administrasi Perkantoran Digital (D4)|3.45|
UNJ: Akuntansi|2.04|
UNJ: Akuntansi Sektor Publik (D4)|3.97|
UNJ: Bimbingan dan Konseling|5.58|
UNJ: Biologi|7.59|
UNJ: Bisnis Digital|2.56|
UNJ: Desain Mode (D4)|6.77|
UNJ: Fisika|13.89|
UNJ: Geografi|6.58|
UNJ: Hubungan Masyarakat dan Komunikasi Digital (D4)|3.98|
UNJ: Ilmu Hukum|3.13|
UNJ: Ilmu Keolahragaan|11.94|
UNJ: Ilmu Komputer|1.9|
UNJ: Ilmu Komunikasi|1.12|
UNJ: Kepelatihan Kecabangan Olahraga|18.62|
UNJ: Kimia|6.62|
UNJ: Kosmetik dan Perawatan Kecantikan (D4)|5.73|
UNJ: Manajemen|1.74|
UNJ: Manajemen Pelabuhan dan Logistik Maritim (D4)|5.1|
UNJ: Manajemen Pendidikan|8.29|
UNJ: Matematika|9.01|
UNJ: Olahraga Rekreasi|32.97|
UNJ: Pemasaran Digital (D4)|4.74|
UNJ: Pendidikan Administrasi Perkantoran|4.91|
UNJ: Pendidikan Agama Islam|4.85|
UNJ: Pendidikan Akuntansi|7.39|
UNJ: Pendidikan Bahasa Arab|13.29|
UNJ: Pendidikan Bahasa Indonesia|7|
UNJ: Pendidikan Bahasa Inggris|5.85|
UNJ: Pendidikan Bahasa Jepang|6.33|
UNJ: Pendidikan Bahasa Jerman|15.95|
UNJ: Pendidikan Bahasa Mandarin|9.09|
UNJ: Pendidikan Bahasa Prancis|16.22|
UNJ: Pendidikan Biologi|10.04|
UNJ: Pendidikan Bisnis|6.91|
UNJ: Pendidikan Ekonomi|8.25|
UNJ: Pendidikan Fisika|26.67|
UNJ: Pendidikan Geografi|11.86|
UNJ: Pendidikan Guru PAUD|9.38|
UNJ: Pendidikan Guru Sekolah Dasar|3.61|
UNJ: Pendidikan IPS|14.08|
UNJ: Pendidikan Jasmani|18.42|
UNJ: Pendidikan Kepelatihan Olahraga|14.69|
UNJ: Pendidikan Kesejahteraan Keluarga|13.41|
UNJ: Pendidikan Khusus|16.85|
UNJ: Pendidikan Kimia|11.94|
UNJ: Pendidikan Masyarakat|10.3|
UNJ: Pendidikan Matematika|8.86|
UNJ: Pendidikan Musik|15.79|
UNJ: Pendidikan Pancasila dan Kewarganegaraan|11.63|
UNJ: Pendidikan Sejarah|9.52|
UNJ: Pendidikan Seni Rupa|7.25|
UNJ: Pendidikan Sosiologi|8.16|
UNJ: Pendidikan Tari|16.67|
UNJ: Pendidikan Tata Boga|4.46|
UNJ: Pendidikan Tata Busana|7.09|
UNJ: Pendidikan Tata Rias|6.01|
UNJ: Pendidikan Teknik Bangunan|12.87|
UNJ: Pendidikan Teknik Elektro|7.21|
UNJ: Pendidikan Teknik Elektronika|13.68|
UNJ: Pendidikan Teknik Informatika dan Komputer|4.31|
UNJ: Pendidikan Teknik Mesin|14.55|
UNJ: Perpustakaan dan Sains Informasi|6.08|
UNJ: Psikologi|5.28|
UNJ: Rekayasa Keselamatan Kebakaran|5.33|
UNJ: Sastra Indonesia|7.45|
UNJ: Sastra Inggris|4.94|
UNJ: Seni Kuliner dan Pengolahan Jasa Makanan (D4)|2.1|
UNJ: Sistem dan Teknologi Informasi|1.71|
UNJ: Sosiologi|4.64|
UNJ: Statistika|5.83|
UNJ: Teknik Mesin|2.86|
UNJ: Teknologi Pendidikan|11.82|
UNJ: Teknologi Rekayasa Konstruksi Bangunan Gedung (D4)|7.73|
UNJ: Teknologi Rekayasa Manufaktur (D4)|8.76|
UNJ: Teknologi Rekayasa Otomasi (D4)|10.2|
UNJ: Usaha Perjalanan Wisata (D4)|4.35|
UPI: Administrasi Pendidikan|7.27|
UPI: Akuntansi|1.85|
UPI: Arsitektur|3.58|
UPI: Bahasa dan Sastra Indonesia|5.79|
UPI: Bahasa dan Sastra Inggris|5.43|
UPI: Bimbingan dan Konseling|2.62|
UPI: Biologi|5.56|
UPI: Bisnis Digital (Tasikmalaya)|7.22|
UPI: Desain Komunikasi Visual|4.7|
UPI: Desain Produk Industri (Tasikmalaya)|29.41|
UPI: Film dan Televisi|6.64|
UPI: Fisika|15.87|
UPI: Gizi|2.64|
UPI: Ilmu Ekonomi dan Keuangan Islam|5.65|
UPI: Ilmu Hukum|3.08|
UPI: Ilmu Keolahragaan|17.48|
UPI: Ilmu Komputer|2.15|
UPI: Ilmu Komunikasi|1.37|
UPI: Ilmu Pendidikan Agama Islam|5.14|
UPI: Industri Pariwisata (Sumedang)|10.29|
UPI: Kedokteran|1.56|
UPI: Kepelatihan Fisik Olahraga|16.99|
UPI: Keperawatan|1.63|
UPI: Keperawatan (Sumedang)|5.32|
UPI: Kewirausahaan (Tasikmalaya)|11.86|
UPI: Kimia|5.59|
UPI: Logistik Kelautan (Serang)|24.24|
UPI: Manajemen|1.51|
UPI: Manajemen Industri Katering|6.05|
UPI: Manajemen Pemasaran Pariwisata|3.05|
UPI: Manajemen Resort dan Leisure|4.45|
UPI: Matematika|6.35|
UPI: Mekatronika dan Kecerdasan Buatan (Purwakarta)|15.46|
UPI: Musik|26.63|
UPI: Pendidikan Akuntansi|6.92|
UPI: Pendidikan Bahasa Arab|5.35|
UPI: Pendidikan Bahasa Inggris|3.27|
UPI: Pendidikan Bahasa Jepang|5.78|
UPI: Pendidikan Bahasa Jerman|18.29|
UPI: Pendidikan Bahasa Korea|7.41|
UPI: Pendidikan Bahasa Prancis|17.65|
UPI: Pendidikan Bahasa Sunda|10.36|
UPI: Pendidikan Bahasa dan Sastra Indonesia|4.66|
UPI: Pendidikan Biologi|5.3|
UPI: Pendidikan Bisnis|5.31|
UPI: Pendidikan Ekonomi|6.8|
UPI: Pendidikan Fisika|14.08|
UPI: Pendidikan Geografi|11.68|
UPI: Pendidikan Guru PAUD (Cibiru)|20.62|
UPI: Pendidikan Guru PAUD|10.26|
UPI: Pendidikan Guru PAUD (Serang)|56.34|
UPI: Pendidikan Guru PAUD (Tasikmalaya)|26.88|
UPI: Pendidikan Guru PAUD (Purwakarta)|23.95|
UPI: Pendidikan Guru Sekolah Dasar (Cibiru)|5.82|
UPI: Pendidikan Guru Sekolah Dasar (Sumedang)|7.54|
UPI: Pendidikan Guru Sekolah Dasar (Purwakarta)|9.5|
UPI: Pendidikan Guru Sekolah Dasar (Tasikmalaya)|8.09|
UPI: Pendidikan Guru Sekolah Dasar (Serang)|14.08|
UPI: Pendidikan Guru Sekolah Dasar|6.02|
UPI: Pendidikan Ilmu Komputer|10.1|
UPI: Pendidikan IPA|5.37|
UPI: Pendidikan IPS|10.81|
UPI: Pendidikan Jasmani, Kesehatan, dan Rekreasi|12.39|
UPI: Pendidikan Kelautan dan Perikanan (Serang)|46.51|
UPI: Pendidikan Kepelatihan Olahraga|13.24|
UPI: Pendidikan Kesejahteraan Keluarga|13.86|
UPI: Pendidikan Khusus|9.62|
UPI: Pendidikan Kimia|7.32|
UPI: Pendidikan Manajemen Perkantoran|5.5|
UPI: Pendidikan Masyarakat|10.46|
UPI: Pendidikan Matematika|3.77|
UPI: Pendidikan Multimedia (Cibiru)|16.81|
UPI: Pendidikan Pariwisata|5.85|
UPI: Pendidikan Sejarah|8.12|
UPI: Pendidikan Seni Musik|17.94|
UPI: Pendidikan Seni Rupa dan Kerajinan|14.71|
UPI: Pendidikan Seni Tari|15.04|
UPI: Pendidikan Sistem dan Teknologi Informasi (Purwakarta)|15.5|
UPI: Pendidikan Sosiologi|4.13|
UPI: Pendidikan Tata Boga|1.72|
UPI: Pendidikan Tata Busana|4.89|
UPI: Pendidikan Teknik Arsitektur|10.07|
UPI: Pendidikan Teknik Bangunan|21.43|
UPI: Pendidikan Teknik Elektro|23.36|
UPI: Pendidikan Teknik Mesin|12.03|
UPI: Pendidikan Teknik Otomasi Industri dan Robotika|21.3|
UPI: Pendidikan Teknik Otomotif|14.63|
UPI: Pendidikan Teknologi Agro Industri|10.95|
UPI: Perpustakaan dan Sains Informasi|8.83|
UPI: PGSD Pendidikan Jasmani|25.57|
UPI: PGSD Pendidikan Jasmani (Sumedang)|39.8|
UPI: Pendidikan Kewarganegaraan|6.41|
UPI: Psikologi|3.3|
UPI: Rekayasa Perangkat Lunak (Cibiru)|9.7|
UPI: Sains Informasi Geografi|7.99|
UPI: Sistem Informasi Kelautan (Serang)|33.02|
UPI: Sistem Telekomunikasi (Purwakarta)|17.39|
UPI: Survei Pemetaan dan Informasi Geografis (D4)|11.76|
UPI: Teknik Elektro|4.43|
UPI: Teknik Energi Terbarukan|10.47|
UPI: Teknik Kimia|4.83|
UPI: Teknik Komputer (Cibiru)|6.54|
UPI: Teknik Logistik|9.18|
UPI: Teknik Sipil|5.54|
UPI: Teknologi Pangan|2.37|
UPI: Teknologi Pendidikan|11.74|
Unnes: Akuntansi|4.72|
Unnes: Bimbingan dan Konseling|4.01|
Unnes: Biologi|7.46|
Unnes: Ekonomi dan Keuangan Islam|5.57|
Unnes: Ekonomi Pembangunan|8.96|
Unnes: Farmasi|2.25|
Unnes: Fisika|20.44|
Unnes: Geografi|10.47|
Unnes: Gizi|4.04|
Unnes: Ilmu Hukum|12.9|
Unnes: Ilmu Keolahragaan|11.9|
Unnes: Ilmu Komunikasi|2.18|
Unnes: Ilmu Lingkungan|5.54|
Unnes: Ilmu Politik|15.38|
Unnes: Ilmu Sejarah|9.3|
Unnes: Kedokteran|1.86|
Unnes: Kesehatan Masyarakat|2.91|
Unnes: Kimia|8.73|
Unnes: Manajemen|4.01|
Unnes: Matematika|8.7|
Unnes: Pendidikan Seni Musik|22.56|
Unnes: Pendidikan Seni Tari|20.41|
Unnes: Pendidikan Guru PAUD|10.56|
Unnes: Pendidikan Administrasi Perkantoran|5.94|
Unnes: Pendidikan Akuntansi|12.62|
Unnes: Pendidikan Bahasa Arab|11.72|
Unnes: Pendidikan Bahasa dan Sastra Indonesia|4.67|
Unnes: Pendidikan Bahasa dan Sastra Jawa|5.93|
Unnes: Pendidikan Bahasa Inggris|5.6|
Unnes: Pendidikan Bahasa Jepang|6.56|
Unnes: Pendidikan Bahasa Mandarin|6.72|
Unnes: Pendidikan Bahasa Prancis|41.67|
Unnes: Pendidikan Biologi|5.84|
Unnes: Pendidikan Ekonomi|4.56|
Unnes: Pendidikan Fisika|17.03|
Unnes: Pendidikan Geografi|7.27|
Unnes: Pendidikan Guru Sekolah Dasar|4.2|
Unnes: Pendidikan IPS|10.1|
Unnes: Pendidikan IPA|8.5|
Unnes: Pendidikan Jasmani, Kesehatan, dan Rekreasi|7.11|
Unnes: Pendidikan Jasmani Sekolah Dasar|8.4|
Unnes: Pendidikan Kepelatihan Olahraga|8.49|
Unnes: Pendidikan Kesejahteraan Keluarga|9.09|
Unnes: Pendidikan Kimia|11.48|
Unnes: Pendidikan Matematika|6.91|
Unnes: Pendidikan Nonformal|20|
Unnes: Pendidikan Pancasila dan Kewarganegaraan|5.95|
Unnes: Pendidikan Sejarah|6.27|
Unnes: Pendidikan Seni Rupa|22.56|
Unnes: Pendidikan Sosiologi dan Antropologi|6.83|
Unnes: Pendidikan Tata Boga|3.62|
Unnes: Pendidikan Tata Busana|4.05|
Unnes: Pendidikan Tata Kecantikan|4.51|
Unnes: Pendidikan Teknik Bangunan|20.77|
Unnes: Pendidikan Teknik Elektro|20.3|
Unnes: Pendidikan Teknik Informatika dan Komputer|5.88|
Unnes: Pendidikan Teknik Mesin|17.76|
Unnes: Pendidikan Teknik Otomotif|9.75|
Unnes: Psikologi|4.56|
Unnes: Sastra Indonesia|6.92|
Unnes: Sastra Inggris|6.62|
Unnes: Sastra Jawa|12.1|
Unnes: Sastra Prancis|30.34|
Unnes: Seni Rupa|15.79|
Unnes: Sistem Informasi|3.06|
Unnes: Statistika dan Sains Data|5.14|
Unnes: Teknik Arsitektur|7.43|
Unnes: Teknik Elektro|5.89|
Unnes: Teknik Informatika|2.68|
Unnes: Teknik Kimia|8|
Unnes: Teknik Komputer|2.62|
Unnes: Teknik Mesin|4.37|
Unnes: Teknik Sipil|4.94|
Unnes: Teknologi Pendidikan|9.43|
Unesa: Administrasi Negara (D4)|18.38|
Unesa: Agribisnis Digital|18.62|
Unesa: Akuakultur|64.29|
Unesa: Akuntansi|6.6|
Unesa: Analisis Performa Olahraga (D4)|99|
Unesa: Bimbingan dan Konseling|11.9|
Unesa: Bimbingan dan Konseling (Magetan)|11.31|
Unesa: Biologi|17.9|
Unesa: Biosains Hewan|99|
Unesa: Bisnis Digital|8.42|
Unesa: Desain Grafis (D4)|24.86|
Unesa: Desain Komunikasi Visual|12.92|
Unesa: Ekonomi|13.5|
Unesa: Ekonomi Islam|20.62|
Unesa: Film dan Animasi|55.1|
Unesa: Fisika|27.27|
Unesa: Fisioterapi|3.31|
Unesa: Gizi|6.85|
Unesa: Hubungan Internasional|16.25|
Unesa: Ilmu Administrasi Negara|12.64|
Unesa: Ilmu Administrasi Negara (Magetan)|14.62|
Unesa: Ilmu Hukum|13.56|
Unesa: Ilmu Hukum (Magetan)|23.05|
Unesa: Ilmu Keolahragaan|27.47|
Unesa: Ilmu Komunikasi|7.53|
Unesa: Ilmu Komunikasi (Magetan)|16.82|
Unesa: Ilmu Politik|22.71|
Unesa: Kebidanan|3.87|
Unesa: Kecerdasan Artifisial|29.35|
Unesa: Kedokteran|2.44|
Unesa: Kepelatihan Olahraga (D4)|47.89|
Unesa: Keperawatan|1.41|
Unesa: Kimia|15.24|
Unesa: Manajemen|4.34|
Unesa: Manajemen (Magetan)|10.11|
Unesa: Manajemen Informatika (D4)|28.85|
Unesa: Manajemen Olahraga|32.46|
Unesa: Manajemen Pendidikan|24.32|
Unesa: Masase|99|
Unesa: Matematika|24.82|
Unesa: Musik|49.32|
Unesa: Pariwisata|8.08|
Unesa: Pendidikan Administrasi Perkantoran|16.39|
Unesa: Pendidikan Akuntansi|18.96|
Unesa: Pendidikan Bahasa dan Sastra Indonesia|11.8|
Unesa: Pendidikan Bahasa dan Sastra Indonesia (Magetan)|15.27|
Unesa: Pendidikan Bahasa dan Sastra Jawa|16.92|
Unesa: Pendidikan Bahasa Inggris|12.79|
Unesa: Pendidikan Bahasa Jepang|20.89|
Unesa: Pendidikan Bahasa Jerman|35.29|
Unesa: Pendidikan Bahasa Mandarin|26.05|
Unesa: Pendidikan Biologi|14.96|
Unesa: Pendidikan Bisnis|12.94|
Unesa: Pendidikan Ekonomi|19.74|
Unesa: Pendidikan Fisika|27.62|
Unesa: Pendidikan Geografi|20.06|
Unesa: Pendidikan Guru PAUD|28.04|
Unesa: Pendidikan Guru PAUD (Magetan)|44.93|
Unesa: Pendidikan Guru Sekolah Dasar|7.53|
Unesa: Pendidikan Guru Sekolah Dasar (Magetan)|9.98|
Unesa: Pendidikan IPA|17.5|
Unesa: Pendidikan IPS|20.95|
Unesa: Pendidikan Jasmani, Kesehatan, dan Rekreasi|15.08|
Unesa: Pendidikan Jasmani, Kesehatan, dan Rekreasi (Magetan)|26.43|
Unesa: Pendidikan Kepelatihan Olahraga|20|
Unesa: Pendidikan Kepelatihan Olahraga (Magetan)|42.47|
Unesa: Pendidikan Kimia|19.31|
Unesa: Pendidikan Luar Biasa|28|
Unesa: Pendidikan Luar Sekolah|43.86|
Unesa: Pendidikan Matematika|15.5|
Unesa: Pendidikan Matematika (Magetan)|18.67|
Unesa: Pendidikan Pancasila dan Kewarganegaraan|15.46|
Unesa: Pendidikan Sejarah|21.68|
Unesa: Pendidikan Seni Drama, Tari, dan Musik|23.56|
Unesa: Pendidikan Seni Rupa|26.16|
Unesa: Pendidikan Tata Boga|17.36|
Unesa: Pendidikan Tata Busana|19.05|
Unesa: Pendidikan Tata Rias|10.06|
Unesa: Pendidikan Tata Rias (Magetan)|21.53|
Unesa: Pendidikan Teknik Bangunan|39.6|
Unesa: Pendidikan Teknik Elektro|35.71|
Unesa: Pendidikan Teknik Mesin|33.33|
Unesa: Pendidikan Teknologi Informasi|26.42|
Unesa: Perencanaan Wilayah dan Kota|15.02|
Unesa: Produksi Media (D4)|35.14|
Unesa: Psikologi|11.19|
Unesa: Sains Aktuaria|29.17|
Unesa: Sains Data|15.32|
Unesa: Sastra Indonesia|19.29|
Unesa: Sastra Inggris|12.08|
Unesa: Sastra Inggris (Magetan)|22.46|
Unesa: Sastra Jerman|28.13|
Unesa: Seni Rupa Murni|27.96|
Unesa: Sistem Informasi|10.11|
Unesa: Sosiologi|19.61|
Unesa: Tata Boga (D4)|17.82|
Unesa: Tata Busana (D4)|25|
Unesa: Teknik Elektro|12.5|
Unesa: Teknik Informatika|5.93|
Unesa: Teknik Listrik (D4)|19.53|
Unesa: Teknik Mesin (D4)|14.22|
Unesa: Teknik Mesin|10.16|
Unesa: Teknik Sipil (D4)|19.63|
Unesa: Teknik Sipil|12.17|
Unesa: Teknologi Pangan dan Hasil Pertanian|11.07|
Unesa: Teknologi Pendidikan|27.24|
Unesa: Teknologi Pendidikan (Magetan)|41.33|
Unesa: Teknologi Rekayasa Otomotif (D4)|45.35|
Unesa: Transportasi (D4)|30.61|
Polnep: Akuntansi Perpajakan (D4)|19.35|
Polnep: Administrasi Negara (D4)|15.31|
Polnep: Administrasi Bisnis (D3)|18.6|
Polnep: Teknik Informatika (D3)|22.98|
Polnep: Perbankan dan Keuangan Digital (D4)|38.3|
Polnep: Teknik Sipil (D3)|37.62|
Polnep: Akuntansi (D3)|37.41|
Polnep: Teknik Mesin (D4)|20.18|
Polnep: Budidaya Tanaman Perkebunan (D4)|55.81|
Polnep: Teknik Mesin (D3)|41.07|
Polnep: Teknik Listrik (D3)|26.25|
Polnep: Manajemen Perkebunan (D4)|39.34|
Polnep: Akuntansi Sektor Publik (D4)|41.04|
Polnep: Teknologi Rekayasa Sistem Elektronika (D4)|41.18|
Polnep: Arsitektur (D3)|71.43|
Polnep: Arsitektur Bangunan Gedung (D4)|99|
Polnep: Administrasi Bisnis Otomotif (D4)|56.1|
Polnep: Perencanaan Perumahan dan Pemukiman (D4)|46.67|
Polnep: Teknologi Rekayasa Konstruksi Jalan dan Jembatan (D4)|99|
Polnep: Budidaya Perikanan (D3)|99|
Polnep: Pengelolaan Usaha Rekreasi (D4)|99|
Polnep: Pengolahan Hasil Perkebunan Terpadu (D4)|88.24|
Polnep: Desain Kawasan Binaan (D4)|99|
Polnep: Pengelolaan Hasil Perkebunan (Sanggau) (D3)|99|
Polnep: Pengolahan dan Penyimpanan Hasil Perikanan (D4)|99|
Polnep: Teknologi Penangkapan Ikan (D3)|99|
Polnep: Teknologi Pengolahan Hasil Perkebunan (Kapuas Hulu) (D3)|99|
Polnep: Akuntansi (Sanggau) (D3)|99|
Polnep: Teknologi Mesin (Sanggau) (D3)|99|
Polnep: Teknologi Informasi (Sukamara) (D3)|99|
Polnep: Teknik Sipil (Kapuas Hulu) (D3)|99|
Polnep: Teknologi Budidaya Perikanan (Kapuas Hulu) (D3)|99|
Polnep: Budi Daya Ikan (Sukamara) (D3)|99|
Polnep: Akuntansi Sektor Publik (Sukamara) (D4)|99|`;
// MAPEL_ITS: mapel pendukung resmi ITS 2026 (its.ac.id/admission). Kunci = indeks MP di index.html, koma = keduanya
const MAPEL_ITS={"9": "Fisika|Teknik Material|Rekayasa Keselamatan Proses|Teknik Geofisika|Teknik Pertambangan|Teknologi Kedokteran", "12": "Matematika|Statistika|Sains Aktuaria|Sains Data|Teknik Industri|Teknik Geomatika|Teknik Komputer|Teknik Informatika|Teknologi Informasi|Rekayasa Perangkat Lunak|Rekayasa Kecerdasan Artifisial", "10,3": "Kimia|Sains Analitik dan Instrumentasi Kimia|Teknik Kimia", "11": "Biologi|Bioteknologi|Teknik Lingkungan", "9,3": "Teknik Mesin|Teknik Fisika|Teknik Sipil|Teknik Perkapalan|Teknik Sistem Perkapalan|Teknik Sistem Perkapalan (gelar ganda ITS–Jerman)|Teknik Kelautan|Teknik Transportasi Laut|Teknik Lepas Pantai|Teknik Elektro|Teknik Telekomunikasi|Teknik Sipil (D4)|Teknologi Rekayasa Konstruksi Bangunan Air (D4)|Teknologi Rekayasa Manufaktur (D4)|Teknologi Rekayasa Konversi Energi (D4)|Teknologi Rekayasa Otomasi (D4)|Teknologi Rekayasa Instrumentasi (D4)", "10,11": "Teknik Pangan", "3": "Arsitektur|Perencanaan Wilayah dan Kota|Manajemen Bisnis|Studi Pembangunan|Bisnis Digital|Statistika Bisnis (D4)|Analitika Logistik Terapan (D4)", "9,11": "Teknik Biomedik", "12,4": "Sistem Informasi|Inovasi Digital", "11,10": "Kedokteran", "3,2": "Desain Produk Industri|Desain Interior|Desain Komunikasi Visual|Sains Komunikasi", "9,10": "Teknologi Rekayasa Kimia Industri (D4)"};
// KAMPUS: singkatan|nama|provinsi|kursi SNBP 2026|keketatan SNBP 2025 % (SNPMB lewat halokampus.net)
const KAMPUS=`USK|Universitas Syiah Kuala|Aceh|3108|12.60
Unimal|Universitas Malikussaleh|Aceh|3669|46.38
Unsam|Universitas Samudra|Aceh|1206|34.71
UTU|Universitas Teuku Umar|Aceh|1094|44.82
USU|Universitas Sumatera Utara|Sumatera Utara|2667|6.87
Unimed|Universitas Negeri Medan|Sumatera Utara|3124|11.37
Polmed|Politeknik Negeri Medan|Sumatera Utara|1262|19.16
Unand|Universitas Andalas|Sumatera Barat|2474|11.45
UNP|Universitas Negeri Padang|Sumatera Barat|3528|12.88
PNP|Politeknik Negeri Padang|Sumatera Barat|791|20.48
Unri|Universitas Riau|Riau|2431|7.29
UMRAH|Universitas Maritim Raja Ali Haji|Kepulauan Riau|1530|51.16
Polibatam|Politeknik Negeri Batam|Kepulauan Riau|470|9.12
Unja|Universitas Jambi|Jambi|2162|12.19
Unsri|Universitas Sriwijaya|Sumatera Selatan|2294|6.59
Polsri|Politeknik Negeri Sriwijaya|Sumatera Selatan|1424|25.68
Unib|Universitas Bengkulu|Bengkulu|1117|11.99
UBB|Universitas Bangka Belitung|Kepulauan Bangka Belitung|1056|21.25
Unila|Universitas Lampung|Lampung|2960|11.26
Itera|Institut Teknologi Sumatera|Lampung|1847|15.37
Untirta|Universitas Sultan Ageng Tirtayasa|Banten|2458|10.17
UIN JKT|UIN Jakarta|Banten|983|8.37
UI|Universitas Indonesia|DKI Jakarta|2078|5.87
UNJ|Universitas Negeri Jakarta|DKI Jakarta|1910|5.75
UPNVJ|UPN Veteran Jakarta|DKI Jakarta|940|4.70
ITB|Institut Teknologi Bandung|Jawa Barat|1089|8.77
Unpad|Universitas Padjadjaran|Jawa Barat|2407|5.61
UPI|Universitas Pendidikan Indonesia|Jawa Barat|3731|7.13
IPB|Institut Pertanian Bogor|Jawa Barat|3264|9.15
Unsika|Universitas Singaperbangsa Karawang|Jawa Barat|1691|10.46
Unsil|Universitas Siliwangi|Jawa Barat|1751|9.22
Polban|Politeknik Negeri Bandung|Jawa Barat|599|4.85
PNJ|Politeknik Negeri Jakarta|Jawa Barat|519|7.65
Undip|Universitas Diponegoro|Jawa Tengah|3180|7.23
UNS|Universitas Sebelas Maret|Jawa Tengah|2432|6.08
Unnes|Universitas Negeri Semarang|Jawa Tengah|2660|6.30
Unsoed|Universitas Jenderal Soedirman|Jawa Tengah|3166|11.98
Untidar|Universitas Tidar|Jawa Tengah|936|9.57
Polines|Politeknik Negeri Semarang|Jawa Tengah|856|11.55
UGM|Universitas Gadjah Mada|DI Yogyakarta|2837|8.58
UNY|Universitas Negeri Yogyakarta|DI Yogyakarta|1834|6.03
UPNYK|UPN Veteran Yogyakarta|DI Yogyakarta|1202|9.66
ISI YK|ISI Yogyakarta|DI Yogyakarta|564|17.22
ITS|Institut Teknologi Sepuluh Nopember|Jawa Timur|1617|8.58
Unair|Universitas Airlangga|Jawa Timur|2430|8.21
UB|Universitas Brawijaya|Jawa Timur|3900|10.41
Unesa|Universitas Negeri Surabaya|Jawa Timur|6532|14.82
UM|Universitas Negeri Malang|Jawa Timur|4001|11.53
Unej|Universitas Jember|Jawa Timur|3410|13.77
UPNVJT|UPN Veteran Jawa Timur|Jawa Timur|2046|12.37
UTM|Universitas Trunojoyo Madura|Jawa Timur|2994|46.84
UIN MLG|UIN Malang|Jawa Timur|1003|27.11
UINSA|UIN Sunan Ampel Surabaya|Jawa Timur|1099|17.20
PENS|Politeknik Elektronika Negeri Surabaya|Jawa Timur|596|14.56
PPNS|Politeknik Perkapalan Negeri Surabaya|Jawa Timur|672|19.46
Polinema|Politeknik Negeri Malang|Jawa Timur|1614|20.83
Unud|Universitas Udayana|Bali|2492|13.41
Undiksha|Universitas Pendidikan Ganesha|Bali|3342|36.38
Unram|Universitas Mataram|Nusa Tenggara Barat|1349|7.00
Undana|Universitas Nusa Cendana|Nusa Tenggara Timur|2097|11.47
Untan|Universitas Tanjungpura|Kalimantan Barat|2040|10.60
Polnep|Politeknik Negeri Pontianak|Kalimantan Barat|805|40.86
UPR|Universitas Palangka Raya|Kalimantan Tengah|1382|16.45
ULM|Universitas Lambung Mangkurat|Kalimantan Selatan|1924|13.05
Unmul|Universitas Mulawarman|Kalimantan Timur|1694|10.03
ITK|Institut Teknologi Kalimantan|Kalimantan Timur|819|22.12
UBT|Universitas Borneo Tarakan|Kalimantan Utara|694|20.53
Unhas|Universitas Hasanuddin|Sulawesi Selatan|3570|10.44
UNM|Universitas Negeri Makassar|Sulawesi Selatan|3893|14.90
Unsulbar|Universitas Sulawesi Barat|Sulawesi Barat|1386|25.97
Untad|Universitas Tadulako|Sulawesi Tengah|2601|19.45
UHO|Universitas Halu Oleo|Sulawesi Tenggara|2846|19.42
Unsrat|Universitas Sam Ratulangi|Sulawesi Utara|1248|15.58
Unima|Universitas Negeri Manado|Sulawesi Utara|1203|52.14
UNG|Universitas Negeri Gorontalo|Gorontalo|2345|26.59
Unpatti|Universitas Pattimura|Maluku|2092|44.31
Unkhair|Universitas Khairun|Maluku Utara|1318|43.21
Uncen|Universitas Cenderawasih|Papua|1294|46.18
Unmus|Universitas Musamus Merauke|Papua Selatan|510|70.27
Unipa|Universitas Papua|Papua Barat|918|159.70`;
// LOGO: berkas logo tiap kampus, milik masing-masing kampus
const LOGO={'Polnep':'logo/polnep.png','IAIN Pontianak':'logo/iain-ptk.png','USK':'logo/usk.png','Unimal':'logo/unimal.png','Unsam':'logo/unsam.png','UTU':'logo/utu.png','USU':'logo/usu.png','Unimed':'logo/unimed.png','Polmed':'logo/polmed.png','Unand':'logo/unand.png','UNP':'logo/unp.png','PNP':'logo/pnp.png','Unri':'logo/unri.png','UMRAH':'logo/umrah.png','Polibatam':'logo/polibatam.png','Unja':'logo/unja.png','Unsri':'logo/unsri.png','Polsri':'logo/polsri.png','Unib':'logo/unib.png','UBB':'logo/ubb.png','Unila':'logo/unila.png','Itera':'logo/itera.png','Untirta':'logo/untirta.png','UIN JKT':'logo/uin-jkt.png','UI':'logo/ui.png','UNJ':'logo/unj.png','UPNVJ':'logo/upnvj.png','ITB':'logo/itb.png','Unpad':'logo/unpad.png','UPI':'logo/upi.png','IPB':'logo/ipb.png','Unsika':'logo/unsika.png','Unsil':'logo/unsil.png','Polban':'logo/polban.png','PNJ':'logo/pnj.png','Undip':'logo/undip.png','UNS':'logo/uns.png','Unnes':'logo/unnes.png','Unsoed':'logo/unsoed.png','Untidar':'logo/untidar.png','Polines':'logo/polines.png','UGM':'logo/ugm.png','UNY':'logo/uny.png','UPNYK':'logo/upnyk.png','ISI YK':'logo/isi-yk.png','ITS':'logo/its.png','Unair':'logo/unair.png','UB':'logo/ub.png','Unesa':'logo/unesa.png','UM':'logo/um.png','Unej':'logo/unej.png','UPNVJT':'logo/upnvjt.png','UTM':'logo/utm.png','UIN MLG':'logo/uin-mlg.png','UINSA':'logo/uinsa.png','PENS':'logo/pens.png','PPNS':'logo/ppns.png','Polinema':'logo/polinema.png','Unud':'logo/unud.png','Undiksha':'logo/undiksha.png','Unram':'logo/unram.png','Undana':'logo/undana.png','Untan':'logo/untan.png','UPR':'logo/upr.png','ULM':'logo/ulm.png','Unmul':'logo/unmul.png','ITK':'logo/itk.png','UBT':'logo/ubt.png','Unhas':'logo/unhas.png','UNM':'logo/unm.png','Unsulbar':'logo/unsulbar.png','Untad':'logo/untad.png','UHO':'logo/uho.png','Unsrat':'logo/unsrat.png','Unima':'logo/unima.png','UNG':'logo/ung.png','Unpatti':'logo/unpatti.png','Unkhair':'logo/unkhair.png','Uncen':'logo/uncen.png','Unmus':'logo/unmus.png','Unipa':'logo/unipa.png'};
// PTKIN: kampus Kemenag yang tidak ikut SNBP dan SNBT. d = prodi|kursi SPAN-PTKIN 2027 (span.ptkin.ac.id/program-studi)
const PTKIN=[{u:'IAIN Pontianak',n:'Institut Agama Islam Negeri Pontianak',p:'Kalimantan Barat',s:'https://pmb.iainptk.ac.id/',d:`Tadris Matematika|18
Pendidikan Agama Islam|54
Pendidikan Bahasa Arab|18
Ekonomi Syariah|42
Hukum Ekonomi Syariah (Muamalah)|36
Komunikasi dan Penyiaran Islam|27
Bimbingan dan Konseling Islam|18
Perbankan Syariah|42
Manajemen Dakwah|18
Ilmu Al-Quran dan Tafsir|36
Pendidikan Guru Madrasah Ibtidaiyah|45
Pendidikan Islam Anak Usia Dini|18
Hukum Keluarga Islam (Ahwal Syakhshiyyah)|48
Studi Agama-Agama|9
Psikologi Islam|45
Manajemen Bisnis Syariah|63
Akuntansi Syariah|53
Tadris Bahasa Inggris|18
Hukum Tata Negara (Siyasah Syariyyah)|48`}];
