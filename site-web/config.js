/* Maxine Resort – réglages partagés entre le site (index.html) et l'admin (admin.html).
   Site public : config.json du serveur, puis réglages intégrés par défaut. Les brouillons locaux restent dans l’outil propriétaire. */
(function () {
  const CLE = "hm-config-v2-local";
  const DEFAUTS = {
  "contact": {
    "email": "luxuryvillacostablanca@hotmail.com",
    "telephone": "",
    "whatsapp": "",
    "facebook": "https://www.facebook.com/HaciendaMaxine/",
    "delaiReponse": "sous 24 h",
    "formulaire": {
      "service": "n8n",
      "url": "https://leadways.app.n8n.cloud/webhook/maxine-demande",
      "cle": "1ecb04bb-ce43-4e95-82c7-0718f6c25911",
      "copie": ""
    }
  },
  "conditions": {
    "acomptePct": 30,
    "soldeJours": 30,
    "annulationJours": 60,
    "tvaPct": 10,
    "arrivee": "16h – 22h",
    "depart": "avant 10h",
    "animaux": "Sur demande",
    "texteLibre": "Taxe de séjour incluse. Linge de lit et de bain fournis.",
    "supplements": {
      "arriveeTardive": {
        "apres": "22h",
        "prix": 20,
        "nom": "Arrivée après 22h"
      },
      "departMatinal": {
        "avant": "7h",
        "prix": 20,
        "nom": "Départ avant 7h"
      }
    }
  },
  "biens": {
    "villa": {
      "nom": "Maxine Resort Hacienda Alicante",
      "max": 8,
      "minNuits": 7,
      "prixBase": 260,
      "caution": 800,
      "fraisMenage": 150,
      "periodes": [
        {
          "nom": "Printemps",
          "debut": "2027-04-01",
          "fin": "2027-06-30",
          "prix": 350,
          "minNuits": 7
        },
        {
          "nom": "Haute saison",
          "debut": "2027-07-01",
          "fin": "2027-08-31",
          "prix": 491,
          "minNuits": 7
        },
        {
          "nom": "Arrière-saison",
          "debut": "2027-09-01",
          "fin": "2027-10-31",
          "prix": 350,
          "minNuits": 7
        }
      ],
      "bloque": [],
      "persInclus": 6,
      "supplementPers": 35,
      "sousTitre": "Villa · Hauteurs d’Alicante",
      "options": [
        {
          "id": "chauffage",
          "nom": "Chauffage de la piscine",
          "prix": 30,
          "unite": "nuit",
          "aide": "Possible en hiver, sur demande, pour nager dans une eau tempérée."
        }
      ]
    },
    "appartement": {
      "nom": "Maxine Resort Platja de Piles",
      "max": 6,
      "minNuits": 4,
      "prixBase": 0,
      "caution": 600,
      "fraisMenage": 100,
      "periodes": [
        {
          "nom": "Printemps",
          "debut": "2027-04-01",
          "fin": "2027-06-30",
          "prix": 110,
          "minNuits": 5
        },
        {
          "nom": "Haute saison",
          "debut": "2027-07-01",
          "fin": "2027-08-31",
          "prix": 130,
          "minNuits": 7
        },
        {
          "nom": "Arrière-saison",
          "debut": "2027-09-01",
          "fin": "2027-09-30",
          "prix": 110,
          "minNuits": 5
        }
      ],
      "bloque": [],
      "persInclus": 4,
      "supplementPers": 15,
      "sousTitre": "Appartement · Platja de Piles",
      "options": []
    }
  },
  "avis": {
    "resume": [
      {
        "bien": "villa",
        "valeur": "4,72",
        "legende": "sur 5 · 50 avis Airbnb, la villa"
      },
      {
        "bien": "villa",
        "valeur": "9,4",
        "legende": "sur 10 · 18 avis Abritel, la villa"
      },
      {
        "bien": "appartement",
        "valeur": "5,0",
        "legende": "sur 5 · 4 avis Airbnb, l'appartement"
      },
      {
        "bien": "villa",
        "valeur": "4,9",
        "legende": "sur 5 pour l'arrivée et l'accueil"
      }
    ],
    "liste": [
      {
        "bien": "villa",
        "nom": "Ciara",
        "mois": "2026-07",
        "note": 5,
        "source": "Airbnb",
        "texte": "Nous avons passé un merveilleux séjour de deux semaines dans cette maison. La villa est magnifique et ses alentours sont paisibles. L'hôte a donné beaucoup de bonnes recommandations et a été facile à joindre. Vous avez absolument besoin d'une voiture, mais tout est très accessible une fois que vous descendez de la montagne."
      },
      {
        "bien": "villa",
        "nom": "David",
        "mois": "2025-09",
        "note": 5,
        "source": "Airbnb",
        "texte": "La maison est magnifique et dispose d'un équipement haut de gamme avec vue sur la mer et Alicante. Lorena était notre interlocutrice sur place, elle était toujours joignable et surtout serviable. Nous recommandons cette maison et nous reviendrons certainement !"
      },
      {
        "bien": "villa",
        "nom": "Rk",
        "mois": "2025-07",
        "note": 5,
        "source": "Airbnb",
        "texte": "Maison magnifique. Très calme, paisible."
      },
      {
        "bien": "villa",
        "nom": "Andre",
        "mois": "2025-06",
        "note": 5,
        "source": "Airbnb",
        "texte": "Super hôtesse, toujours disponible et serviable pour les questions. La maison était très agréable et moderne, tout était très propre. Je me suis senti très bien avec ma famille et mon petit enfant. Nous y retournerions, tout simplement génial."
      },
      {
        "bien": "villa",
        "nom": "Diego",
        "mois": "2024-09",
        "note": 5,
        "source": "Airbnb",
        "texte": "Bel endroit pour se déconnecter du travail, vue imprenable, parfait pour se détendre, en particulier l'espace extérieur avec la cuisine, la piscine et le jacuzzi."
      },
      {
        "bien": "villa",
        "nom": "Chrys",
        "mois": "2024-08",
        "note": 5,
        "source": "Airbnb",
        "texte": "Nous avons vraiment eu l'impression d'avoir eu une expérience de luxe avec tout le confort de la maison, mais avec une véritable ambiance espagnole. Lorena nous a fait visiter et nous l'avons réservée pour une soirée paella traditionnelle : nous n'aurions pas pu être plus heureux. Maxine a été super réactive. Excellents hôtes, propriété incroyable !"
      },
      {
        "bien": "villa",
        "nom": "Patricia",
        "mois": "2024-08",
        "note": 5,
        "source": "Airbnb",
        "texte": "Le logement était super ! En voiture de location, tout était rapidement accessible et les descriptions de Maxine ont été très utiles. Lorena était toujours joignable et a aidé si des questions se posaient. Hôtes très chaleureux et sympathiques."
      },
      {
        "bien": "villa",
        "nom": "Marie",
        "mois": "2024-06",
        "note": 4,
        "source": "Airbnb",
        "texte": "Nous avons passé un excellent séjour en famille dans cette hacienda."
      },
      {
        "bien": "villa",
        "nom": "Petra",
        "mois": "2024-05",
        "note": 5,
        "source": "Airbnb",
        "texte": "Ce fut un beau séjour dès le premier instant, très belle maison avec une grande terrasse pour s'y attarder. Une très belle vue jusqu'à la mer et la maison est décorée avec style. La cuisine est bien équipée et il y a également une cuisine barbecue sur la terrasse. Le tout a été complété par un accueil parfait sur place. Nous reviendrons !"
      },
      {
        "bien": "villa",
        "nom": "Johannes",
        "mois": "2024-05",
        "note": 5,
        "source": "Airbnb",
        "texte": "Merci de nous avoir permis de séjourner dans votre belle villa, nous avons passé un super séjour. Lorena a été une hôte brillante, très serviable et sympathique en tout temps."
      },
      {
        "bien": "villa",
        "nom": "Tsachi",
        "mois": "2023-12",
        "note": 5,
        "source": "Airbnb",
        "texte": "Cette maison est idéale pour une famille ou un groupe d'amis, pleine d'équipements et de surprises dans et autour. Lorena, Maxine et Christophe ont été des hôtes fantastiques et ont répondu à tous nos besoins et questions en quelques minutes."
      },
      {
        "bien": "villa",
        "nom": "Louise",
        "mois": "2023-10",
        "note": 4,
        "source": "Airbnb",
        "texte": "Nous avons passé un très bon moment dans la maison. Lorena a été très gentille et nous a tout dit. Tout était comme décrit et nous reviendrons volontiers une autre fois. Un endroit charmant."
      },
      {
        "bien": "villa",
        "nom": "Olivier",
        "mois": "2023-09",
        "note": 5,
        "source": "Airbnb",
        "texte": "Lorsque vous avez une voiture, cette maison est incroyable pour y séjourner. Proche du centre-ville et de la belle nature d'Alicante. La maison elle-même et le travail de l'hôtesse, Lorena, étaient impeccables."
      },
      {
        "bien": "villa",
        "nom": "Lars",
        "mois": "2023-09",
        "note": 5,
        "source": "Airbnb",
        "texte": "Belle maison, tout était présent. Nous avons passé un chouette moment."
      },
      {
        "bien": "villa",
        "nom": "Cedrik",
        "mois": "2023-08",
        "note": 5,
        "source": "Airbnb",
        "texte": "Nous avons passé un séjour fantastique à la montagne. C'est un endroit très privé et paisible avec une vue imprenable sur les montagnes et, la nuit, sur la lumière scintillante des villes. Lorena, l'hôte locale, a été formidable et a donné d'excellentes informations locales."
      },
      {
        "bien": "villa",
        "nom": "Milly",
        "mois": "2022-10",
        "note": 5,
        "source": "Airbnb",
        "texte": "Séjour agréable et paisible, dans un endroit calme magnifique. Avec une voiture, il est très facile de se rendre à l'aéroport, à la plage et au centre-ville. La maison était absolument charmante à l'intérieur comme à l'extérieur. Nous avons aussi réservé le service de chef privé de Lorena pour deux nuits, ce qui était incroyable."
      },
      {
        "bien": "villa",
        "nom": "Anthony",
        "mois": "2019-07",
        "note": 5,
        "source": "Airbnb",
        "texte": "La maison est incroyable, elle est isolée et paisible et sans vis-à-vis. Les lits sont confortables et l'espace extérieur est tout ce dont vous avez besoin et plus encore. Ce furent de belles vacances relaxantes et nous reviendrons certainement dans cette villa."
      },
      {
        "bien": "villa",
        "nom": "Roman",
        "mois": "2018-08",
        "note": 5,
        "source": "Airbnb",
        "texte": "Le séjour chez Maxine a été absolument parfait ! Il y avait même une bouteille de cava qui nous attendait dans le réfrigérateur. L'espace extérieur avec la terrasse et la piscine est exactement ce que vous voulez d'une maison de vacances, et le reste de la maison était très confortable et pratique."
      },
      {
        "bien": "villa",
        "nom": "Cédrik",
        "mois": "2017-08",
        "note": 5,
        "source": "Airbnb",
        "texte": "Nous étions les premiers hôtes de Maxine, deux couples avec des enfants en bas âge. La maison est vraiment magnifique et parfaite pour des vacances en famille ou entre amis. La description correspond parfaitement à la réalité. Piscine, billard, ping-pong, baby-foot : de quoi bien nous occuper !"
      },
      {
        "bien": "villa",
        "nom": "Megane",
        "mois": "2017-10",
        "note": 4,
        "source": "Airbnb",
        "texte": "Maison agréable et agencée avec goût. Belle vue sur les montagnes. Tranquillité assurée. Nous avons passé un chouette séjour !"
      },
      {
        "bien": "appartement",
        "nom": "Famille Chevalier",
        "mois": "2026-08",
        "note": 5,
        "source": "Airbnb",
        "texte": "Nous avons passé un excellent séjour grâce au confort et à l'emplacement du logement. Résidence très calme et bien entretenue, assez grande piscine pour s'amuser ou faire des longueurs. C'est sûr qu'on reviendrait une autre fois."
      },
      {
        "bien": "appartement",
        "nom": "Esther",
        "mois": "2026-07",
        "note": 5,
        "source": "Airbnb",
        "texte": "Tout est parfait. Nous avons passé quelques jours géniaux."
      },
      {
        "bien": "appartement",
        "nom": "Frederic",
        "mois": "2025-08",
        "note": 5,
        "source": "Airbnb",
        "texte": "Excellent séjour. Très bon accueil et appartement très agréable."
      },
      {
        "bien": "appartement",
        "nom": "Antonio",
        "mois": "2024-07",
        "note": 5,
        "source": "Airbnb",
        "texte": "L'appartement était parfait. Les chambres sont toutes très bien, avec des lits doubles dans chacune d'entre elles. Tout était correct, je reviendrai si je le peux."
      },
      {
        "bien": "villa",
        "nom": "Eoin",
        "mois": "2023-07",
        "note": 5,
        "source": "Airbnb",
        "texte": "La maison avait beaucoup de caractère et l'emplacement était très calme. Les hôtes ont été très attentifs et ont répondu rapidement à toutes nos questions. Lorena nous a préparé un repas lors de notre première nuit et il était délicieux. Il y avait la climatisation dans 2 chambres, mais seulement un ventilateur de plafond dans les 2 autres, ce qui était inconfortable pendant la canicule. La piscine, le jacuzzi et l'espace extérieur étaient magnifiques. Dans l'ensemble, nous avons vraiment apprécié notre séjour. Je le recommanderais."
      },
      {
        "bien": "villa",
        "nom": "Monica",
        "mois": "2023-07",
        "note": 4,
        "source": "Airbnb",
        "texte": "Dans l'ensemble, nous avons passé un agréable séjour et la maison est décorée de manière créative et soignée. Les portails d'entrée doivent être ouverts manuellement, ce qui est devenu fatigant. Il n'y a que deux salles de bains compactes pour tant de personnes. Nous avons trouvé l'emplacement paisible et la vue agréable. Les hôtes ont été réactifs à nos demandes, ce que nous avons apprécié."
      },
      {
        "bien": "villa",
        "nom": "Didier",
        "mois": "2023-01",
        "note": 4,
        "source": "Airbnb",
        "texte": "Excellent accueil de la part de Lorena. Emplacement parfait, secteur calme, très belle terrasse et très bel extérieur. Maison très agréable à vivre. Jacuzzi appréciable, billard, etc. Mais pas de chauffage dans toutes les chambres. Donc très belle demeure mais pas luxueuse comme indiqué."
      },
      {
        "bien": "villa",
        "nom": "Pierre",
        "mois": "2022-07",
        "note": 5,
        "source": "Airbnb",
        "texte": "Une expérience très agréable dans la maison de Maxine : maison très spacieuse, formidablement bien équipée et très sympathique, espace extérieur fantastique avec cuisine extérieure suréquipée, piscine, bains de soleil et terrasse à l'ombre. L'hôte sur place, les hôtes par sms et l'agent d'entretien sont très sympathiques, disponibles et à l'écoute. Quelques remarques : le jacuzzi a eu du mal à fonctionner et l'eau chaude est limitée. Un cadre très dépaysant avec une vue 360 sur la vallée et la mer."
      },
      {
        "bien": "villa",
        "nom": "Clara",
        "mois": "2019-07",
        "note": 5,
        "source": "Airbnb",
        "texte": "La villa est vraiment incroyable avec une déco unique. Le lieu est calme et paisible, parfait pour se ressourcer et passer de bons moments entre amis ou en famille. Je recommande vivement."
      },
      {
        "bien": "villa",
        "nom": "Eira",
        "mois": "2018-07",
        "note": 4,
        "source": "Airbnb",
        "texte": "Nous sommes très satisfaits de notre séjour dans l'ensemble. Nous adorons l'espace extérieur, la piscine et l'intérieur aussi. Toutes les chambres et l'espace extérieur étaient très propres quand nous sommes arrivés et il y avait une bouteille de cava pour nous dans le réfrigérateur. L'espace extérieur en particulier était très joliment décoré. Le seul bémol : l'électricité et l'eau au-delà du forfait sont facturées. Encore une fois, nous avons passé un très bon séjour dans cette superbe et belle maison !"
      },
      {
        "bien": "villa",
        "nom": "Vincent",
        "mois": "2018-05",
        "note": 4,
        "source": "Airbnb",
        "texte": "Superbe maison, située dans un excellent emplacement avec beaucoup d'intimité, près de la ville d'Alicante mais également en pleine nature. La maison est propre, conforme aux photos et offre une vue magnifique sur Alicante. La communication avec le propriétaire est bonne. Si vous souhaitez séjourner dans une maison luxueuse près d'Alicante, mais aussi proche de la nature, je peux vous recommander cette maison !"
      },
      {
        "bien": "villa",
        "nom": "Oscar",
        "mois": "2018-07",
        "note": 5,
        "source": "Airbnb",
        "texte": "Nous avons séjourné dans la villa de Maxine pendant 3 jours et nous avons été très satisfaits. Maxine a été rapide et flexible dans ses communications. La villa était exactement comme annoncée. C'est un joyau paisible, joliment décoré. Jos, notre hôte, a été attentionné et efficace. Je recommande la villa à d'autres voyageurs."
      },
      {
        "bien": "villa",
        "nom": "Marion",
        "mois": "2019-06",
        "note": 5,
        "source": "Airbnb",
        "texte": "Super équipement. Très calme et surplombant Alicante, avec une vue magnifique ! Nous avons passé trois jours formidables, trop courts malheureusement ! Maxine est une super hôtesse et vient très rapidement à la rescousse en cas de besoin."
      },
      {
        "bien": "villa",
        "nom": "Marlene",
        "mois": "2017-08",
        "note": 5,
        "source": "Airbnb",
        "texte": "Lorsque nous sommes arrivés dans cette belle maison dans un cadre tout aussi magnifique, Jos nous a accueillis avec une bouteille de cava, un bol de fruits locaux frais et une bonne discussion sur ce qu'il faut faire à Alicante. La maison était située dans les montagnes et la vue nous a vraiment coupé le souffle. Tout était propre et rien ne manquait. Cela mérite vraiment le maximum d'étoiles."
      },
      {
        "bien": "villa",
        "nom": "Samuel",
        "mois": "2021-09",
        "note": 3,
        "source": "Airbnb",
        "texte": "Dire que l'Hacienda a une vue sur la mer est exagéré. Nous avons dû nettoyer le jacuzzi nous-mêmes et la piscine n'était pas propre. La maison elle-même est sympa, en particulier la piscine et le coin barbecue. Avec un meilleur nettoyage, cette maison obtiendrait cinq étoiles de ma part."
      },
      {
        "bien": "villa",
        "nom": "Alfonso",
        "mois": "2021-08",
        "note": 3,
        "source": "Airbnb",
        "texte": "La maison est spacieuse et pleine de jeux. Un dépôt de garantie est facturé pour les serviettes, en plus de l'utilisation de l'électricité au-delà d'un forfait. Nous avons manqué d'eau et de lumière pendant une nuit très chaude. Même si la maison est bien et dispose d'une belle vue et de bonnes installations, je ne recommanderais pas le séjour."
      },
      {
        "bien": "villa",
        "nom": "Olivier",
        "mois": "2022-08",
        "note": 4,
        "source": "Airbnb",
        "texte": "Endroit très agréable et calme avec tout ce qu'il faut pour vivre à l'extérieur, plusieurs endroits pour manger ou prendre l'apéro suivant la météo, avec une belle vue sur Alicante ! Attention, la climatisation n'est que dans deux chambres et la consommation d'électricité est en plus."
      },
      {
        "bien": "villa",
        "nom": "Laurence",
        "mois": "2022-07",
        "note": 5,
        "source": "Airbnb",
        "texte": "Très belle maison. Hôtes très sympathiques, disponibles et réactifs. Vue à couper le souffle sur la mer et la montagne. Nous avons adoré notre passage à l'Hacienda Maxine. Parfait pour se reposer car c'est très calme."
      },
      {
        "bien": "villa",
        "nom": "Mathias",
        "mois": "2022-10",
        "note": 5,
        "source": "Airbnb",
        "texte": "Nous avons passé un très bon séjour dans la maison de Maxine et Christophe. La vue est incroyable et Lorena nous a donné d'excellents conseils sur la maison, les attractions à voir et les restaurants locaux. C'est certainement un endroit agréable à revisiter."
      },
      {
        "bien": "villa",
        "nom": "Jamie",
        "mois": "2022-07",
        "note": 5,
        "source": "Airbnb",
        "texte": "Le logement de Maxine est merveilleux ! Nous avons passé un excellent séjour de détente d'une semaine dans sa villa. Nous avons adoré la piscine, et la salle à manger extérieure était fantastique. Lorena a été incroyable : elle nous a accueillis très tard alors que notre vol était retardé, et elle nous a préparé un repas incroyable pendant notre séjour. Je recommande vivement !"
      },
      {
        "bien": "villa",
        "nom": "Kristie",
        "mois": "2018-04",
        "note": 5,
        "source": "Airbnb",
        "texte": "Merci pour l'accueil chaleureux, nous avons passé un très bon séjour. Nous étions 8. La maison est bien équipée, nous n'avons manqué de rien."
      },
      {
        "bien": "villa",
        "nom": "Jemiina",
        "mois": "2018-10",
        "note": 5,
        "source": "Airbnb",
        "texte": "La maison était vraiment magnifique et tout était exactement comme sur les photos ! Les enfants (et les adultes) ont apprécié la piscine et tous les jeux. Jos a été un excellent hôte, et toutes les communications avec Maxine ont été faciles et rapides. Nous y avons passé de très belles vacances en famille !"
      },
      {
        "bien": "villa",
        "nom": "Shaun",
        "mois": "2019-10",
        "note": 5,
        "source": "Airbnb",
        "texte": "Le logement de Maxine est absolument fantastique, de la décoration au cadre ; nous avons adoré. Jos est extrêmement serviable. L'espace piscine est absolument magnifique, et il y a un barbecue à l'extérieur. Nous avons passé un très bon moment et nous reviendrions certainement."
      },
      {
        "bien": "villa",
        "nom": "Ester",
        "mois": "2021-09",
        "note": 5,
        "source": "Airbnb",
        "texte": "J'ai passé un merveilleux séjour à l'Hacienda Maxine. La maison dispose vraiment de tout ce dont vous avez besoin. Une maison soignée et propre avec des équipements très complets, dans un joli quartier calme, à 20 minutes d'Alicante. La piscine et le jacuzzi sont vraiment un plus. Bref, un séjour où nous reviendrons certainement !"
      },
      {
        "bien": "villa",
        "nom": "Asanga",
        "mois": "2018-05",
        "note": 5,
        "source": "Airbnb",
        "texte": "Maxine et Jos, l'excellent contact local, sont des hôtes très attentionnés. Je ne peux pas imaginer de meilleur endroit pour m'évader et profiter d'une escapade relaxante. Les points forts ont été la vue magnifique, les dîners en plein air, les barbecues, le billard et la détente dans la piscine. Un endroit charmant au charme rustique."
      },
      {
        "bien": "villa",
        "nom": "Rebecca",
        "mois": "2018-09",
        "note": 4,
        "source": "Airbnb",
        "texte": "J'ai séjourné ici avec un groupe de 8 personnes pendant 4 jours, et la villa était plus qu'assez grande pour dormir tous ! L'espace extérieur est incroyable ! Piscine de taille convenable et vue magnifique sur les montagnes. Il faut une voiture pour les courses. Les chambres étaient confortables, le logement très spacieux et plein de jolies finitions originales. Si vous êtes à la recherche d'une escapade relaxante en dehors du centre-ville, venez ici !"
      },
      {
        "bien": "villa",
        "nom": "Pelle",
        "mois": "2018-06",
        "note": 5,
        "source": "Airbnb",
        "texte": "Un endroit super pour une grande famille ou un groupe qui veut se détendre. Nous étions une famille de 8 personnes et un bébé et nous avons passé pratiquement toute la semaine dans la maison : nager, bronzer, jouer au billard, au ping-pong, cuisiner dans la cuisine extérieure. Pas de vis-à-vis, une belle vue sur Alicante et la Méditerranée. Très bon accueil. Nous reviendrons avec grand plaisir."
      },
      {
        "bien": "villa",
        "nom": "Maria",
        "mois": "2018-08",
        "note": 5,
        "source": "Airbnb",
        "texte": "Super vacances en famille ! La maison est conforme aux photos. Les enfants (et les adultes) ont adoré la piscine et l'espace extérieur. Communication rapide et très facile. Endroit charmant pour passer du temps en famille, je recommande vivement."
      },
      {
        "bien": "villa",
        "nom": "Javi",
        "mois": "2021-08",
        "note": 4,
        "source": "Airbnb",
        "texte": "Dans l'ensemble, c'était plutôt bien, seulement deux points négatifs : l'heure de départ à 10 h me semble un peu tôt et l'eau de la piscine et du jacuzzi ne nous a pas paru assez propre."
      },
      {
        "bien": "villa",
        "nom": "Jan",
        "mois": "2020-08",
        "note": 5,
        "source": "Airbnb",
        "texte": "Très belle maison, emplacement calme."
      },
      {
        "bien": "villa",
        "nom": "Alejandro",
        "mois": "2020-08",
        "note": 5,
        "source": "Airbnb",
        "texte": "Un hébergement offrant de nombreuses possibilités, beaucoup d'espace et une piscine, un barbecue et un porche pour y passer toute la journée. On recommande vivement."
      },
      {
        "bien": "villa",
        "nom": "Christophe",
        "mois": "2022-08",
        "note": 5,
        "source": "Airbnb",
        "texte": "La vue et l'espace sont superbes, on peut bronzer sans vis-à-vis, les chambres sont superbes et on y dort très bien, calme absolu ! Les indications sont précieuses pour découvrir la région."
      },
      {
        "bien": "villa",
        "nom": "Laurent",
        "mois": "2021-07",
        "note": 5,
        "source": "Airbnb",
        "texte": "La maison est très confortable, située à 15 minutes en voiture d'Alicante, et exactement conforme à la description."
      },
      {
        "bien": "villa",
        "nom": "Loic",
        "mois": "2022-08",
        "note": 5,
        "source": "Airbnb",
        "texte": "Super séjour !"
      },
      {
        "bien": "villa",
        "nom": "Mikkel N.",
        "mois": "2026-04",
        "note": 5,
        "source": "Abritel · traduit",
        "texte": "Un endroit magnifique avec une vue merveilleuse. Le service des hôtes, Maxine et Christophe, a été parfait du début à la fin. Je ne peux que recommander des vacances dans cette hacienda."
      },
      {
        "bien": "villa",
        "nom": "Alina M.",
        "mois": "2025-09",
        "note": 5,
        "source": "Abritel · traduit",
        "texte": "Très belle maison, avec un superbe espace extérieur. C'était propre et bien équipé. Tout a parfaitement fonctionné, nous nous sommes sentis très bien. Merci beaucoup !"
      },
      {
        "bien": "villa",
        "nom": "Louisa C.",
        "mois": "2026-08",
        "note": 5,
        "source": "Abritel · traduit",
        "texte": "La villa est charmante, avec une belle piscine et un coin repas extérieur. Les chambres sont de bonne taille, deux des quatre ont la climatisation, les deux autres des ventilateurs de plafond. Lorena, qui gère la maison, a été vraiment serviable et, avec les propriétaires, nous a donné beaucoup d'informations sur la région."
      },
      {
        "bien": "villa",
        "nom": "Celine W.",
        "mois": "2024-10",
        "note": 5,
        "source": "Abritel · traduit",
        "texte": "Un séjour reposant et paisible. Les enfants ont adoré la piscine et le ping-pong ! La maison est pleine de détails d'origine. Super hôte, Lorena, merci pour tous vos conseils."
      },
      {
        "bien": "villa",
        "nom": "Silke H.",
        "mois": "2025-08",
        "note": 5,
        "source": "Abritel · traduit",
        "texte": "C'était parfait ! L'emplacement est calme mais à seulement 20 minutes d'Alicante. Les hôtes étaient très gentils et serviables. La maison était très propre et il y avait tout ce qu'il faut pour de merveilleuses vacances !"
      },
      {
        "bien": "villa",
        "nom": "Denise C.",
        "mois": "2026-05",
        "note": 5,
        "source": "Abritel · traduit",
        "texte": "Une belle villa avec d'excellents hôtes."
      },
      {
        "bien": "villa",
        "nom": "Christina M.",
        "mois": "2024-06",
        "note": 5,
        "source": "Abritel · traduit",
        "texte": "Une belle villa dans un cadre calme ! Nous avons passé un séjour formidable, très bien accompagnés par Lorena, qui répondait à chaque question en quelques minutes. Notre groupe allait de 1 à 84 ans et la maison a convenu à tout le monde. La piscine a fait l'unanimité, tout comme la terrasse couverte. Les photos ne rendent pas justice à cet endroit, c'est encore mieux en vrai !"
      },
      {
        "bien": "villa",
        "nom": "Jonathan A.",
        "mois": "2023-07",
        "note": 5,
        "source": "Abritel · traduit",
        "texte": "Emplacement et maison fantastiques. Merveilleusement pris en charge par la formidable Lorena. Nous avons adoré la maison, surtout la piscine, et les vues le soir depuis la colline vers Alicante étaient un vrai régal !"
      },
      {
        "bien": "villa",
        "nom": "Anja",
        "mois": "2018-09",
        "note": 5,
        "source": "Abritel · traduit",
        "texte": "Aussi belle que sur les photos. L'hacienda était géniale. La décoration est superbe, l'ambiance merveilleuse. Jos, sur place, très aimable et serviable. Nous nous sommes sentis très bien à 4 adultes et 4 enfants. Nous recommandons la maison à 100 %."
      },
      {
        "bien": "villa",
        "nom": "Erwan E.",
        "mois": "2023-05",
        "note": 5,
        "source": "Abritel",
        "texte": "Excellent séjour ! Maxine et Christophe sont d'excellents hôtes et tout a été parfait pendant notre séjour. Ils ont été très disponibles lorsque nécessaire, l'accueil est très bien organisé, la villa est parfaitement prévue pour passer un moment inoubliable dans un environnement où les balades sont nombreuses. Nous reviendrons !"
      },
      {
        "bien": "villa",
        "nom": "Daniëlle W.",
        "mois": "2023-04",
        "note": 5,
        "source": "Abritel · traduit",
        "texte": "De merveilleuses vacances dans une maison magnifique. L'endroit idéal pour des vacances calmes dans une maison qui a tout le confort. Maxine, Christophe et Lorena sont super gentils et aident pour tout. Grand jardin, superbe piscine avec une pataugeoire parfaite pour les petits. Les chambres sont soignées et les lits bons. Nous reviendrons volontiers !"
      },
      {
        "bien": "villa",
        "nom": "Anthony R.",
        "mois": "2021-10",
        "note": 2,
        "source": "Abritel · traduit",
        "texte": "Dans l'ensemble le séjour a été agréable. Superbe emplacement pour s'isoler, avec des vues fantastiques jusqu'à la côte. Les deux cuisines sont très bien équipées et les chambres sont grandes avec des lits confortables. Le seul problème : la piscine est devenue verte pendant trois jours cette semaine-là. Le couple qui gère la villa sur place n'aurait pas pu être plus serviable."
      },
      {
        "bien": "villa",
        "nom": "Javier R.",
        "mois": "2021-06",
        "note": 3,
        "source": "Abritel · traduit",
        "texte": "La maison est décorée avec beaucoup de goût, mais l'entretien doit être plus suivi et la maison est loin de tout. Le prix n'est pas donné. La maison est très jolie, mais…"
      },
      {
        "bien": "villa",
        "nom": "David M.",
        "mois": "2021-06",
        "note": 4,
        "source": "Abritel · traduit",
        "texte": "Bon week-end entre amis. Tout s'est bien passé."
      },
      {
        "bien": "villa",
        "nom": "Arina D.",
        "mois": "2019-10",
        "note": 5,
        "source": "Abritel · traduit",
        "texte": "Une maison singulière dans un endroit magnifique. Pour qui cherche un logement original dans un paysage grandiose ! Vue magnifique, et depuis la maison on part directement marcher dans les canyons. La plage à 20 minutes en voiture. Assez de place même à 8. Ping-pong, baby-foot, fléchettes, billard : parfait avec des enfants un peu plus grands !"
      },
      {
        "bien": "villa",
        "nom": "Imellda C.",
        "mois": "2019-06",
        "note": 4,
        "source": "Abritel · traduit",
        "texte": "Villa très paisible et reposante, isolée. Il faut une voiture, rien n'est accessible à pied. Mais il y a de très belles balades dans les canyons tout près."
      },
      {
        "bien": "villa",
        "nom": "Kaye H.",
        "mois": "2018-05",
        "note": 5,
        "source": "Abritel · traduit",
        "texte": "Une belle villa dans un bel endroit. Une villa moderne et magnifique dans un coin retiré, mais un taxi pour Alicante ne coûte que 25 € si vous voulez aller explorer. L'hôte a été vraiment amicale et serviable avant et pendant notre séjour. Nous la recommandons à tous. Merci Maxine et Jos."
      }
    ]
  }
};
  const clone = o => JSON.parse(JSON.stringify(o));
  const fusion = (base, sur) => { for (const k in sur) { if (["__proto__","constructor","prototype","admin"].includes(k)) continue; if (sur[k] && typeof sur[k] === "object" && !Array.isArray(sur[k])) base[k] = fusion(base[k] || {}, sur[k]); else base[k] = sur[k]; } return base; };

  async function charger() {
    let cfg = clone(DEFAUTS);
    try { const r = await fetch("config.json", { cache: "no-store" }); if (r.ok) cfg = fusion(cfg, await r.json()); } catch (e) {}
    // Le site public ne charge aucun brouillon local propriétaire.
    return cfg;
  }
  function enregistrerLocal(cfg) { try { localStorage.setItem(CLE, JSON.stringify(cfg)); return true; } catch (e) { return false; } }
  function effacerLocal() { try { localStorage.removeItem(CLE); } catch (e) {} }

  const iso = d => `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`;
  const dans = (s, p) => s >= p.debut && s <= p.fin;
  function periodePour(bien, s) { return (bien.periodes || []).find(p => p.debut && p.fin && dans(s, p)) || null; }
  function bloquePour(bien, s) { return (bien.bloque || []).find(p => p.debut && p.fin && dans(s, p)) || null; }
  function prixPour(bien, s) { const p = periodePour(bien, s); return p ? +p.prix : +bien.prixBase; }
  function prixMini(bien) { const l = [+bien.prixBase, ...(bien.periodes || []).map(p => +p.prix)].filter(n => n > 0); return l.length ? Math.min(...l) : 0; }

  /* Estime un séjour : total, nuits, minimum requis (le plus strict des périodes touchées), nuits bloquées */
  /* personnes : prix de base pour `persInclus` personnes, puis `supplementPers` € par personne et par nuit */
  function estimer(bien, arrivee, depart, personnes, extras) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(arrivee || "") || !/^\d{4}-\d{2}-\d{2}$/.test(depart || "") || depart <= arrivee) return null;
    const start = new Date(arrivee + "T12:00:00"), end = new Date(depart + "T12:00:00");
    if (!Number.isFinite(+start) || !Number.isFinite(+end) || iso(start) !== arrivee || iso(end) !== depart || (Date.parse(depart)-Date.parse(arrivee))/86400000 > 366) return null;
    const extra = Math.max(0, (+personnes || 0) - (+bien.persInclus || 99)) * (+bien.supplementPers || 0);
    const d = new Date(arrivee + "T12:00:00"), fin = new Date(depart + "T12:00:00");
    let total = 0, nuits = 0, minNuits = +bien.minNuits || 1, bloquees = 0, enOption = 0, sansPrix = 0;
    while (d < fin) {
      const s = iso(d); const pn = prixPour(bien, s); if (pn > 0) total += pn; else sansPrix++; nuits++;
      const p = periodePour(bien, s); if (p && +p.minNuits > minNuits) minNuits = +p.minNuits;
      const bq = bloquePour(bien, s); if (bq) { bloquees++; if (bq.option) enOption++; }
      d.setDate(d.getDate() + 1);
    }
    const supplement = extra * nuits;
    const lignesExtras = (extras || []).map(x => ({ nom: x.nom, montant: x.unite === "nuit" ? (+x.prix || 0) * nuits : (+x.prix || 0), unite: x.unite || "sejour", prix: +x.prix || 0 }));
    const totalExtras = lignesExtras.reduce((a, x) => a + x.montant, 0);
    const menage = Math.max(0, +bien.fraisMenage || 0);
    /* Remise séjour long : remiseLongue = { nuits: 14, pct: 5 }, sur la location (nuits + supplément voyageurs) */
    const rl = bien.remiseLongue || {}, remisePct = +rl.pct > 0 && +rl.nuits > 0 && nuits >= +rl.nuits && !sansPrix ? +rl.pct : 0;
    const remise = remisePct ? Math.round((total + supplement) * remisePct / 100) : 0;
    const tout = total + supplement - remise + totalExtras + menage;
    /* Les prix saisis dans /gestion/ sont HORS TVA ; la TVA (tvaPct, Espagne 10 %) s'ajoute au total. Le site affiche tout TVA comprise (HM.ttc, HM.vueTTC). */
    const pct = Math.max(0, +(bien.tvaPct ?? HM.TVA ?? 0) || 0);
    const horsTva = tout;
    const tva = pct ? Math.round(tout * pct / 100) : 0;
    return { sejour: total, supplement, remise, remisePct, remiseNuits: remisePct ? +rl.nuits : 0, extras: lignesExtras, totalExtras, menage, horsTva, tva, tvaPct: pct, total: tout + tva, nuits, minNuits, bloquees, enOption, surDemande: sansPrix > 0, moyenne: Math.round((tout + tva) / nuits), extraPers: Math.max(0, (+personnes || 0) - (+bien.persInclus || 99)) };
  }
  const eur = n => (+n).toLocaleString("fr-FR", Number.isInteger(+n) ? {} : { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + "\u00a0€";
  /* prix hors TVA → prix affiché, TVA comprise */
  const ttc = n => Math.round((+n || 0) * (100 + (+HM.TVA || 0))) / 100;
  /* Vue « TVA comprise » d'une estimation calculée hors TVA : lignes arrondies à l'euro, dont la somme égale le total. */
  const vueTTC = (e, total) => {
    const pct = +e.tvaPct || 0;
    if (!(pct > 0)) return e;
    const f = 1 + pct / 100, r = n => Math.round((+n || 0) * f), u = n => Math.round((+n || 0) * f * 100) / 100;
    const v = Object.assign({}, e, { sejour: r(e.sejour), supplement: r(e.supplement), remise: r(e.remise), menage: r(e.menage), prixConvenu: r(e.prixConvenu), ajustement: r(e.ajustement),
      extras: (e.extras || []).map(x => Object.assign({}, x, { montant: r(x.montant), prix: u(x.prix) })) });
    const ecart = Math.round(+total || 0) - (v.sejour + v.supplement - v.remise + v.menage + v.prixConvenu + v.ajustement + v.extras.reduce((a, x) => a + x.montant, 0));
    if (e.ajustement) v.ajustement += ecart; else if (e.prixConvenu) v.prixConvenu += ecart; else if (v.remise) v.remise -= ecart; else if (v.supplement) v.supplement += ecart; else v.sejour += ecart;
    return v;
  };

  window.HM = { TVA: 0, CLE, DEFAUTS, charger, enregistrerLocal, effacerLocal, prixPour, periodePour, bloquePour, prixMini, estimer, eur, ttc, vueTTC, clone };
})();
