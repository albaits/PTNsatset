# +20: skor survei memakai cara dibagi 8, website memakai rata-rata 7 subtes
# Kalibrasi: rumus lama vs rumus per kampus, diuji ke skor TERENDAH peserta diterima 2026 (survei @TakanashiKim lewat Gradient Academy)
import re
from statistics import NormalDist, mean
N=NormalDist();s=open('data.js',encoding='utf-8').read()
R={k:{l.split('|')[0]:tuple(map(int,l.split('|')[1:])) for l in v.split('\n')} for k,v in re.findall(r'"(\w+)":`([^`]+)`',s)}
RERATA={k:float(v) for k,v in re.findall(r'(\w+):(\d+)',re.search(r'RERATA=\{(.*?)\}',s).group(1))}
LO='''UI|Statistika|5|716.6|794.5
UI|Ilmu Komputer|3|775.6|793
UI|Manajemen|5|699.3|792.7
UI|Akuntansi|8|700.6|792.3
UI|Teknik Metalurgi dan Material|4|693.5|762.3
UI|Ilmu Hukum|8|666.9|757.8
UI|Teknik Industri|5|695.3|751.9
UI|Sistem Informasi|7|700.4|741.6
UI|Ilmu Psikologi|10|685.6|725.9
UI|Ilmu Kesejahteraan Sosial|3|667.2|700.8
ITB|Sekolah Farmasi, SF|4|699.1|798
ITB|Teknik Mesin dan Dirgantara, FTMD|7|736.6|791
ITB|FTI Rekayasa Industri|10|711.8|788.4
ITB|FTI Sistem dan Proses|9|718.8|785.9
ITB|STEI Komputasi|5|750|784
ITB|STEI Rekayasa|6|758.6|783.1
ITB|FMIPA IPA|9|684|775.7
ITB|Teknik Pertambangan dan Perminyakan, FTTM|6|707.5|775.4
ITB|Ilmu dan Teknologi Kebumian, FITB|6|706|760
UGM|Teknik Sipil|3|708|764.5
UGM|Kedokteran Hewan|6|659.3|758.4
UGM|Ilmu Aktuaria|3|729|752.5
UGM|Teknik Elektro|3|698.2|750.7
UGM|Teknik Kimia|4|705.1|725.1
UGM|Psikologi|4|680.9|708.4
UGM|Hukum|3|661.7|704.4
UGM|Ilmu Keperawatan|3|678.9|694.7
UGM|Ilmu dan Industri Peternakan|3|613.7|690.5
UGM|Biologi|3|657.8|679.7
Unpad|Teknik Geologi|5|664.9|727.2
Unpad|Pendidikan Dokter|4|686.9|726.1
Unpad|Farmasi|4|668.7|716.3
Unpad|Ilmu Hukum|5|613.5|699.3
Unpad|Ilmu Hubungan Internasional|3|660.9|698.6
Unpad|Teknologi Pangan|5|625.1|675
Unpad|Ilmu Keperawatan|5|602.8|652.2
Unpad|Agroteknologi|3|593.3|651.4
Unpad|Sastra Jepang|3|606.8|636.3
Unair|Kedokteran|8|701.1|749
Unair|Kedokteran Gigi|7|664.9|737.8
Unair|Farmasi|4|661|732.5
Unair|Ilmu Ekonomi|4|645.3|722.5
Unair|Psikologi|5|664.9|718.1
Unair|Statistika|3|652|716.2
Unair|Ilmu Hukum|4|661.3|700.5
Unair|Kedokteran Hewan (Banyuwangi)|4|598.2|697
Unair|Ilmu Komunikasi|4|629.5|690.4
UB|Administrasi Bisnis|6|621|717.8
UB|Teknik Sipil|3|668.4|711
UB|Kedokteran|4|668.7|710.6
UB|Ilmu Aktuaria|3|666.3|709.5
UB|Akuntansi|5|658.3|706.8
UB|Psikologi|4|654.4|704.6
UB|Teknik Industri|3|656.7|702.5
UB|Teknologi Pangan|7|625.7|700.8
UB|Pendidikan Dokter Gigi|3|632.5|689.3
UB|Ilmu Hukum|7|617.2|673'''
obs=[(a,b,int(n),float(l)+20,float(h)+20) for a,b,n,l,h in(x.split('|') for x in LO.split('\n'))]
z=lambda p:N.inv_cdf(1-min(.995,max(.002,p)))
def mu(u,sd):
    r=R[u].values();return RERATA[u]-sd*sum(k*z(k/a/2) for k,a in r)/sum(k for k,a in r)
def err(f,shift=0):
    e=[f(u,n)-(l) for u,n,_,l,h in obs];return round(mean(e),1),round(mean(abs(x) for x in e),1)
lama=err(lambda u,n:530+75*z(R[u][n][0]/R[u][n][1]));baru=err(lambda u,n:mu(u,50)+50*z(R[u][n][0]/R[u][n][1]))
print(len(obs),'prodi (bias, galat rata-rata). Lama',lama,'Baru',baru)
assert baru[1]<25
# Uji kedua: rerata peserta diterima 2026 per prodi Unesa (impresiupdate.id). Kursi/2 karena yang dicari rerata, bukan batas bawah
UNESA='''Desain Komunikasi Visual|569.13;Akuntansi|616.94;Bisnis Digital|595.90;Ekonomi|585.47;Ekonomi Islam|547.42;Manajemen|597.31;Pendidikan Administrasi Perkantoran|556.06;Pendidikan Akuntansi|535.35;Ilmu Hukum|596.67;Gizi|599.70;Pendidikan Jasmani, Kesehatan, dan Rekreasi|548.56;Pendidikan Kepelatihan Olahraga|539.60;Bimbingan dan Konseling|559.52;Manajemen Pendidikan|536.55;Pendidikan Guru PAUD|499.75;Pendidikan Guru Sekolah Dasar|562.55;Teknologi Pendidikan|538.20;Hubungan Internasional|599.25;Ilmu Administrasi Negara|587.14;Ilmu Komunikasi|596.68;Ilmu Politik|558.77;Sosiologi|571.06;Kedokteran|663.96;Biologi|578.83;Fisika|542.15;Kimia|579.33;Matematika|576.75;Pendidikan Biologi|565.19;Pendidikan Fisika|498.19;Pendidikan Kimia|518.81;Pendidikan Matematika|568.42;Sains Data|616.46;Psikologi|619.18;Pendidikan Tata Boga|532.54;Pendidikan Tata Busana|518.59;Sistem Informasi|599.40;Teknik Elektro|614.11;Teknik Informatika|613.96;Teknik Mesin|593.15;Teknik Sipil|603.79;Sastra Inggris|604.29;Sastra Indonesia|552.83;Pendidikan Bahasa Inggris|591.49;Pendidikan Teknik Elektro|525.35;Pendidikan Teknik Mesin|503.85;Pendidikan Teknologi Informasi|535.09;Manajemen Informatika (D4)|586.02;Tata Boga (D4)|565.92;Teknik Sipil (D4)|603.99;Transportasi (D4)|550.30'''
e=[abs(mu('Unesa',50)+50*z(R['Unesa'][n][0]/R['Unesa'][n][1]/2)-float(v)-20) for n,v in(x.split('|') for x in UNESA.split(';'))]
print('Unesa',len(e),'prodi, galat rata-rata',round(mean(e),1));assert mean(e)<25
