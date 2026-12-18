(function(){

var HIGHLIGHTS = [
  "27.1–2|Geneva","26.12.3–27.4.4|Ljubljana","26.12.2–6|Miami","26.11.19|Geneva","26.11.14|London","26.10.31–12.13|Beijing","26.10.20–12.19|Paris","26.10.12","26.10.7|New York", "26.10.2–11.22|Turku","26.9.18–27.1.17|London","26.8.29–11.1|New York","26.7.17-9.20|Eindhoven","26.7.9","26.6.23","26.6.18|New York","26.6.12|New York","26.5.26","26.4.28|Geneva","26.4.20|San Francisco","26.3.17–29|Hong Kong",
  "26.3.16","26.3.21-8.16|Singapore","26.3|New York","26.2.28","26.2.19",
  "26.1.20|Singapore","26.1.9|Shanghai","25.12–26.1|New York","25.11|Buenos Aires",
  "25.10","25.10–11|France","25.10.30","25.10.28","25.10.3–26.2.1|Warsaw",
  "25.9.12–26.1.4|Berlin","25.8|New York","25.8.6","25.7.24|Beijing",
  "25.7.16","25.7.2","25.6.19","25.6.18","25.6.16–8.31|Beijing",
  "25.6.16–22|Basel","25.6.6|New York","25.5.3–8.23|San Francisco",
  "25.3.11","25.2.3|New York","25.1.20","24.9.14|San Francisco",
  "24–25|New York","24.9–12|New York","24.8.26|Seoul","24.5|San Francisco",
  "24.4.9","24.3.28","23.9.18",
  "23.7","23.5|Princeton NJ","22.7–8|New York","22.6|Svalbard"
];

// Format: ["YY.M.D|City", '<description HTML>', "TYPE", ["category"]]
// Categories: "exhibition" "talk" "publication" "interview" "press" "residency" "initiatives"
var D = [
  ["27.1–2|Geneva",              'Residency, <b>Arts at CERN</b>', "RESIDENCY", ["residency"]],
  ["27|San Francisco",           '<a href="https://longnow.org/labs/001/2/"><b>Long Now Labs</b>, Lab 001.2: "Epistemic Cycles" (Working Group)</a>', "PROGRAM", ["residency"], "27_Long Now Labs.jpg"],
  ["26.12.16",                   '<a href="https://lettersfromayoungtechnologist.com/#where-is-the-gourd"><b>Letters from a Young Technologist</b>, "Where Is the Gourd? Notes Toward Resonance"</a>', "PUBLICATION", ["publication"], "26.12.16_Letters from a Young Technologist.jpg"],
  ["26.12.3–27.4.4|Ljubljana",   '<a href="https://www.bio.si/en/exhibition"><b>BIO 29 Biennial of Design</b>, "Soft Fields"</a>', "EXHIBITION", ["exhibition"], "26.12.3_BIO29.jpg"],
  ["26.12.2–6|Miami",            '<a href="https://untitledartfairs.com/"><b>Untitled Art</b>, presented by ArtVerse + Bitforms</a>', "EXHIBITION", ["exhibition"]],
  ["26.11.19|Geneva",           '<a href="https://indico.cern.ch/event/1702954/"><b>Arts at CERN</b>, CERN Art & Science Summit: "The Hybrid Nexus"</a>', "TALK", ["talk"], "26.11.19_CERN.jpg"],
  ["26.11.14|London",           '<a href="https://www.arebyte.com/events/artist-talks-performance-slipstream"><b>arebyte</b>, "Digital Worlds, Alternative Futures: Skawennati, Wendi Yan and Kinnari Saraiya"</a>', "TALK", ["talk"], "26.11.14_arebyte.jpg"],
  ["26.10.31–12.13|Beijing",    '<a href="https://www.galerieursmeile.com"><b>Galerie Urs Meile</b>, "Time Out of Joint"</a>', "EXHIBITION", ["exhibition"], "26.10.31_Urs Meile.jpg"],
  ["26.10.20–12.19|Paris",      '<a href="https://www.artverse.fr"><b>ArtVerse</b>, "To Make A World Out of Sediment and Sky" (Two-person show with Camilla Alberti)</a>', "SOLO EXHIBITION", ["exhibition"], "26.10.20_ArtVerse.jpg"],
  ["26.10.12",                 '<a href="https://umbigo.space/en/post-digital/fantasmas_do_progresso_wendi_yan_sobre_erros_de_traducao_conhecimento_perdido_e_a_vida_pos-morte_da_ciencia-utieyp-6acca262dceec5b5f8291c35"><b>Umbigo Magazine</b>, "Ghosts of Progress: Wendi Yan on Mistranslation, Lost Knowledge and the Afterlives of Science", conversation with Alexander Burenkov</a>', "INTERVIEW", ["interview"], "26.10.12_Umbigo.jpg"],
  ["26.10.7|New York",          '<a href="https://powerhousearts.org/event/from-oil-paints-to-virtual-reality-innovation-is-the-medium"><b>Powerhouse Arts</b>, "From Oil Paints to Virtual Reality: Innovation is the Medium", Panel with Jazia Hammoudi and Ruby Thelot, moderated by Rubén Polendo</a>', "TALK", ["talk"], "26.10.7_Powerhouse Arts.avif"],
  ["26.10.2–11.22|Turku",       '<a href="https://turuntaidemuseo.fi/en/nayttelyt/wendi-yan"><b>Turku Art Museum</b>, "Dream of Walnut Palaces" (Solo Presentation)</a>', "SOLO EXHIBITION ✦", ["exhibition"], "26.10.2_Turku Art Museum.jpg"],
  ["26.9.25–10.17|San Francisco", '<a href="https://www.tiat.place/exhibitions"><b>TIAT</b>, "Chinamaxxing"</a>', "EXHIBITION", ["exhibition"]],
  ["26.9.18–27.1.17|London",    '<a href="https://www.arebyte.com/slipstream"><b>arebyte</b>, "Slipstream"</a>', "EXHIBITION", ["exhibition"], "26.9.18_arebyte.jpg"],
  ["26.9.9–13|Linz",           '<a href="https://ars.electronica.art/negotiatinghumanity/en/view/ghost-stories-negotiating-between-worlds-39938ddb450c8079978eee12b2bd374e/"><b>Ars Electronica Festival</b>, "Ghost Stories: Negotiating Between Worlds"</a>', "SCREENING", ["exhibition"], "26.9.9_Ars Electronica.jpg"],
  ["26.9.1",                   '<a href="https://www.volkskrant.nl/tentoonstellingen/een-mammoet-moet-in-wendi-yans-animatiefilm-de-wereld-redden-maar-daar-heeft-zij-helemaal-geen-zin-in~bc67a756d/"><b>de Volkskrant</b>, "Een mammoet moet in Wendi Yans animatiefilm de wereld redden, maar daar heeft zij helemaal geen zin in"</a>', "PRESS", ["press"], "26.9.1_de Volkskrant.jpg"],
  ["26.8.29–11.1|New York",    '<a href="https://www.harvestworks.org/event/in-other-forms/"><b>Harvestworks</b>, "In Other Forms"</a>', "EXHIBITION", ["exhibition"], "26.8.29_Harvestworks.jpg"],
  ["26.7.17-9.20|Eindhoven",        '<a href="https://mu.nl/event/opening-night-metabolising-time"><b>MU Hybrid Art House</b>, "Rhythms Beyond Linearity"</a>', "EXHIBITION", ["exhibition"], "26.7.17_MU Hybrid Art House.png"],
  ["26.7.9",                   '<a href="https://www.koozarch.com/interviews/m-design-trust-research-fellowship-with-flora-weil-and-wendi-yan"><b>KoozArch</b>, "M+ / Design Trust Research Fellowship: Thinking in Parallel with Flora Weil and Wendi Yan"</a>', "INTERVIEW", ["interview"], "26.7.9_KoozArch.png"],
  ["26.6.23",                  '<a href="https://analogue.press/p/the-revival-funds-inaugural-cohort"><b>The Revival Fund</b>, Announcing our inaugural cohort of grantees </a>',"INITIATIVE", ["initiatives"], "26.6.23_Revival Fund.png"],
  ["26.6.18|New York",         '<b>Office of Applied Strategy</b>, Practical Aesthetic Service, Panel with Sarah Hromack-Chan, Justin Morris-Marano, and Xandra Beverlin', "TALK", ["talk"], "26.6.18_Office of Applied Strategy.jpg"],
  ["26.6.12|New York",         '<a href="https://www.biodesignchallenge.org/summit-2026"><b>Biodesign Summit</b>, MoMA</a>', "TALK", ["talk"]],
  ["26.6.11|New York",         '<a href="https://www.instagram.com/p/DZc6QOolagR/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA=="><b>Hyundai Artlab</b>, Guest Editor, June Editor Pick</a>', "PUBLICATION", ["publication", "initiatives"], "26.6.11_Hyundai.png"],
  ["26.6.5-8.9|Melbourne",         '<a href="https://ncm.org.au/exhibitions/stigmergy#6"><b>NCM Melbourne</b>, "Stigmergy"</a>', "EXHIBITION", ["exhibition"], "26.6.5_NCM Stigmergy.png"],
  ["26.6.4|New York",          '<a href="https://www.onx.studio/onx-programming/onxscreens"><b>Onassis Foundation</b>, ONX Screens</a>', "EXHIBITION", ["exhibition"]],
  ["26.5.26",                  '<a href="https://www.artandmarket.net/conversation/2026/05/22/conversation-with-wendi-yan-h7z2r"><b>Art & Market</b>, "Conversation with Wendi Yan"</a>', "INTERVIEW", ["interview"], "26.5.26_Art&Market.png"],
  ["26.5.12|Berlin",           '<a href="https://diffrakt.space/events/trees-and-termites-ghosts-and-goddesses/"><b>diffrakt</b>, "Trees and Termites, Ghosts and Goddesses"</a>', "SCREENING", ["exhibition"]],
  ["26.5.8|Venice",            '<a href="https://www.cyfest.art/cyfest-17-venice"><b>CYFEST 17</b>, International Media Art Festival</a>', "EXHIBITION", ["exhibition"], "26.5.9_CYFEST.png"],
  ["26.4.28|Geneva",           '<a href="https://arts.cern/artist/wendi-yan/"><b>CERN Collide Stockholm</b>, Honorary Mention</a>', "RESIDENCY", ["residency"], "26.4.28_CERN.png"],
  ["26.4.20|San Francisco",    '<a href="https://newaesthetics.art/grants"><b>New Aesthetics Grant</b></a>', "GRANT", ["residency"]],
  ["26.3.25|Hong Kong",        '<a href="https://www.kaitaksportspark.com.hk/events-tickets/kai-tak-art-week-2026"><b>K11 | Kai Tak Art Week</b>, Panel with Jiabao Li and Connie Butler, Panel with Sougwen Chung and Scott Moore</a>', "TALK", ["talk"], "26.3.25_Kai Tak Art Week.jpg"],
  ["26.3.24|Hong Kong",        '<a href="https://mc2.art/events/lacma-digital-leaders-digital-art-conversations"><b>LACMA</b>, Digital Art Conversation</a>', "TALK", ["talk"], "26.3.24_LACMA.jpg"],
  ["26.3.21-8.16|Singapore",        '<a href="https://www.marinabaysands.com/museum/programmes/talks/expanded-anatomies.html"><b>ArtScience Museum Singapore</b>, "Flesh and Bones: The Art of Anatomy", Opening Symposium</a>', "EXHIBITION<br>TALK", ["exhibition","talk"], "26.3.21_ArtScience Museum.jpg"],
  ["26.3.17–29|Hong Kong",     '<a href="https://www.kaitaksportspark.com.hk/event/kai-tak-art-week-2026"><b>Kai Tak Art Week</b>, 脊石循息 The Cosmos Breathes through a Porous Body</a>', "EXHIBITION<br>TALK ✦", ["exhibition"], "26.3.17_Kai Tak Art Week.jpg"],
  ["26.3.16",                  '<a href="https://www.lerandom.art/editorial/wendi-yan-karyn-nakamura-on-the-artifice-of-knowledge"><b>Le Random</b>, "Wendi Yan & Karyn Nakamura on the Artifice of Knowledge"</a>', "INTERVIEW", ["interview"], "26.3.16_Le Random.jpg"],
  ["26.3.10|New York",         '<b>The Wythe</b>, "XTRTRRSTRLS"', "SCREENING", ["exhibition"]],
  ["26.3.8|Berkeley CA",       '<b>120710</b>, "One Molecule Said Yes to Another"', "EXHIBITION", ["exhibition"]],
  ["26.3.6|New York",          '<b>Projekt Blank</b>, "Unstable Systems", conversation with Ivana Dama and Ben Shirken', "TALK", ["talk"]],
  ["26.3|Los Angeles",         '<b>LA Central Library</b>', "EXHIBITION", ["exhibition"]],
  ["26.3|New York",            '<b>Google</b>, Flow Session Artist', "RESIDENCY", ["residency"]],
  ["26.3|online",              '<b>University of Pennsylvania</b>, Guest artist talk', "TALK", ["talk"]],
  ["26.2.28",                  '<a href="https://titles.substack.com/p/do-ais-long-for-a-self-generating"><b>TITLES</b>, "Do AIs Long for a Self-Generating World?"</a>', "PUBLICATION", ["publication"], "26.2.28_TITLES.png"],
  ["26.2.28|Los Angeles",      '"Code Name: Doll House"', "EXHIBITION", ["exhibition"]],
  ["26.2.19",                  '<a href="https://therevivalfund.com/"><b>The Revival Fund</b></a>, Open Call Launches', "INITIATIVE", ["initiatives"]],
  ["26.2.7|online",            '<b>Future Finds</b>, "Beyond a thermodynamic energy future", conversation with Kelsey Chen', "TALK", ["talk"]],
  ["26.2.5",                   '<a href="https://interactfellowship.substack.com/p/in-conversation-with-wendi-yan"><b>Interact Fellowship</b>, Interview</a>', "INTERVIEW", ["interview"]],
  ["26.1.20|Singapore",        '<b>Artspace @ Helutrans Gallery 1</b>, "The 6th VH Award", Singapore Art Week', "EXHIBITION", ["exhibition"], "26.1.20_Artspace Helutrans.png"],
  ["26.1.9|Shanghai",          '<b>BANK</b>, "New Earth"', "EXHIBITION", ["exhibition"], "26.1.9_BANK.png"],
  ["25.12.4",                  '<b>China Academy of Art</b>, Guest artist talk, Open Media Department, online', "TALK", ["talk"]],
  ["25.12–26.1|New York",      '<b>A24 Labs</b>, Storyhacking Resident', "RESIDENCY", ["residency"]],
  ["25.11|Buenos Aires",       '<b>Valerie\'s Factory</b>, "Cafe.exe", curated by Alice Scope, co-presented with Serpentine FAE and Artdao', "EXHIBITION", ["exhibition"]],
  ["25.10.30",                 '<a href="https://artlab.hyundai.com/editorial/letter-from-the-editors-reimagining-the-archive"><b>Hyundai Artlab</b>, "Letter From the Editors: Reimagining the Archive"</a>', "EDITORIAL", ["interview"], "25.10.30_Hyundai Artlab.png"],
  ["25.10.28",                 '<a href="https://www.youtube.com/watch?v=mhyY2SWZlro"><b>CIFRA TV</b>, "Wendi Yan on Worldbuilding, Extinction & Feeling Things for Mammoths."</a>', "INTERVIEW", ["interview"], "25.10.28_CIFRA TV.jpg"],
  ["25.10.21|New York",        '<b>Lux AI Summit</b>, Spring Studios', "EXHIBITION", ["exhibition"]],
  ["25.10.17–30|Shanghai",     '<b>TANK Art Center</b>, "The Electrified Kids", The 8th International Intermedia Festival', "EXHIBITION", ["exhibition"]],
  ["25.10.11|Los Angeles",     '<b>SV Studios</b>, "New Syntax", curated by Alice Scope', "EXHIBITION", ["exhibition"], "25.10.11_SV Studios.jpg"],
  ["25.10.3–26.2.1|Warsaw",    '<a href="https://u-jazdowski.pl/en/programme/exhibitions/if-then"><b>Ujazdowski Castle Center for Contemporary Art</b>, "If/then", curated by Sara Szostak, Marta Grytczuk</a>', "EXHIBITION", ["exhibition"], "25.10.3_Ujazdowski.jpg"],
  ["25.10",                    '<a href="https://www.britishcouncil.org/research-insight/arts-and-technologies-china"><b>British Council</b>, "China Art and Technology Report"</a>', "PRESS", ["press"], "25.10_British Council.png"],
  ["25.10",                    '<a href="https://mp.weixin.qq.com/s/KYRMpUNSQL713dZtU6lMBw"><b>Numero Magazine (China)</b>, "会见空腔"</a>', "INTERVIEW", ["interview"], "25.10_Numero.jpg"],
  ["25.10",                    '<a href="https://berggruen.org/library/proxima-kosmos-volume-2"><b>Berggruen Press</b>, "Science in the Unhomely Clouds", in <i>Proxima Kósmos: Volume II</i>, ed. Claire Webb</a>', "PUBLICATION", ["publication"], "25.10_Berggruen Press_Proxima Kosmos.jpg"],
  ["25.10–11|France",          '<b>Château du Feÿ</b>, Glitch art/tech residency', "RESIDENCY", ["residency"]],
  ["25.9.12–26.1.4|Berlin",    '<a href="https://stiftung-stmatthaeus.de/ausstellungen/lichtan-lichtaus/"><b>Stiftung St. Matthäus</b>, "Lights Off Lights On", curated by Anna-Catharina Gebbers</a>', "EXHIBITION", ["exhibition"]],
  ["25.9.12|Berlin",           '<b>Hamburger Bahnhof</b>, "Videoart at Midnight," Berlin Art Week Garten', "SCREENING", ["exhibition"]],
  ["25.9.11–10.31|Shanghai",   '<b>BAM</b>, "Cosmic Arclight", curated by Iris Long', "EXHIBITION", ["exhibition"]],
  ["25.9.5|Spain",             '<a href="https://soloaiaward.com/">SOLO AI Award, Finalist, Onkaos</a>', "AWARD", ["residency"]],
  ["25.9.3–7|Linz",            '<a href="https://ars.electronica.art/panic/en/view/artists-perspective-23038ddb450c80e7a1a0e59cda51d5dc/"><b>Ars Electronica Festival</b>, Artist talk at the Expanded Conference, VH Award Presentation, Deep Space</a>', "EXHIBITION<br>TALK", ["exhibition","talk"], "25.9.3_Ars Electronica.jpg"],
  ["25.9",                     '<a href="https://www.monopol-magazin.de/wendi-yan-verschiedene-versionen-der-realitaet"><b>Monopol Magazine</b>, "Watchlist", written by Elke Buhr</a>', "INTERVIEW", ["interview"], "25.9_Monopol.jpeg"],
  ["25.8.23|San Francisco",    '"Visions of Phosphine Earth", <b>Slash</b>', "SCREENING", ["exhibition"]],
  ["25.8.6",                   '<a href="https://ars.electronica.art/aeblog/en/2025/08/06/the-6th-vh-award-a-dream-that-wanders-as-if-it-were-real/"><b>Ars Electronica Blog</b>, Son Hyerim, "The 6th VH Award: A Dream That Wanders as If It Were Real"</a>', "INTERVIEW", ["interview"], "25.8.6_Ars Electronica.jpg"],
  ["25.8.1|Idyllwild CA",      '"Visions of Phosphine Earth", <b>FWB Fest</b>, with Berggruen Institute', "SCREENING", ["exhibition"]],
  ["25.8|New York",            '<a href="https://www.newinc.org/members"><b>NEW INC</b>, Y12 Extended Realities Track</a>', "RESIDENCY", ["residency"]],
  ["25.7.24|Beijing",          '<b>VH AWARD Salon</b>, Speculative Worldbuilding with AI, conversation with Robin Mallick, Beichen Yang and Ziyang Wu, Hyundai Motorstudio', "TALK", ["talk"]],
  ["25.7.16",                  '<a href="https://mp.weixin.qq.com/s/sDBtWj2yWVAmLdLee4FpOA"><b>艺术商业</b>, "《胡桃宫梦志》：当我们在思考&#x2018;假如&#x2019;的时候，我们究竟在思考什么？"</a>', "INTERVIEW", ["interview"], "25.7.16_Art&Business.png"],
  ["25.7.12",                  '<a href="https://www.sursuma.com/magazine/wendi-yan"><b>Sursuma Magazine</b>, "Wendi Yan"</a>', "INTERVIEW", ["interview"]],
  ["25.7.11",                  '<a href="https://mp.weixin.qq.com/s/x0GajegDsM7AY68qLqvJMA"><b>新周刊</b>, "这些创作者，并不惧怕AI的到来"</a>', "INTERVIEW", ["interview"], "25.7.11_NewWeekly.png"],
  ["25.7.9",                   '<a href="https://futurerelics.berggruen.org/daoist-alchemy"><b>Berggruen Institute</b>, "Daoist Diagram for Carbon Alchemy", in <i>Future Wunderkammer</i>, ed. Claire Webb</a>', "COMMISSION<br>WRITING ✦", ["exhibition","publication"], "25.7.9_Berggruen Institute_Daoist Alchemy.png"],
  ["25.7.9",                   '<a href="https://mp.weixin.qq.com/s/Uw-lW3vDbosYPJ57Z1od-Q"><b>Artisle 艺术岛屿</b>, "VH AWARD —— 新媒体艺术的悖论与可能"</a>', "INTERVIEW", ["interview"], "25.7.9_Artisle.png"],
  ["25.7.2",                   '<a href="https://mp.weixin.qq.com/s/bXCfkiTY7CWhFmoB2zA9KQ"><b>Meta Eye</b>, "颜文笛 | 当一位道士改写现代科学"</a>', "INTERVIEW", ["interview"], "25.7.2_Meta Eye.png"],
  ["25.6.29",                  '<b>Xiamen University</b>, Guest artist talk, "Bodies of Water" by Giulia Colletti', "TALK", ["talk"]],
  ["25.6.25",                  '<a href="https://www.spikeartmagazine.com/articles/sixth-vh-award-hek-basel"><b>Spike Art Magazine</b>, "The 6th VH Award at HEK"</a>', "PRESS", ["press"], "25.6.25_Spike.png"],
  ["25.6.20",                  '<a href="https://ocula.com/magazine/art-news/the-art-world-this-week-20-june-2025/"><b>Ocula</b>, "The Art World This Week: 20 June 2025"</a>', "PRESS", ["press"], "25.6.20_Ocula.png"],
  ["25.6.19",                  '<a href="https://reader.futureartecosystems.org/briefing/fae5/05-artist"><b>Serpentine</b>, Future Art Ecosystems 5: Art x Creative R&D, Contributor</a>', "EDITORIAL", ["interview"], "25.6.19_Serpentine.jpg"],
  ["25.6.18",                  '<a href="https://www.artasiapacific.com/shows/the-vh-award-announces-grand-prix-recipient-and-exhibitions-of-the-6th-vh-award/"><b>ArtAsiaPacific</b>, "The VH Award Announced Grand Prix Recipient and Exhibitions of the 6th VH Award"</a>', "PRESS", ["press"], "25.6.18_ArtAsiaPacific.png"],
  ["25.6.18",                  '<a href="https://www.e-flux.com/announcements/659673/sixth-vh-award-grand-prix-recipient-and-exhibitions/"><b>e-flux</b>, "Sixth VH AWARD Grand Prix recipient and exhibitions"</a>', "PRESS", ["press"], "25.6.18_E-Flux.png"],
  ["25.6.18",                  '<b>Hyundai Motor Group, The Sixth VH Award, Grand Prix</b>, Press: <a href="https://www.e-flux.com/announcements/659673/sixth-vh-award-grand-prix-recipient-and-exhibitions/">e-flux</a>, <a href="https://www.artasiapacific.com/shows/the-vh-award-announces-grand-prix-recipient-and-exhibitions-of-the-6th-vh-award/">ArtAsiaPacific</a>, <a href="https://www.monopol-magazin.de/vh-award-2025-geht-wendi-yan-fuer-dream-walnut-palaces">Monopol</a>, <a href="https://www.spikeartmagazine.com/articles/sixth-vh-award-hek-basel">Spike</a>', "AWARD<br>PRESS", ["residency","press"], "25.6.18_Vision Hall.jpg"],
  ["25.6.16–8.31|Beijing",     '<a href="https://motorstudio.hyundai.com.cn/english/list-45.html"><b>Hyundai Motorstudio</b>, The 6th VH Award Exhibition</a>', "EXHIBITION", ["exhibition"], "25.6.18_Hyundai Motorstudio.jpg"],
  ["25.6.16–22|Basel",         '<a href="https://hek.ch/programm/ausstellungen/6th-vh-award"><b>House of Electronic Arts (HEK)</b>, The 6th VH Award</a>', "EXHIBITION", ["exhibition"], "25.6.16_HEK.jpeg"],
  ["25.6.6",                   '<a href="https://artlab.hyundai.com/editorial/q-and-a-with-dawn-chan-and-the-6th-vh-award-finalists-technological-mythmaking-part-1"><b>Hyundai Artlab</b>, "Q&A with Dawn Chan and the 6th VH AWARD Finalists: Technological Mythmaking", written by Dawn Chan</a>', "INTERVIEW", ["interview"], "25.6.6_Hyundai Artlab.png"],
  ["25.6.6|New York",          '<b><a href="https://www.demofestival.org/">NEW INC DEMO 2025</a></b>, conversation with Darren Zhu', "TALK", ["talk"], "25.6.6 NEW INC DEMO.jpg"],
  ["25.6",                     '<b>South Park Commons</b>, Member Residency', "RESIDENCY", ["residency"]],
  ["25.5.4|New York",          '<a href="https://rhizome.org/events/survival-strategies/"><b>Rhizome World</b>, Survival Strategies: The Dao of Planetary Breath, conversation with Yunuen Rhi, Banyi Huang and Zandie Brockett</a>', "TALK", ["talk"]],
  ["25.5.3–8.23|San Francisco",'<a href="https://www.slashart.org/lagrange-point/"><b>Slash</b>, "Lagrange Point", curated by Ninth Planet</a>', "EXHIBITION", ["exhibition"], "25.5.3_Slash.jpg"],
  ["25.4.29",                  '<b>Princeton University</b>, Visual Arts Panel, Alumni Day', "TALK", ["talk"]],
  ["25.4.22",                  '<b>Rutgers Design Lecture Series</b>, Artist talk, New Brunswick NJ', "TALK", ["talk"]],
  ["25.4–5",                   '<b>Fuser Residency</b>', "RESIDENCY", ["residency"]],
  ["25.3.19",                  '<b>NYU Shanghai</b>, Guest artist talk, "Baby by Design" by Flora Weil', "TALK", ["talk"]],
  ["25.3.11",                  '<a href="https://www.youtube.com/watch?v=QZvPNSwk3Gk"><b>Steve Jobs Archive Fellowship</b>, Year-end talk, recorded at Skywalker Ranch, October 2024</a>', "TALK", ["talk"], "25.3.11_Steve Jobs Archive Fellowship.jpg"],
  ["25.3.9|Austin",            '<b>SeedAI House at SXSW</b>, "Bio-Digital Play", conversation with Will Freudenheim', "TALK", ["talk"], "25.3.9_SeedAI.jpeg"],
  ["25.3.2|Los Angeles",       '<b>Now Instant Image Hall</b>, "Kevin Peter He, Wendi Yan, Alice Bucknell: Cinematic Engine"', "SCREENING", ["exhibition"]],
  ["25.2.8",                   '<b>M+ Museum and Design Trust</b>, Design in Rising Winds, research atlas by Flora Weil', "EXHIBITION", ["exhibition"]],
  ["25.2.3|New York",          '<a href="https://apossible.com/interviews/wendi-yan-is-an-artist"><b>APOSSIBLE</b>, "Wendi Yan, Artist"</a>', "INTERVIEW", ["interview"], "25.2.3_Apossible.png"],
  ["25.1.20",                  '<a href="https://history.princeton.edu/undergraduate/alumni-journeys/wendi-yan-23"><b>Princeton History Department</b>, Alum interview</a>', "INTERVIEW", ["interview"], "25.1.20_Princeton.png"],
  ["25|Shanghai",              '<b>BAM</b>, Cosmic Arclight Residency', "RESIDENCY", ["residency"]],
  ["24.12.31|Shanghai",        '<b>TANK Art Center</b>, "GAME OM"', "EXHIBITION", ["exhibition"]],
  ["24.11.15",                 '<a href="https://caldo-worldwide.com/collections/books/products/interplay-will-freudenheim-william-morgan"><b>Caldo Worldwide</b>, Essay on Biotopy, in <i>Interplay</i></a>', "PUBLICATION", ["publication"], "24.11.14_Caldo Worldwide.png"],
  ["24.11.2|Beijing (virtual)",'<a href="https://mp.weixin.qq.com/s/sTZgw613TbX-s_8Cyat_6A"><b>Assembly 拆东西研究所</b>, "Labour, Choices, and Intention: AI & Art Through Two Texts", conversation with Yilun Li, Ziyang Wu, Gary Zhexi Zhang, Tinghao Zhou and Iris Long</a>', "TALK", ["talk"]],
  ["24.10.26|New York",        '<b>NEW INC Creative Science Dinner #4: Rewilding</b>, Biotopy (game)', "EXHIBITION", ["exhibition"]],
  ["24.10.25|New York",        '<b>HEART 442 Broadway</b>, Lavender Town', "EXHIBITION", ["exhibition"]],
  ["24.10.19|New York",        '"Tale of the Mammoth Goddess", Cinema Village, Science New Wave Festival', "EXHIBITION", ["exhibition"]],
  ["24.9.22|Spain",            '<b>Evaristo Valle Museum</b>, "Cyborg Horizons"', "EXHIBITION", ["exhibition"]],
  ["24.9.14|San Francisco",    '<a href="https://2024.grayareafestival.io/"><b>Gray Area Festival 10</b></a>, "Putting History into the Future"', "TALK", ["talk"], "24.9.14_Gray Area Festival 10.jpg"],
  ["24.9–12|New York",         '<a href="https://eyebeam.org/"><b>Eyebeam Residency</b></a>', "RESIDENCY", ["residency"]],
  ["24.9|Tokyo",               '<b>MESH Studio</b>, Digital Architecture Lab', "GRANT", ["residency"]],
  ["24.8.26|Seoul",            '<a href="https://vhaward.com/6th-award/">The 6th VH Award, Finalist, Hyundai Motor Group</a>', "AWARD", ["residency"]],
  ["24.6.8|New York",          '<b>Artifice</b>, "Deus, Sex, Machina"', "EXHIBITION", ["exhibition"]],
  ["24.5.28",                  '<a href="https://www.instagram.com/p/C7RMvg9oIOt/"><b>Trust</b>, "Mammoth Technology: Worlding R&D Aesthetics"</a>', "TALK", ["talk"]],
  ["24.5|San Francisco",       '<a href="https://cosmos-institute.org/"><b>Cosmos Ventures</b>, Prototypes for the Philosophy of Technology Grant</a>', "GRANT", ["residency"]],
  ["24.5",                     '<b>Ethereum Foundation</b>, Summer of Protocols', "GRANT", ["residency"]],
  ["24.4.9",                   '<a href="https://press.asimon.com/articles/antimalarial-drug"><b>Asimov Press</b>, "Discovering an Antimalarial Drug in Mao\'s China"</a>', "PUBLICATION", ["publication"], "24.4.9_Asimov Press.png"],
  ["24.3.28",                  '<a href="https://wetransfer.com/blog/story/wetransfer-launches-networked-worlds-memo/"><b>WeTransfer and Co-Matter</b>, "Networked Worlds: Research Memo"</a>', "WRITING<br>EDITORIAL", ["publication","interview"], "24.3.28_WeTransfer and Co-Matter.png"],
  ["24.3.22|Cambridge",        '<b>Harvard University</b>, Unfiguring: Experiments in Art and Science', "TALK", ["talk"]],
  ["24.3.15|Los Angeles",      '<b>Last Projects</b>, "Dear Beings"', "EXHIBITION", ["exhibition"]],
  ["24–25|New York",           '<a href="https://www.newinc.org/members"><b>NEW INC</b>, Y11 Creative Science Track</a>', "RESIDENCY", ["residency"]],
  ["23.11.4|Beijing (virtual)",'<a href="https://xvirtual.org/"><b>X Virtual</b>, "A Mammoth Gathering", X Museum</a>', "TALK", ["talk"]],
  ["23|Brooklyn NY",           '<b>Interact Symposium</b>, "Mammoths and the Post-Anthropocene"', "TALK", ["talk"]],
  ["23|online",                '<b>Stanford HAI Generative AI Working Group</b>, "Beyond Imitation: Alien Worldbuilding with AI"', "TALK", ["talk"]],
  ["23.9.18",                  '<a href="https://www.wallpaper.com/tech/the-steve-jobs-archive-announces-the-first-recipients-of-its-creative-fellowship"><b>Wallpaper</b>, "The Steve Jobs Archive announces the first recipients of its creative fellowship"</a>', "PRESS", ["press"], "23.9.18_Wallpaper.png"],
  ["23.7",                     '<a href="https://www.coeval-magazine.com/coeval/wendi-yan"><b>Coeval Magazine</b>, "Wendi Yan", written by Oscar Salguero</a>', "INTERVIEW", ["interview"], "23.7_Coeval.png"],
  ["23.5|Princeton NJ",        '<a href="https://vimeo.com/829835865"><b>Lewis Center for the Arts, Princeton University</b>, "A Tiny Museum of Mammoth Technologies"</a>', "SOLO EXHIBITION ✦<br>EDITORIAL", ["exhibition","interview"], "23.5_Lewis Center for the Arts.png"],
  ["23.5.1|Princeton NJ",      '<b>Friend Center for Engineering Education, Princeton University</b>, "Art of Science"', "EXHIBITION", ["exhibition"]],
  ["22.7–8|New York",          '<b>Interact Residency</b>', "RESIDENCY", ["residency"]],
  ["22.6|Svalbard",            '<b>The Arctic Circle</b>, Art & Science Expedition', "RESIDENCY", ["residency"]],
  ["21|virtual",               '<b>EyeJack Gallery</b>, "Prosthetic Reality V.2"', "EXHIBITION", ["exhibition"]]
];

function filterRows(f) {
  document.querySelectorAll('.wy-table tr').forEach(function(tr) {
    var c = tr.dataset.cats || '';
    var show = false;
    if      (f === 'all')         show = true;
    else if (f === 'highlight')   show = tr.dataset.hi === '1';
    else if (f === 'exhibition')  show = c.indexOf('exhibition') > -1;
    else if (f === 'talk')        show = c.indexOf('talk') > -1;
    else if (f === 'publication') show = c.indexOf('publication') > -1;
    else if (f === 'editorial')   show = c.indexOf('interview') > -1 || c.indexOf('press') > -1;
    else if (f === 'residency')   show = c.indexOf('residency') > -1;
    else if (f === 'initiatives') show = c.indexOf('initiatives') > -1;
    tr.classList.toggle('hidden', !show);
  });
}

// Inject styles immediately when script loads
function injectStyles() {
  if (document.getElementById('wy-table-injected-style')) return;
  var style = document.createElement('style');
  style.id = 'wy-table-injected-style';
  style.textContent = [
    '@media screen and (min-width: 769px) {',
    '  column-unit[slot="1"] {',
    '    position: sticky !important;',
    '    top: 0 !important;',
    '    height: 100vh !important;',
    '    max-height: 100vh !important;',
    '    display: flex !important;',
    '    flex-direction: column !important;',
    '    overflow: hidden !important;',
    '    box-sizing: border-box !important;',
    '    padding-bottom: 2rem !important;',
    '  }',
    '}',
    '#wy-header {',
    '  flex-shrink: 0 !important;',
    '}',
    '#wy-scroll {',
    '  flex: 1 1 auto !important;',
    '  overflow-y: auto !important;',
    '  overflow-x: hidden !important;',
    '  min-height: 0 !important;',
    '  -webkit-overflow-scrolling: touch !important;',
    '  scrollbar-width: thin !important;',
    '  scrollbar-color: rgba(0,0,0,0.2) transparent !important;',
    '}',
    '#wy-scroll::-webkit-scrollbar {',
    '  width: 4px !important;',
    '}',
    '#wy-scroll::-webkit-scrollbar-track {',
    '  background: transparent !important;',
    '}',
    '#wy-scroll::-webkit-scrollbar-thumb {',
    '  background: rgba(0,0,0,0.2) !important;',
    '  border-radius: 2px !important;',
    '}',
    '#wy-scroll::-webkit-scrollbar-thumb:hover {',
    '  background: rgba(0,0,0,0.4) !important;',
    '}',
    '@media screen and (max-width: 768px) {',
    '  column-unit[slot="1"] {',
    '    height: auto !important;',
    '    max-height: none !important;',
    '    position: static !important;',
    '    overflow: visible !important;',
    '    display: block !important;',
    '  }',
    '  #wy-scroll {',
    '    max-height: 70vh !important;',
    '    overflow-y: auto !important;',
    '  }',
    '}',
    '.wy-hover-preview {',
    '  position: fixed !important;',
    '  pointer-events: none !important;',
    '  z-index: 999999 !important;',
    '  opacity: 0;',
    '  transform: translate(15px, -50%) scale(0.95);',
    '  transition: opacity 0.2s cubic-bezier(0.16, 1, 0.3, 1), transform 0.2s cubic-bezier(0.16, 1, 0.3, 1);',
    '  box-shadow: 0 10px 30px rgba(0,0,0,0.12);',
    '  border-radius: 0px;',
    '  overflow: hidden;',
    '  background: #ffffff;',
    '  border: 1px solid rgba(0,0,0,0.08);',
    '  width: 240px;',
    '  height: auto;',
    '  display: none;',
    '}',
    '.wy-tabs {',
    '  display: flex !important;',
    '  flex-direction: column !important;',
    '  gap: 0.5rem !important;',
    '  border-bottom: 1px solid #e8e8e8 !important;',
    '  padding: 0.6rem 0 0.7rem !important;',
    '  background: #ffffff !important;',
    '  margin: 0 !important;',
    '  width: 100% !important;',
    '  box-sizing: border-box !important;',
    '}',
    '.wy-tabs-row {',
    '  display: flex !important;',
    '  gap: 0.35rem !important;',
    '  flex-wrap: wrap !important;',
    '  width: 100% !important;',
    '}',
    '.wy-tab {',
    '  font-size: 0.65em !important;',
    '  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif !important;',
    '  letter-spacing: 0.09em !important;',
    '  text-transform: uppercase !important;',
    '  font-weight: 400 !important;',
    '  border-radius: 2rem !important;',
    '  padding: 4px 8px !important;',
    '  margin: 0 !important;',
    '  cursor: pointer !important;',
    '  line-height: 1 !important;',
    '  box-shadow: none !important;',
    '  background: transparent !important;',
    '  border: 1px solid #ddd !important;',
    '  color: #aaa !important;',
    '  flex-shrink: 0 !important;',
    '  display: inline-block !important;',
    '  visibility: visible !important;',
    '  opacity: 1 !important;',
    '}',
    '.wy-tab:hover, .wy-tab.active {',
    '  background: #111 !important;',
    '  border-color: #111 !important;',
    '  color: #f5f5f5 !important;',
    '}',
    '.wy-tab[data-f="initiatives"] {',
    '  border-radius: 0px !important;',
    '}',
    '.wy-tab[data-f="initiatives"]:hover {',
    '  background: transparent !important;',
    '  border: 1px solid #111 !important;',
    '  color: #111 !important;',
    '}',
    '.wy-tab[data-f="initiatives"].active {',
    '  background: #111 !important;',
    '  border: 1px solid #111 !important;',
    '  color: #f5f5f5 !important;',
    '}',
    '/* TABLE BASE & ROWS */',
    '.wy-table {',
    '  width: 100% !important;',
    '  min-width: 100% !important;',
    '  border-collapse: collapse !important;',
    '  table-layout: fixed !important;',
    '  margin-top: 10px !important;',
    '}',
    '.wy-table tr {',
    '  position: relative !important;',
    '  overflow: hidden !important;',
    '  border-top: 1px solid #eee !important;',
    '  background: transparent !important;',
    '  transition: background-color 0.15s ease !important;',
    '}',
    '.wy-table tr.hidden {',
    '  display: none !important;',
    '}',
    '.wy-table td {',
    '  padding: 6px 6px 6px 0 !important;',
    '  vertical-align: top !important;',
    '  overflow: hidden !important;',
    '  box-sizing: border-box !important;',
    '}',
    '.wy-table .c-date {',
    '  width: 135px !important;',
    '}',
    '.wy-table td.wy-date {',
    '  width: 135px !important;',
    '  min-width: 135px !important;',
    '  color: #aaa !important;',
    '  padding-top: 7px !important;',
    '  font-size: 11px !important;',
    '}',
    '.wy-table td.wy-date,',
    '.wy-table td.wy-date *,',
    '.wy-table td.wy-date span,',
    '.wy-table td.wy-date span span,',
    'html body [id] .wy-table td.wy-date,',
    'html body [id] .wy-table td.wy-date *,',
    'html body [id] .wy-table td.wy-date span,',
    'html body [id] .wy-table td.wy-date span span {',
    '  font-size: 11px !important;',
    '  text-transform: uppercase !important;',
    '  letter-spacing: 0.05em !important;',
    '  white-space: nowrap !important;',
    '  color: #aaa !important;',
    '}',
    '.wy-table .c-type {',
    '  width: 110px !important;',
    '}',
    '.wy-table td.wy-type {',
    '  width: 110px !important;',
    '  min-width: 110px !important;',
    '  text-align: right !important;',
    '  color: #bbb !important;',
    '  padding-top: 7px !important;',
    '  white-space: nowrap !important;',
    '  font-size: 11px !important;',
    '}',
    '.wy-table td.wy-type,',
    '.wy-table td.wy-type *,',
    '.wy-table td.wy-type span,',
    '.wy-table td.wy-type span span,',
    'html body [id] .wy-table td.wy-type,',
    'html body [id] .wy-table td.wy-type *,',
    'html body [id] .wy-table td.wy-type span,',
    'html body [id] .wy-table td.wy-type span span {',
    '  font-size: 11px !important;',
    '  white-space: nowrap !important;',
    '  color: #bbb !important;',
    '}',
    '.wy-table .wy-desc,',
    '.wy-table .wy-desc *,',
    '.wy-table .wy-desc .bodycopy-2,',
    '.wy-table td.wy-desc,',
    '.wy-table td.wy-desc *,',
    'html body [id] .wy-table td.wy-desc,',
    'html body [id] .wy-table td.wy-desc *,',
    'html body [id] .wy-table .wy-desc,',
    'html body [id] .wy-table .wy-desc * {',
    '  color: #111 !important;',
    '  font-size: 14px !important;',
    '  font-weight: 400 !important;',
    '  line-height: 1.35 !important;',
    '}',
    '.wy-table td.wy-desc,',
    '.wy-table .wy-desc {',
    '  padding-top: 6px !important;',
    '}',
    '.wy-table td.wy-desc b,',
    '.wy-table td.wy-desc strong,',
    '.wy-table td.wy-desc a b,',
    '.wy-table td.wy-desc a strong,',
    'html body [id] .wy-table td.wy-desc b,',
    'html body [id] .wy-table td.wy-desc strong,',
    'html body [id] .wy-table td.wy-desc a b,',
    'html body [id] .wy-table td.wy-desc a strong {',
    '  font-size: 14px !important;',
    '  font-weight: 600 !important;',
    '}',
    '.wy-table .wy-desc .bodycopy-2 {',
    '  display: inline !important;',
    '}',
    '.wy-table .wy-desc a,',
    '.wy-table .wy-desc a:link,',
    '.wy-table .wy-desc a:visited,',
    '.wy-table .bodycopy-2 a,',
    '.wy-table .bodycopy-2 a:link,',
    '.wy-table .bodycopy-2 a:visited {',
    '  color: #111 !important;',
    '  text-decoration: none !important;',
    '  border-bottom: 1px solid transparent !important;',
    '  transition: border-color 0.2s ease !important;',
    '}',
    '.wy-table .wy-solo-marker {',
    '  color: #e65100 !important;',
    '  margin-left: 2px !important;',
    '  font-weight: bold !important;',
    '  display: inline-block !important;',
    '}',
    '.wy-table tr[data-hi="1"] .wy-date {',
    '  color: #444 !important;',
    '}',
    '.wy-table tr[data-hi="1"] .wy-date span {',
    '  font-weight: 400 !important;',
    '  color: #444 !important;',
    '}',
    '.wy-table tr[data-hi="1"] .wy-desc,',
    '.wy-table tr[data-hi="1"] .wy-desc .bodycopy-2,',
    'html body [id] .wy-table tr[data-hi="1"] td.wy-desc,',
    'html body [id] .wy-table tr[data-hi="1"] td.wy-desc * {',
    '  font-weight: 400 !important;',
    '}',
    '.wy-table tr[data-hi="1"] td.wy-desc b,',
    '.wy-table tr[data-hi="1"] td.wy-desc strong,',
    'html body [id] .wy-table tr[data-hi="1"] td.wy-desc b,',
    'html body [id] .wy-table tr[data-hi="1"] td.wy-desc strong {',
    '  font-weight: 600 !important;',
    '}',
    '.wy-table tr.wy-grand-prix td {',
    '  padding-top: 8px !important;',
    '  padding-bottom: 8px !important;',
    '}',
    '/* ROW HOVER - DARK BACKGROUND & WHITE TEXT */',
    '.wy-table tr:hover {',
    '  background: #111 !important;',
    '}',
    '.wy-table tr:hover td,',
    '.wy-table tr:hover td span,',
    '.wy-table tr:hover .wy-desc,',
    '.wy-table tr:hover .wy-desc span,',
    '.wy-table tr:hover .wy-desc b,',
    '.wy-table tr:hover .wy-desc strong,',
    '.wy-table tr:hover td a,',
    '.wy-table tr:hover td a:link,',
    '.wy-table tr:hover td a:visited,',
    '.wy-table tr:hover td a span,',
    '.wy-table tr:hover td a b,',
    '.wy-table tr:hover td a strong {',
    '  color: #f5f5f5 !important;',
    '}',
    '/* LINK HOVER - GUARANTEED PURE WHITE (NEVER BLUE) & CLEAN WHITE UNDERLINE */',
    '.wy-table td a:hover,',
    '.wy-table td a:hover span,',
    '.wy-table td a:hover b,',
    '.wy-table td a:hover strong,',
    '.wy-table tr:hover td a:hover,',
    '.wy-table tr:hover td a:hover span,',
    '.wy-table tr:hover td a:hover b,',
    '.wy-table tr:hover td a:hover strong,',
    '.wy-table tr:hover td a:focus,',
    '.wy-table tr:hover td a:active,',
    '.wy-table .bodycopy-2 a:hover,',
    '.wy-table .wy-desc a:hover {',
    '  color: #f5f5f5 !important;',
    '  border-bottom-color: #f5f5f5 !important;',
    '}',
    '/* HOVERED SUB-ELEMENTS (DATE, TYPE, SOLO MARKER, GLOW WITHOUT JITTER) */',
    '.wy-table tr:hover .wy-date span,',
    '.wy-table tr:hover .wy-date span span,',
    '.wy-table tr:hover .wy-type span,',
    '.wy-table tr:hover .wy-type span span {',
    '  color: rgba(255, 255, 255, 0.45) !important;',
    '}',
    '.wy-table tr:hover .wy-solo-marker {',
    '  color: #ffcc80 !important;',
    '}',
    '.wy-table tr:hover b,',
    '.wy-table tr:hover strong {',
    '  text-shadow: 0 0 8px rgba(255,255,255,0.3), 0 0 2px rgba(255,255,255,0.5) !important;',
    '}',
    '.wy-hover-preview.active {',
    '  opacity: 1;',
    '  transform: translate(15px, -50%) scale(1);',
    '}',
    '.wy-hover-preview img {',
    '  display: block;',
    '  width: 100%;',
    '  height: auto;',
    '  transition: opacity 0.15s ease-in-out;',
    '}',
    '@media screen and (max-width: 768px) {',
    '  .wy-hover-preview {',
    '    display: none !important;',
    '  }',
    '  .wy-table .c-date {',
    '    width: 80px !important;',
    '  }',
    '  .wy-table td.wy-date {',
    '    width: 80px !important;',
    '    min-width: 80px !important;',
    '  }',
    '  .wy-table td.wy-date,',
    '  .wy-table td.wy-date *,',
    '  .wy-table td.wy-date span,',
    '  .wy-table td.wy-date span span,',
    '  html body [id] .wy-table td.wy-date,',
    '  html body [id] .wy-table td.wy-date *,',
    '  html body [id] .wy-table td.wy-date span,',
    '  html body [id] .wy-table td.wy-date span span {',
    '    font-size: 10px !important;',
    '  }',
    '  .wy-table .c-type {',
    '    width: 70px !important;',
    '  }',
    '  .wy-table td.wy-type {',
    '    width: 70px !important;',
    '    min-width: 70px !important;',
    '  }',
    '  .wy-table td.wy-type,',
    '  .wy-table td.wy-type *,',
    '  .wy-table td.wy-type span,',
    '  .wy-table td.wy-type span span,',
    '  html body [id] .wy-table td.wy-type,',
    '  html body [id] .wy-table td.wy-type *,',
    '  html body [id] .wy-table td.wy-type span,',
    '  html body [id] .wy-table td.wy-type span span {',
    '    font-size: 10px !important;',
    '  }',
    '  .wy-table .wy-desc,',
    '  .wy-table .wy-desc *,',
    '  .wy-table .wy-desc .bodycopy-2,',
    '  .wy-table td.wy-desc,',
    '  .wy-table td.wy-desc *,',
    '  html body [id] .wy-table td.wy-desc,',
    '  html body [id] .wy-table td.wy-desc *,',
    '  html body [id] .wy-table .wy-desc,',
    '  html body [id] .wy-table .wy-desc * {',
    '    font-size: 13px !important;',
    '  }',
    '  .wy-table td.wy-desc b,',
    '  .wy-table td.wy-desc strong,',
    '  .wy-table td.wy-desc a b,',
    '  .wy-table td.wy-desc a strong,',
    '  html body [id] .wy-table td.wy-desc b,',
    '  html body [id] .wy-table td.wy-desc strong,',
    '  html body [id] .wy-table td.wy-desc a b,',
    '  html body [id] .wy-table td.wy-desc a strong {',
    '    font-size: 13px !important;',
    '    font-weight: 600 !important;',
    '  }',
    '  .wy-table td {',
    '    padding: 5px 4px 5px 0 !important;',
    '  }',
    '}'
  ].join('\n');
  style.textContent += '\n' + [
    '/* COLLAPSIBLE RIGHT COLUMN & LEFT-COLUMN TOP-RIGHT TOGGLE */',
    '#wy-fold-anchor {',
    '  position: sticky !important;',
    '  top: 0 !important;',
    '  z-index: 500 !important;',
    '  height: 0 !important;',
    '  width: 100% !important;',
    '  overflow: visible !important;',
    '  display: flex !important;',
    '  justify-content: flex-end !important;',
    '  align-items: flex-start !important;',
    '  padding: 0 10px 0 0 !important;',
    '  margin: 0 !important;',
    '  box-sizing: border-box !important;',
    '  pointer-events: none !important;',
    '}',
    '#wy-fold-btn {',
    '  position: relative !important;',
    '  display: inline-flex !important;',
    '  align-items: center !important;',
    '  justify-content: center !important;',
    '  width: 28px !important;',
    '  height: 28px !important;',
    '  padding: 0 !important;',
    '  margin: 0 !important;',
    '  border-radius: 0px !important;',
    '  border: 1px solid rgba(17, 17, 17, 0.18) !important;',
    '  background: rgba(255, 255, 255, 0.92) !important;',
    '  box-shadow: none !important;',
    '  color: #111 !important;',
    '  line-height: 1 !important;',
    '  cursor: pointer !important;',
    '  pointer-events: auto !important;',
    '  transition: background-color 0.16s ease, color 0.16s ease, border-color 0.16s ease !important;',
    '  user-select: none !important;',
    '}',
    '#wy-fold-btn:hover {',
    '  background: #111 !important;',
    '  border-color: #111 !important;',
    '  color: #f5f5f5 !important;',
    '  box-shadow: none !important;',
    '}',
    '#wy-fold-btn svg {',
    '  width: 14px !important;',
    '  height: 14px !important;',
    '  display: block !important;',
    '  flex-shrink: 0 !important;',
    '  stroke: currentColor !important;',
    '  fill: none !important;',
    '  stroke-width: 1.5 !important;',
    '  stroke-linecap: round !important;',
    '  stroke-linejoin: round !important;',
    '}',
    '.wy-collapsed-strip {',
    '  display: none !important;',
    '}',
    '@media screen and (min-width: 769px) {',
    '  column-set.wy-fold-ready {',
    '    display: flex !important;',
    '    flex-direction: row !important;',
    '    flex-wrap: nowrap !important;',
    '    align-items: stretch !important;',
    '    width: 100% !important;',
    '  }',
    '  column-set.wy-fold-animating > column-unit[slot="0"],',
    '  column-set.wy-right-collapsed > column-unit[slot="0"] {',
    '    flex: 1 1 0% !important;',
    '    width: auto !important;',
    '    min-width: 0 !important;',
    '    max-width: none !important;',
    '  }',
    '  column-set.wy-fold-ready > column-unit[slot="1"] {',
    '    position: sticky !important;',
    '    top: 0 !important;',
    '    transition: flex-basis 0.42s cubic-bezier(0.22, 1, 0.36, 1), width 0.42s cubic-bezier(0.22, 1, 0.36, 1), min-width 0.42s cubic-bezier(0.22, 1, 0.36, 1), max-width 0.42s cubic-bezier(0.22, 1, 0.36, 1), background-color 0.2s ease, border-color 0.2s ease !important;',
    '  }',
    '  column-set.wy-fold-animating > column-unit[slot="1"] {',
    '    flex: 0 0 var(--wy-right-col-width) !important;',
    '    width: var(--wy-right-col-width) !important;',
    '    min-width: 32px !important;',
    '    max-width: var(--wy-right-col-width) !important;',
    '  }',
    '  column-set.wy-fold-ready > column-unit[slot="1"] > #wy-header,',
    '  column-set.wy-fold-ready > column-unit[slot="1"] > #wy-scroll {',
    '    transition: opacity 0.22s ease !important;',
    '  }',
    '  column-set.wy-right-collapsed > column-unit[slot="1"] {',
    '    flex: 0 0 32px !important;',
    '    width: 32px !important;',
    '    min-width: 32px !important;',
    '    max-width: 32px !important;',
    '    height: calc(100vh - 26px) !important;',
    '    max-height: calc(100vh - 26px) !important;',
    '    padding: 0 !important;',
    '    border-left: 1px solid #eaeaea !important;',
    '    background: #fafafa !important;',
    '    cursor: pointer !important;',
    '    overflow: hidden !important;',
    '  }',
    '  column-set.wy-right-collapsed > column-unit[slot="1"]:hover {',
    '    background: #111 !important;',
    '    border-left-color: #111 !important;',
    '  }',
    '  column-set.wy-right-collapsed > column-unit[slot="1"] > #wy-header,',
    '  column-set.wy-right-collapsed > column-unit[slot="1"] > #wy-scroll {',
    '    opacity: 0 !important;',
    '    pointer-events: none !important;',
    '    visibility: hidden !important;',
    '  }',
    '  column-set.wy-fold-ready > column-unit[slot="1"] > .wy-collapsed-strip {',
    '    display: flex !important;',
    '    position: absolute !important;',
    '    inset: 0 !important;',
    '    flex-direction: column !important;',
    '    align-items: center !important;',
    '    justify-content: center !important;',
    '    gap: 10px !important;',
    '    opacity: 0 !important;',
    '    pointer-events: none !important;',
    '    transition: opacity 0.25s ease 0.1s, color 0.18s ease !important;',
    '    color: #888 !important;',
    '    user-select: none !important;',
    '    z-index: 10 !important;',
    '  }',
    '  column-set.wy-right-collapsed > column-unit[slot="1"] > .wy-collapsed-strip {',
    '    opacity: 1 !important;',
    '    pointer-events: auto !important;',
    '  }',
    '  column-set.wy-right-collapsed > column-unit[slot="1"]:hover > .wy-collapsed-strip {',
    '    color: #f5f5f5 !important;',
    '  }',
    '  .wy-collapsed-strip-label {',
    '    writing-mode: vertical-rl !important;',
    '    text-orientation: mixed !important;',
    '    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif !important;',
    '    font-size: 10px !important;',
    '    font-weight: 500 !important;',
    '    letter-spacing: 0.16em !important;',
    '    text-transform: uppercase !important;',
    '    line-height: 1 !important;',
    '    color: inherit !important;',
    '  }',
    '  .wy-collapsed-strip-arrow {',
    '    font-size: 13px !important;',
    '    line-height: 1 !important;',
    '    color: inherit !important;',
    '  }',
    '}',
    '@media screen and (max-width: 768px) {',
    '  #wy-fold-anchor,',
    '  #wy-fold-btn {',
    '    display: none !important;',
    '  }',
    '}'
  ].join('\n');
  (document.head || document.documentElement).appendChild(style);
}

injectStyles();

var detectedScriptSrc = document.currentScript ? document.currentScript.src : '';
function initTable() {
  var hdr0 = document.getElementById('wy-header');
  if (hdr0 && !document.getElementById('wy-tabs')) {
    var t0 = document.createElement('div');
    t0.id = 'wy-tabs';
    t0.className = 'wy-tabs';
    hdr0.appendChild(t0);
  }
  if (hdr0 && !document.querySelector('.wy-table')) {
    var sc0 = document.getElementById('wy-scroll');
    if (!sc0) {
      sc0 = document.createElement('div');
      sc0.id = 'wy-scroll';
      sc0.style.cssText = 'flex: 1 1 auto; overflow-y: auto; overflow-x: hidden; min-height: 0;';
      hdr0.parentNode.insertBefore(sc0, hdr0.nextSibling);
    }
    var tb0 = document.createElement('table');
    tb0.className = 'wy-table';
    tb0.innerHTML = '<colgroup><col class="c-date" /><col /><col class="c-type" /></colgroup>';
    sc0.appendChild(tb0);
  }
  injectStyles();
  var table  = document.querySelector('.wy-table');
  var tabsEl = document.getElementById('wy-tabs');
  if (!table || !tabsEl) {
    document.addEventListener('DOMContentLoaded', initTable, { once: true });
    return;
  }

  // Auto-repair: If #wy-scroll is mistakenly placed inside #wy-header, move it out
  var scrollEl = document.getElementById('wy-scroll');
  var headerEl = document.getElementById('wy-header');
  if (headerEl && scrollEl && headerEl.contains(scrollEl)) {
    headerEl.parentNode.insertBefore(scrollEl, headerEl.nextSibling);
  }

  // Detect where the script is hosted to support both local testing and production absolute URL
  var scriptSrc = detectedScriptSrc || (document.currentScript ? document.currentScript.src : '');
  var imageBase = 'https://wendiy99.github.io/homepage_table/images/';
  if (scriptSrc) {
    var lastSlash = scriptSrc.lastIndexOf('/');
    if (lastSlash > -1) {
      imageBase = scriptSrc.substring(0, lastSlash) + '/images/';
    }
  }

  // Create hover preview container in document.body if it doesn't exist
  var previewEl = document.getElementById('wy-hover-preview');
  if (!previewEl) {
    previewEl = document.createElement('div');
    previewEl.id = 'wy-hover-preview';
    previewEl.className = 'wy-hover-preview';
    
    var previewImg = document.createElement('img');
    previewImg.id = 'wy-hover-preview-img';
    previewEl.appendChild(previewImg);
    
    document.body.appendChild(previewEl);
  }

  // Directly construct both rows of tabs
  tabsEl.innerHTML = '';

  var row1 = document.createElement('div');
  row1.className = 'wy-tabs-row wy-tabs-row-1';
  [
    { f: 'highlight', label: 'Selected' },
    { f: 'all', label: 'All', active: true }
  ].forEach(function(t) {
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'wy-tab' + (t.active ? ' active' : '');
    btn.dataset.f = t.f;
    btn.textContent = t.label;
    row1.appendChild(btn);
  });

  var row2 = document.createElement('div');
  row2.className = 'wy-tabs-row wy-tabs-row-2';
  [
    { f: 'exhibition', label: 'Exhibitions' },
    { f: 'talk', label: 'Talks' },
    { f: 'publication', label: 'Publications' },
    { f: 'editorial', label: 'Editorial' },
    { f: 'residency', label: 'Residencies' },
    { f: 'initiatives', label: 'Initiatives' }
  ].forEach(function(t) {
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'wy-tab';
    btn.dataset.f = t.f;
    btn.textContent = t.label;
    row2.appendChild(btn);
  });

  tabsEl.appendChild(row1);
  tabsEl.appendChild(row2);

  document.querySelectorAll('.wy-tab').forEach(function(btn) {
    btn.removeAttribute('style');
  });

  var old = table.querySelector('tbody');
  if (old) old.remove();

  // Dynamic chronological sort (most recent first) to keep entries always ordered
  D.sort(function(a, b) {
    function getSortScore(datePart) {
      var dateStr = datePart.split('|')[0].trim();
      if (dateStr.indexOf('–') > -1) {
        dateStr = dateStr.split('–')[0].trim();
      }
      var parts = dateStr.split('.');
      var y = parseInt(parts[0], 10) || 0;
      var m = parseInt(parts[1], 10) || 0;
      var d = parseInt(parts[2], 10) || 0;
      return (y * 10000) + (m * 100) + d;
    }
    return getSortScore(b[0]) - getSortScore(a[0]);
  });

  var tbody = document.createElement('tbody');
  var frag = document.createDocumentFragment();
  
  D.forEach(function(r) {
    var tr = document.createElement('tr');
    tr.dataset.cats = r[3].join(',');
    tr.dataset.hi   = HIGHLIGHTS.indexOf(r[0]) > -1 ? '1' : '0';
    
    if (r[4]) {
      tr.dataset.img = r[4];
      tr.classList.add('wy-has-preview');
    }

    if (r[1].indexOf('Grand Prix') > -1) {
      tr.classList.add('wy-grand-prix');
    }
    
    var dp = r[0].split('|');
    var dateHtml = dp[0] + (dp[1] ? '<br><span style="color:#bbb">' + dp[1] + '</span>' : '');
    
    var typeText = r[2];
    if (typeText.indexOf('✦') > -1) {
      typeText = typeText.replace(/✦/g, '<span class="wy-solo-marker">✦</span>');
    }

    tr.innerHTML =
      '<td class="wy-date"><span class="navigation">' + dateHtml + '</span></td>' +
      '<td class="wy-desc"><span class="bodycopy-2">' + r[1] + '</span></td>' +
      '<td class="wy-type"><span class="navigation">' + typeText + '</span></td>';
    
    frag.appendChild(tr);
  });
  
  tbody.appendChild(frag);
  table.appendChild(tbody);

  // Setup hover event listeners on tbody (delegated)
  var previewTimeout = null;

  tbody.addEventListener('mouseover', function(e) {
    var tr = e.target.closest('tr');
    if (!tr || !tr.dataset.img) return;
    
    var previewEl = document.getElementById('wy-hover-preview');
    var previewImg = document.getElementById('wy-hover-preview-img');
    if (!previewEl || !previewImg) return;
    
    if (previewTimeout) {
      clearTimeout(previewTimeout);
      previewTimeout = null;
    }
    
    var newSrc = encodeURI(imageBase + tr.dataset.img);
    previewImg.dataset.targetSrc = newSrc;
    
    // Position immediately on mouseover
    var x = e.clientX;
    var y = e.clientY;
    var width = previewEl.offsetWidth || 240;
    var height = previewEl.offsetHeight || 150;
    var posX = x + 15;
    var posY = y - height / 2;
    if (posX + width > window.innerWidth) posX = x - width - 15;
    if (posY < 10) posY = 10;
    else if (posY + height > window.innerHeight) posY = window.innerHeight - height - 10;
    previewEl.style.left = posX + 'px';
    previewEl.style.top = posY + 'px';

    previewImg.onload = function() {
      if (previewImg.dataset.targetSrc === newSrc) {
        previewImg.style.opacity = '1';
      }
    };
    previewImg.onerror = function() {
      if (previewImg.src !== imageBase + tr.dataset.img) {
        previewImg.src = imageBase + tr.dataset.img;
      }
    };

    if (previewImg.getAttribute('src') === newSrc && previewImg.complete) {
      previewImg.style.opacity = '1';
    } else {
      previewImg.style.opacity = '0';
      previewImg.src = newSrc;
    }
    
    previewEl.style.display = 'block';
    void previewEl.offsetWidth;
    previewEl.classList.add('active');
  });

  tbody.addEventListener('mouseout', function(e) {
    var tr = e.target.closest('tr');
    if (!tr || !tr.dataset.img) return;
    
    var related = e.relatedTarget;
    if (related && tr.contains(related)) return;
    
    var previewEl = document.getElementById('wy-hover-preview');
    if (previewEl) {
      previewEl.classList.remove('active');
      if (previewTimeout) clearTimeout(previewTimeout);
      previewTimeout = setTimeout(function() {
        previewEl.style.display = 'none';
        
        // Hide and reset target image when fully closed
        var previewImg = document.getElementById('wy-hover-preview-img');
        if (previewImg) {
          previewImg.style.opacity = '0';
          previewImg.dataset.targetSrc = '';
        }
      }, 200);
    }
  });

  tbody.addEventListener('mousemove', function(e) {
    var previewEl = document.getElementById('wy-hover-preview');
    if (!previewEl || !previewEl.classList.contains('active')) return;
    
    var x = e.clientX;
    var y = e.clientY;
    var width = previewEl.offsetWidth || 240;
    var height = previewEl.offsetHeight || 150;
    
    var posX = x + 15;
    var posY = y - height / 2;
    
    // Boundary check so preview stays in viewport
    if (posX + width > window.innerWidth) {
      posX = x - width - 15;
    }
    if (posY < 10) {
      posY = 10;
    } else if (posY + height > window.innerHeight) {
      posY = window.innerHeight - height - 10;
    }
    
    previewEl.style.left = posX + 'px';
    previewEl.style.top = posY + 'px';
  });

  var activeTab = tabsEl.querySelector('.wy-tab.active');
  var initialFilter = activeTab ? activeTab.dataset.f : 'all';
  filterRows(initialFilter);

  tabsEl.onclick = function(e) {
    var btn = e.target.closest('.wy-tab');
    if (!btn) return;
    document.querySelectorAll('.wy-tab').forEach(function(t) {
      t.classList.remove('active');
    });
    btn.classList.add('active');
    filterRows(btn.dataset.f);
  };
}

var wyFoldState = {
  collapsed: false,
  savedRatio: null,
  animTimer: null,
  resizeObserver: null
};

function syncLeftColMediaWidth(leftCol) {
  if (!leftCol) return;
  var w = leftCol.clientWidth || leftCol.getBoundingClientRect().width;
  if (w > 0) {
    leftCol.style.setProperty('--resize-parent-width', Math.floor(w) + 'px', 'important');
    leftCol.style.setProperty('--column-width', Math.floor(w) + 'px', 'important');
  }
}

function startLeftColResizeSync(leftCol) {
  if (!leftCol) return;
  syncLeftColMediaWidth(leftCol);
  if (typeof ResizeObserver !== 'undefined') {
    if (wyFoldState.resizeObserver) {
      wyFoldState.resizeObserver.disconnect();
    }
    wyFoldState.resizeObserver = new ResizeObserver(function() {
      syncLeftColMediaWidth(leftCol);
    });
    wyFoldState.resizeObserver.observe(leftCol);
  }
}

function stopLeftColResizeSync(leftCol) {
  if (wyFoldState.resizeObserver) {
    wyFoldState.resizeObserver.disconnect();
    wyFoldState.resizeObserver = null;
  }
  if (leftCol) {
    leftCol.style.removeProperty('--resize-parent-width');
    leftCol.style.removeProperty('--column-width');
  }
}

function syncFoldButtonUI(btn, collapsed) {
  if (!btn) return;
  btn.setAttribute('aria-expanded', collapsed ? 'false' : 'true');
  btn.setAttribute('aria-label', collapsed ? 'Restore split view' : 'Expand works view');
  btn.setAttribute('title', collapsed ? 'Restore split view' : 'Expand works view');
  if (collapsed) {
    btn.innerHTML =
      '<svg viewBox="0 0 16 16" aria-hidden="true">' +
      '<polyline points="13 6.5 9.5 6.5 9.5 3"></polyline>' +
      '<line x1="13" y1="3" x2="9.5" y2="6.5"></line>' +
      '<polyline points="3 9.5 6.5 9.5 6.5 13"></polyline>' +
      '<line x1="3" y1="13" x2="6.5" y2="9.5"></line>' +
      '</svg>';
  } else {
    btn.innerHTML =
      '<svg viewBox="0 0 16 16" aria-hidden="true">' +
      '<polyline points="9.5 3 13 3 13 6.5"></polyline>' +
      '<line x1="13" y1="3" x2="9" y2="7"></line>' +
      '<polyline points="6.5 13 3 13 3 9.5"></polyline>' +
      '<line x1="3" y1="13" x2="7" y2="9"></line>' +
      '</svg>';
  }
}

function setRightColumnCollapsed(collapse) {
  var hdr = document.getElementById('wy-header');
  var rightCol = hdr ? hdr.closest('column-unit') : null;
  var colSet = rightCol ? rightCol.closest('column-set') : null;
  var leftCol = colSet ? colSet.querySelector('column-unit[slot="0"]') : null;
  if (!colSet || !leftCol || !rightCol || leftCol === rightCol) return;

  if (wyFoldState.animTimer) {
    clearTimeout(wyFoldState.animTimer);
    wyFoldState.animTimer = null;
  }

  var btn = document.getElementById('wy-fold-btn');
  var colSetWidth = colSet.getBoundingClientRect().width;

  if (collapse) {
    var currentRightWidth = rightCol.getBoundingClientRect().width;
    if (colSetWidth > 0 && currentRightWidth > 40) {
      wyFoldState.savedRatio = currentRightWidth / colSetWidth;
    }
    var startWidth = currentRightWidth > 40 ? currentRightWidth : (colSetWidth * (wyFoldState.savedRatio || 0.41));
    colSet.style.setProperty('--wy-right-col-width', Math.round(startWidth) + 'px');
    colSet.classList.add('wy-fold-animating');
    startLeftColResizeSync(leftCol);
    void colSet.offsetWidth;
    colSet.classList.add('wy-right-collapsed');
    wyFoldState.collapsed = true;

    var previewEl = document.getElementById('wy-hover-preview');
    if (previewEl) {
      previewEl.classList.remove('active');
      previewEl.style.display = 'none';
    }

    wyFoldState.animTimer = setTimeout(function() {
      colSet.classList.remove('wy-fold-animating');
      syncLeftColMediaWidth(leftCol);
      window.dispatchEvent(new Event('resize'));
    }, 450);
  } else {
    var targetWidth = colSetWidth > 0 ? colSetWidth * (wyFoldState.savedRatio || 0.41) : 500;
    colSet.style.setProperty('--wy-right-col-width', Math.round(targetWidth) + 'px');
    colSet.classList.add('wy-fold-animating');
    void colSet.offsetWidth;
    colSet.classList.remove('wy-right-collapsed');
    wyFoldState.collapsed = false;

    wyFoldState.animTimer = setTimeout(function() {
      colSet.classList.remove('wy-fold-animating');
      colSet.style.removeProperty('--wy-right-col-width');
      stopLeftColResizeSync(leftCol);
      window.dispatchEvent(new Event('resize'));
    }, 450);
  }

  syncFoldButtonUI(btn, wyFoldState.collapsed);
}

function initFoldToggle() {
  var hdr = document.getElementById('wy-header');
  var rightCol = hdr ? hdr.closest('column-unit') : null;
  var colSet = rightCol ? rightCol.closest('column-set') : null;
  var leftCol = colSet ? colSet.querySelector('column-unit[slot="0"]') : null;
  var existingAnchor = document.getElementById('wy-fold-anchor');
  var existingBtn = document.getElementById('wy-fold-btn');

  if (!colSet || !leftCol || !rightCol || leftCol === rightCol) {
    if (existingAnchor) existingAnchor.remove();
    else if (existingBtn) existingBtn.remove();
    return;
  }

  colSet.classList.add('wy-fold-ready');

  if (!rightCol.querySelector('.wy-collapsed-strip')) {
    var strip = document.createElement('div');
    strip.className = 'wy-collapsed-strip';
    strip.setAttribute('role', 'button');
    strip.setAttribute('tabindex', '0');
    strip.setAttribute('aria-label', 'Expand bio and activity column');
    strip.innerHTML =
      '<span class="wy-collapsed-strip-arrow" aria-hidden="true">&#8249;</span>' +
      '<span class="wy-collapsed-strip-label">Bio &amp; Index</span>';
    strip.addEventListener('click', function(e) {
      e.stopPropagation();
      if (wyFoldState.collapsed) {
        setRightColumnCollapsed(false);
      }
    });
    strip.addEventListener('keydown', function(e) {
      if ((e.key === 'Enter' || e.key === ' ') && wyFoldState.collapsed) {
        e.preventDefault();
        setRightColumnCollapsed(false);
      }
    });
    rightCol.appendChild(strip);
  }

  if (!existingAnchor || !leftCol.contains(existingAnchor)) {
    if (existingAnchor) existingAnchor.remove();
    if (existingBtn && !existingAnchor) existingBtn.remove();

    var anchor = document.createElement('div');
    anchor.id = 'wy-fold-anchor';

    var btn = document.createElement('button');
    btn.id = 'wy-fold-btn';
    btn.type = 'button';
    syncFoldButtonUI(btn, wyFoldState.collapsed);
    btn.addEventListener('click', function() {
      setRightColumnCollapsed(!wyFoldState.collapsed);
    });
    anchor.appendChild(btn);
    leftCol.insertBefore(anchor, leftCol.firstChild);
  } else {
    syncFoldButtonUI(existingBtn, wyFoldState.collapsed);
  }

  if (wyFoldState.collapsed) {
    colSet.classList.add('wy-right-collapsed');
    startLeftColResizeSync(leftCol);
  }
}

initTable();
initFoldToggle();
if (typeof MutationObserver !== 'undefined') {
  var wyObserver = new MutationObserver(function() {
    var tbl = document.querySelector('.wy-table');
    var hdr = document.getElementById('wy-header');
    if ((tbl && !tbl.querySelector('tbody')) || (hdr && !tbl)) {
      initTable();
      initFoldToggle();
    } else if (!hdr) {
      var orphanAnchor = document.getElementById('wy-fold-anchor');
      if (orphanAnchor) orphanAnchor.remove();
      var orphanBtn = document.getElementById('wy-fold-btn');
      if (orphanBtn) orphanBtn.remove();
      stopLeftColResizeSync(null);
    } else if (hdr && !document.getElementById('wy-fold-btn')) {
      initFoldToggle();
    }
  });
  wyObserver.observe(document.documentElement, { childList: true, subtree: true });
}

})();
