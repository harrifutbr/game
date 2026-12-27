// Ligação revisada à mão entre o nome do clube no jogo e o elenco em data/squads44.js.
// Só entra aqui quem não é achado pelo nome ou é achado errado. O número é o código do elenco na ESPN
// (serve também para o escudo em assets/crests) e "tm-…" é o código no Transfermarkt.
// Lista = elenco principal mais um cadastro avulso. null = existe um xará na base, mas não é este clube.
const LINKS45={
  // Brasil
  'ABC':'9965', 'ABC FC RN':'9965', 'ASA':'6196', 'Athletic-MG':'20851', 'Atlético PR':'3458', 'Avaí FC':'9966', 'Ceára SC':'9969', 'CRB':'9970',
  'CRB AL':'9970', 'Esporte Clube Juventude':'6270', 'Gama':'6277', 'Grêmio Novorizontino':'18127', 'Imperatriz':'6195', 'Independente':null,
  'Internacional Porto Alegre':'1936', 'Joinville EC':'13143', 'Londrina EC':'17333', 'Maguary':'131681', 'Mirassol FC SP':'9169',
  'Náutico PE':'7633', 'Operário Ferroviário':'18187', 'Primavera-MT':'131679', 'RB Bragantino':'6079', 'Sociedade Esportiva do Gama':'6277',
  'Tombense FC':'17339', 'Vila Nova GO':'9973', 'Ypiranga FC':'4935', 'Ypiranga-RS':'4935',
  // Uruguai
  'Nacional':null,
  // Inglaterra
  'Arsenal FC':'359', 'Aston Villa FC':'362', 'Brentford FC':'337', 'Brighton & Hove Albion FC':'331', 'Cardiff City FC':'tm-603', 'Chelsea FC':'363',
  'Coventry City FC':'388', 'Crystal Palace FC':'384', 'Everton FC':'368', 'Fulham FC':'370', 'Hull City AFC':'306', 'Ipswich Town FC':'373',
  'Leeds United FC':'357', 'Leicester City FC':'tm-1003', 'Liverpool FC':'364', 'Manchester City FC':'382', 'Manchester United FC':'360',
  'Newcastle United FC':'361', 'Norwich City FC':'tm-1123', 'Nottingham Forest FC':'393', 'Queens Park Rangers FC':'tm-1039',
  'Sheffield United FC':'tm-350', 'Stoke City FC':'tm-512', 'Sunderland AFC':'366', 'Swansea City AFC':'tm-2288', 'Tottenham Hotspur FC':'367',
  'West Bromwich Albion FC':'tm-984', 'West Ham United FC':'tm-379', 'Wolverhampton Wanderers FC':'tm-543',
  // Escócia
  'Arsenal F.C.':'359', 'Chelsea F.C.':'363', 'Dundee United':'tm-1519', 'Everton F.C.':'368', 'Heart of Midlothian':'tm-43',
  'Ipswich Town F.C.':'373',
  // Espanha
  'CA Osasuna':'97', 'Club Atlético de Madrid':'1068', 'Deportivo Alavés':'96', 'Deportivo La Coruña':'90', 'Elche CF':'3751', 'FC Barcelona':'83',
  'Getafe CF':'2922', 'Levante UD':'1538', 'Málaga CF':'99', 'Rayo Vallecano de Madrid':'101', 'RC Celta de Vigo':'85', 'RC Deportivo La Coruña':'90',
  'RCD Espanyol de Barcelona':'88', 'Real Betis Balompié':'244', 'Real Madrid CF':'86', 'Real Racing Club de Santander':'87',
  'Real Sociedad de Fútbol':'89', 'Sevilla FC':'243', 'Valencia CF':'94', 'Villarreal CF':'102',
  // Alemanha
  '1. FC Heidenheim':'tm-2036', '1. FC Köln':'122', '1. FSV Mainz 05':'2950', 'Bayer 04 Leverkusen':'131', 'FC Bayern München':'132',
  'FC Schalke 04':'133', 'Hamburger SV':'127', 'SV 07 Elversberg':'10388', 'SV Werder Bremen':'137', 'TSG 1899 Hoffenheim':'7911',
  // Itália
  'AC Monza':'4007', 'AC Pisa':'tm-4172', 'ACF Fiorentina':'109', 'Atalanta BC':'105', 'Bologna FC 1909':'107', 'Cagliari Calcio':'2925',
  'Como 1907':'2572', 'FC Internazionale Milano':'110', 'Frosinone Calcio':'4057', 'Genoa CFC':'3263', 'Juventus FC':'111', 'Parma Calcio 1913':'115',
  'Sampdoria':'tm-1038', 'SS Lazio':'112', 'SSC Napoli':'114', 'Torino FC':'239', 'Udinese Calcio':'118', 'US Lecce':'113',
  'US Sassuolo Calcio':'3997', 'Venezia FC':'17530',
  // França
  'Angers SCO':'7868', 'AS Monaco FC':'174', 'ES Troyes AC':'170', 'ESTAC Troyes':'170', 'FC Lorient':'273', 'Le Mans FC':'2697', 'Lille OSC':'166',
  'OGC Nice':'2502', 'Olympique de Marseille':'176', 'Olympique Lyonnais':'167', 'Paris Saint-Germain FC':'160', 'Racing Club de Lens':'175',
  'RC Strasbourg Alsace':'180', 'Stade Brestois 29':'6997', 'Stade de Reims':'tm-1421', 'Stade Rennais FC 1901':'169', 'Toulouse FC':'179',
  // Portugal
  'Académico de Viseu FC':'21607', 'Casa Pia AC':'21581', 'CD Nacional Madeira':'3472', 'CD Santa Clara':'12215', 'CF Estrela da Amadora':'21610',
  'CS Marítimo':'552', 'Estoril Praia':'12216', 'FC Alverca':'21613', 'FC Arouca':'15784', 'GD Estoril Praia':'12216', 'Gil Vicente FC':'3699',
  'Moreirense FC':'3696', 'Porto':'437', 'Rio Ave FC':'3822', 'SL Benfica':'1929', 'Sport Lisboa e Benfica':'1929', 'Sporting Clube de Braga':'2994',
  'Sporting Clube de Portugal':'2250', 'Vitória Guimarães':'5309',
  // Argentina
  'Belgrano de Córdoba':'4', 'CA Independiente de Avellaneda':'11', 'CA Lanús':'12', 'CA Tigre':'7767', 'Central Córdoba SdE':'11989',
  'Club Atlético Aldosivi':'9739', 'Club Atlético Banfield':'235', 'Estudiantes LP':'8', 'Gimnasia de La Plata':'9',
  'Gimnasia y Esgrima de Mendoza':'11972', 'Gimnasia y Esgrima LP':'9', 'Instituto de Córdoba':'2975', 'Platense':'7764',
  'Sarmiento de Junín':'10158', 'Talleres de Córdoba':'19', 'Unión de Santa Fe':'20',
  // Países Baixos
  'AFC Ajax':'tm-610', 'AZ':'tm-1090', "FC Twente '65":'tm-317', 'NEC':'tm-467', 'PSV':'tm-383', 'SBV Excelsior':'tm-798', 'Telstar 1963':'tm-1434',
  // Bélgica
  'Club Brugge':'tm-2282', 'KSK Beveren':'tm-28643', 'Saint-Gilloise':'tm-3948', 'Sporting Charleroi':'tm-172',
  // Turquia
  'BB Erzurumspor':'tm-39722', 'Beşiktaş':'tm-114', 'Gençlerbirliği':'tm-820', 'İstanbul Başakşehir':'tm-6890', 'İstanbulspor AŞ':'tm-924',
  'Kasımpaşa SK':'tm-10484',
  // Grécia
  'AE Kifisia FC':'tm-30120', 'AE Lárissa':'tm-4603', 'AEK Athens FC':'tm-2441', 'Aris Saloniki':'tm-605', 'Aris Thessaloniki FC':'tm-605',
  'Asteras Tripolis FC':'tm-6676', 'Atromitos':'tm-3060', 'Atromitos FC':'tm-3060', 'Kallithea FC':'tm-3062', 'Levadiakos':'tm-2672',
  'OFI Heraklion':'tm-653', 'Olympiacos Piraeus FC':'tm-683', 'Olympiakos Piraeus':'tm-683', 'Panathinaikos':'tm-265', 'Panathinaikos FC':'tm-265',
  'Panetolikos':'tm-6418', 'Panionios GSS':'tm-169', 'PAOK FC':'tm-1091', 'PAOK Saloniki':'tm-1091', 'Volos NFC':'tm-60949',
  // Áustria
  'Austria Wien':'tm-14', 'FC Blau Weiß Linz':'tm-2157', 'Grazer AK':'tm-316', 'Rapid Wien':'tm-170', 'RB Salzburg':'tm-409', 'Sturm Graz':'tm-122',
  // Japão
  'Urawa Reds':'tm-828',
  // Coreia do Sul
  'Daejeon Citizen':'tm-6499', 'Jeonbuk Motors':'tm-6502', 'Sangju Sangmu':'tm-6505', 'Ulsan HD FC':'tm-3535', '광주 FC':'tm-30925',
  '부천 FC 1995':'tm-35759', '울산 HD FC':'tm-3535', '제주 SK FC':'tm-19684',
  // Arábia Saudita
  'Al Qadsiah FC':'tm-26069', 'Al-Ahli':'tm-18487', 'Al-Fayha':'tm-50531', 'Al-Hazem':'tm-9131', 'Al-Hilal':'tm-1114', 'Al-Ittihad':'tm-8023',
  'Al-Nassr':['tm-18544','ogol-review-0'], 'Al-Okhdood':'tm-71665', 'Al-Riyadh':'tm-31008', 'Al-Shabab':'tm-9840', 'Al-Taawoun':'tm-28844',
  'Al-Wehda':'tm-17209', 'Damac':'tm-50532', 'Neom SC':'tm-34911', 'النادي الأهلي':'tm-18487',
  // México
  'América-MEX':'tm-3631', 'Atlético San Luis':'tm-40188', 'CD Guadalajara Chivas':'tm-6711', 'Club América':'tm-3631', 'Club Atlas':'tm-8590',
  'Club León':'tm-4941', 'Club Puebla':'tm-5662', 'Cruz Azul':'tm-3711', 'Deportivo Toluca FC':'tm-1804', 'Gallos Blancos':'tm-4961',
  'Guadalajara':'tm-6711', 'Pumas UNAM':'tm-7633', 'UANL Tigres':'tm-7055',
  // EUA
  'CF Montréal':'tm-4078', 'Chicago Fire':'ogol-review-2', 'Inter Miami':'ogol-review-1', 'LA Galaxy':'tm-1061', 'Saint Louis City':'tm-82686',
  // Colômbia
  'Alianza Valledupar':'tm-22902', 'América de Cali':'tm-2352', 'Boyacá Chicó':'tm-14649', 'Fortaleza FC':'tm-32041',
  'Junior de Barranquilla':'tm-11854', 'La Equidad':'tm-17425', 'Millonarios Bogotá':'tm-2350',
  // Austrália
  'Adelaide United Football Club':'tm-875', 'Brisbane Roar FC':'tm-7831', 'Central Coast Mariners FC':'tm-6954', 'Melbourne Victory FC':'tm-7006',
  'Newcastle Jets FC':'tm-5551', 'Perth Glory FC':'tm-970', 'Western Sydney Wanderers FC':'tm-36100'
};
