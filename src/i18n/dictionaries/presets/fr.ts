import type { Dictionary } from '../../types';

export const presets: Dictionary['presets'] = {
  backLink: 'Tous les préréglages',
  pageTag: 'Préréglage aliment',
  answerTemplate: '{LABEL} à la friteuse à air : {AF_F}°F / {AF_C}°C pendant {MIN} min',
  answerFlipSuffix: ', retourner à {FLIP} min',
  answerShakeSuffix: ', secouer {SHAKES}×',
  internalTemplate: 'Cuit à {INT_F}°F ({INT_C}°C) au cœur de la partie la plus épaisse',
  internalCrisp: 'Cuit à la couleur et au croustillant, pas au thermomètre',
  internalToothpick: 'La cuisson se vérifie au cure-dent, pas à la couleur',
  ovenHeading: 'Équivalent au four',
  ovenTemplate: 'Four traditionnel : {OVEN_F}°F ({OVEN_C}°C, Th. {OVEN_MARK}) pendant {OVEN_MIN} min',
  fanTemplate: 'Four à chaleur tournante : {FAN_F}°F ({FAN_C}°C) pendant {FAN_MIN} min',
  ovenNote: 'Vous partez d’une recette au four ? Le convertisseur ci-dessous est déjà réglé sur cet aliment : saisissez la température et la durée de la recette.',
  sizingHeading: 'Durée selon la taille',
  sizingIntro: 'Même température, durée différente : l’épaisseur décide du temps qu’il faut à la chaleur pour atteindre le cœur.',
  sizingHeaders: { size: 'Taille', airFryer: 'Friteuse à air', oven: 'Four' },
  minutesTemplate: '{MIN} min',
  specTemplate: '{AF_F}°F / {AF_C}°C · {MIN} min',
  specFlipSuffix: ' · retourner à {FLIP}',
  specShakeSuffix: ' · secouer ×{SHAKES}',
  relatedPresetsHeading: 'Préréglages associés',
  tempLandingLinkTemplate: 'Four à {OVEN_F}°F ({OVEN_C}°C) vers friteuse à air, tous les aliments',
  relatedFlagshipLink: 'Convertisseur four vers friteuse à air',
  relatedIndexLink: 'Tous les préréglages d’aliments',
  relatedChartLink: 'Tableau de conversion à imprimer',
  recipeLinkTemplate: '{RECIPE} : la recette complète (en anglais), avec des ingrédients qui s’adaptent à vos portions',
  faqHeading: 'Questions fréquentes',
  frozen: {
    ovenHeading: 'Ce que dit l’emballage',
    ovenTemplate: 'Emballage four traditionnel : {OVEN_F}°F ({OVEN_C}°C, Th. {OVEN_MARK}) pendant {OVEN_MIN} min',
    fanTemplate: 'Emballage chaleur tournante : {FAN_F}°F ({FAN_C}°C) pendant {FAN_MIN} min',
    ovenNote: 'Votre sachet indique d’autres valeurs ? Le convertisseur ci-dessous est déjà réglé sur cet aliment : saisissez la température et la durée de l’emballage.',
    sizingHeaders: { size: 'Taille', airFryer: 'Friteuse à air', oven: 'L’emballage dit' },
    relatedFlagshipLink: 'Convertisseur d’emballages surgelés',
  },
  reheat: {
    ovenHeading: 'Pour réchauffer au four',
    ovenTemplate: 'Four traditionnel : {OVEN_F}°F ({OVEN_C}°C, Th. {OVEN_MARK}) pendant {OVEN_MIN} min',
    fanTemplate: 'Chaleur tournante : {FAN_F}°F ({FAN_C}°C) pendant {FAN_MIN} min',
    ovenNote: 'Les restes sont déjà cuits : ces réglages ne font que les réchauffer et leur rendre leur croustillant. Le four est plus long, car il doit d’abord chauffer toute sa cavité.',
    sizingHeaders: { size: 'Portion', airFryer: 'Friteuse à air', oven: 'Réchauffer au four' },
    relatedFlagshipLink: 'Convertisseur four vers friteuse à air',
    widgetHeading: 'Vous partez d’une recette au four ?',
    widgetNote: 'Ce convertisseur transforme les recettes de cuisson au four en réglages de friteuse à air. Il ne sert pas à réchauffer, il démarre donc sur ses réglages par défaut ; pour les restes, suivez le réglage ci-dessus.',
  },
  pages: {
    'chicken-breast': {
      label: 'Blanc de poulet',
      metaTitle: 'Blanc de poulet à la friteuse à air : temps, température et cuisson à cœur',
      metaDescription:
        'Blanc de poulet sans os à la friteuse à air : {AF_F}°F ({AF_C}°C) pendant {MIN} minutes, retourné à {FLIP}, cuit à {INT_F}°F ({INT_C}°C) à cœur. Durées par taille, équivalent au four et convertisseur en direct.',
      metaKeywords: 'blanc de poulet air fryer temps, filet de poulet air fryer, combien de temps blanc de poulet air fryer',
      heading: 'Blanc de poulet à la friteuse à air',
      subDesc:
        'Blanc sans os ni peau, cuit à partir du frais. Le réglage, le retournement, la température à cœur et comment éviter qu’il se dessèche.',
      cardDesc: 'Le préréglage le plus recherché. Sortez-le à {INT_F}°F ({INT_C}°C) à cœur.',
      sizeLabels: { small: 'Petit, 150 g', medium: 'Moyen, 220 g', large: 'Gros, 300 g' },
      failureHeading: 'Pourquoi le blanc de poulet se dessèche à la friteuse à air',
      failureBody:
        'Un blanc de poulet a la forme d’un coin : épais d’un côté, fin de l’autre. Dans l’air rapide du panier, l’extrémité fine atteint {INT_F}°F ({INT_C}°C) plusieurs minutes avant l’extrémité épaisse, et quand le cœur est enfin sûr, la pointe est sèche et filandreuse. C’est cette forme, et non l’appareil, qui donne au blanc sa réputation de viande dure. Égalisez l’épaisseur avant la cuisson. Aplatissez l’extrémité épaisse sous un film alimentaire jusqu’à ce que tout le blanc ait à peu près la même hauteur, ou coupez un gros blanc en deux escalopes plus fines dans l’épaisseur, ce qui ramène aussi la durée à la ligne « petit » du tableau. Ensuite, sortez-le dès que la partie la plus épaisse affiche {INT_C}°C, pas plus tard. Chaque minute de trop chasse du jus, et aucune marinade ne le remet.',
      workedExampleHeading: 'Exemple concret',
      workedExampleTemplate:
        'Deux blancs moyens d’environ 220 g chacun, badigeonnés d’huile et assaisonnés. Préchauffez {PREHEAT} minutes, puis faites cuire à {AF_F}°F ({AF_C}°C) pendant {MEDIUM_MIN} minutes en les retournant à {FLIP} minutes pour colorer les deux faces. Un gros blanc de 300 g demande environ {LARGE_MIN} minutes à la même température. Les mêmes blancs prendraient {OVEN_MIN} minutes à {OVEN_F}°F ({OVEN_C}°C) dans un four traditionnel : la friteuse à air gagne quelques minutes et dore mieux l’extérieur.',
      donenessHeading: 'Comment savoir s’il est cuit',
      donenessBody:
        'Utilisez un thermomètre dans la partie la plus épaisse, piqué par le côté pour que la pointe reste au centre sans traverser. {INT_F}°F ({INT_C}°C) est sûr immédiatement ; la lecture monte encore de quelques degrés pendant le repos. Sans thermomètre, entaillez la partie la plus épaisse : la chair doit être blanche de part en part avec un jus clair, ni rosée ni translucide. Laissez reposer le poulet cinq minutes sur une planche avant de le trancher, sinon le jus finit sur la planche plutôt que dans la viande.',
      prepHeading: 'Avant la cuisson',
      prepBody:
        'Séchez le blanc avec du papier absorbant pour que la surface dore au lieu de cuire à la vapeur, puis frottez-le d’une cuillère à café d’huile et assaisonnez. Une saumure rapide de 30 minutes dans de l’eau salée change nettement le moelleux. Laissez de l’espace entre les blancs dans le panier ; deux morceaux qui se touchent cuisent à la vapeur au point de contact. Les blancs panés se cuisent à la même température, mais une ou deux minutes de plus pour que la panure prenne.',
      faqs: [
        {
          q: 'Combien de temps faut-il pour un blanc de poulet à la friteuse à air ?',
          a: 'Environ {MIN} minutes à {AF_F}°F ({AF_C}°C) pour un blanc moyen d’environ 220 g, retourné à {FLIP} minutes. Les petits blancs demandent environ {SMALL_MIN} minutes et les gros environ {LARGE_MIN}. Finissez toujours à la température, pas au chrono.',
        },
        {
          q: 'Quelle température à cœur pour un blanc de poulet cuit ?',
          a: '{INT_F}°F ({INT_C}°C) dans la partie la plus épaisse. Sortez-le dès cette lecture ; elle monte encore un peu au repos.',
        },
        {
          q: 'Faut-il retourner le blanc de poulet à la friteuse à air ?',
          a: 'Oui, une fois, vers la mi-cuisson. La face du dessous reçoit moins d’air direct et reste plus pâle ; la retourner donne une couleur égale des deux côtés.',
        },
        {
          q: 'Peut-on cuire un blanc de poulet surgelé à la friteuse à air ?',
          a: 'Oui, mais il lui faut une température plus basse et une durée plus longue pour que le cœur soit sûr avant que l’extérieur ne sèche. Utilisez le mode surgelés pour le poulet surgelé plutôt que ce réglage pour le frais.',
        },
        {
          q: 'Quel est l’équivalent au four de ce réglage ?',
          a: '{OVEN_F}°F ({OVEN_C}°C) pendant environ {OVEN_MIN} minutes dans un four traditionnel, ou {FAN_F}°F ({FAN_C}°C) pendant {FAN_MIN} minutes en chaleur tournante.',
        },
      ],
    },
    'chicken-wings': {
      label: 'Ailes de poulet',
      metaTitle: 'Ailes de poulet à la friteuse à air : temps, température et peau croustillante',
      metaDescription:
        'Ailes de poulet croustillantes à la friteuse à air : {AF_F}°F ({AF_C}°C) pendant {MIN} minutes, retournées à {FLIP}. Pourquoi la peau ramollit, durées par taille et équivalent au four.',
      metaKeywords: 'ailes de poulet air fryer temps, wings air fryer température, ailes croustillantes air fryer',
      heading: 'Ailes de poulet à la friteuse à air',
      subDesc:
        'Ailes fraîches, en manchons et pilons, cuites jusqu’à ce que la peau craque. Le réglage, le retournement et pourquoi la sauce vient en dernier.',
      cardDesc: 'Séchez-les d’abord ; la sauce seulement après cuisson.',
      sizeLabels: { small: 'Petites ailes', medium: 'Manchons et pilons standard', large: 'Grosses ailes' },
      failureHeading: 'Pourquoi les ailes sortent molles',
      failureBody:
        'La peau des ailes est surtout faite d’eau et de gras. Pour croustiller, l’eau doit s’évaporer et le gras doit fondre, et les deux demandent une surface sèche et de l’espace autour de chaque morceau. Des ailes sorties directement de la barquette sont humides, si bien que les premières minutes servent à les cuire à la vapeur ; un panier trop plein retient cette vapeur, et la peau finit caoutchouteuse et pâle quelle que soit la durée. Mettre la sauce avant la cuisson aggrave les choses, car le sucre brûle pendant que la peau dessous reste molle. La solution tient surtout à la préparation : bien sécher les ailes, les disposer en une seule couche espacée et ne les enrober de sauce qu’à la sortie. Deux fournées donnent de meilleures ailes qu’une fournée serrée, et la seconde va plus vite car le panier est déjà chaud.',
      workedExampleHeading: 'Exemple concret',
      workedExampleTemplate:
        'Un demi-kilo de manchons et pilons, séchés au papier et mélangés avec du sel et une cuillère à café de levure chimique. Préchauffez {PREHEAT} minutes, faites cuire à {AF_F}°F ({AF_C}°C) pendant {MEDIUM_MIN} minutes et secouez ou retournez à {FLIP} minutes. Les grosses ailes demandent environ {LARGE_MIN} minutes. Enrobez de sauce dès la sortie du panier. Au four traditionnel, la même plaque se cuit à {OVEN_F}°F ({OVEN_C}°C) pendant environ {OVEN_MIN} minutes, avec beaucoup moins de croustillant.',
      donenessHeading: 'Comment savoir si elles sont cuites',
      donenessBody:
        'Les ailes sont sûres à {INT_F}°F ({INT_C}°C), mais elles sont meilleures bien au-delà : la viande brune et le tissu conjonctif autour de l’articulation s’attendrissent vers 175–190°F (79–88°C), ce qui explique qu’une aile bien croustillante n’est jamais crue. Cherchez une peau d’un doré profond, tendue et cloquée, et une chair qui se détache de l’os à l’articulation. Si la peau est encore pâle et molle à la fin, donnez trois minutes de plus plutôt que d’augmenter la température.',
      prepHeading: 'Avant la cuisson',
      prepBody:
        'Séchez les ailes avec du papier absorbant, ou laissez-les à découvert sur une grille au réfrigérateur quelques heures. Une fine couche de levure chimique (pas de bicarbonate) relève le pH de la peau et l’aide à cloquer. Salez, mais sans huile : les ailes ont assez de gras. Séparez les ailes vendues entières à l’articulation et posez les morceaux peau vers le haut, sans qu’ils se chevauchent.',
      faqs: [
        {
          q: 'Combien de temps pour des ailes de poulet à la friteuse à air ?',
          a: 'Environ {MIN} minutes à {AF_F}°F ({AF_C}°C) pour des ailes fraîches standard, secouées ou retournées à {FLIP} minutes. Les petites demandent environ {SMALL_MIN} minutes et les grosses environ {LARGE_MIN}.',
        },
        {
          q: 'À quelle température les ailes sont-elles cuites ?',
          a: 'Elles sont sûres à {INT_F}°F ({INT_C}°C), mais la plupart des cuisiniers les montent plus haut, vers 175–190°F (79–88°C), pour une chair tendre et une peau croustillante.',
        },
        {
          q: 'La sauce se met avant ou après la friteuse à air ?',
          a: 'Après. Une sauce sur des ailes crues brûle avant que la peau dessous ne croustille. Enrobez les ailes cuites de sauce chaude dans un saladier et servez aussitôt.',
        },
        {
          q: 'Pourquoi de la levure chimique sur les ailes ?',
          a: 'Une fine couche rend la peau plus alcaline, ce qui l’aide à dorer et à cloquer. Comptez une cuillère à café par demi-kilo, et vérifiez que c’est bien de la levure chimique, pas du bicarbonate.',
        },
        {
          q: 'Ce réglage convient-il aux ailes surgelées ?',
          a: 'Non. Les ailes surgelées ont leur propre durée ; utilisez le mode surgelés, qui garde une chaleur élevée et ajoute des secousses pour séparer les morceaux collés.',
        },
      ],
    },
    'chicken-thighs': {
      label: 'Cuisses de poulet',
      metaTitle: 'Hauts de cuisse de poulet avec os à la friteuse à air : temps et température',
      metaDescription:
        'Hauts de cuisse avec os et peau à la friteuse à air : {AF_F}°F ({AF_C}°C) pendant {MIN} minutes, retournés à {FLIP}. Peau croustillante, chair juteuse, durées par taille et équivalent au four.',
      metaKeywords: 'cuisses de poulet air fryer temps, haut de cuisse air fryer, cuisse de poulet avec os air fryer',
      heading: 'Cuisses de poulet à la friteuse à air',
      subDesc:
        'Hauts de cuisse avec os et peau. Le réglage, la face à poser en premier et pourquoi la cuisse demande une température à cœur plus haute que le blanc.',
      cardDesc: 'Peau dessous d’abord, peau dessus pour finir.',
      sizeLabels: { small: 'Petites, 120–140 g', medium: 'Moyennes, 170–200 g', large: 'Grosses, 225 g et plus' },
      failureHeading: 'Le problème de la cuisse : peau caoutchouteuse, os rosé',
      failureBody:
        'Les cuisses ratent de deux façons à la fois. La peau du dessus dore vite, mais le gras en dessous a besoin de temps pour fondre, si bien qu’une cuisse qui semble prête cache souvent une couche caoutchouteuse sous sa croûte. Pendant ce temps, la chair contre l’os chauffe en dernier et peut rester rosée quand l’extérieur est parfait. Commencer peau vers le bas règle presque tout. Peau contre le panier, le gras fond lentement dans le tiroir pendant que la chair cuit à cœur ; en retournant peau vers le haut pour la seconde moitié, cette peau déjà amincie croustille dans l’air direct. La cuisse pardonne sur un point : la viande brune reste juteuse bien au-dessus de la température de sécurité, donc quelques minutes de plus pour l’os ne coûtent presque rien.',
      workedExampleHeading: 'Exemple concret',
      workedExampleTemplate:
        'Quatre hauts de cuisse moyens avec os, d’environ 180 g chacun. Préchauffez {PREHEAT} minutes, posez-les peau vers le bas et faites cuire à {AF_F}°F ({AF_C}°C) ; retournez-les peau vers le haut à {FLIP} minutes et terminez à {MEDIUM_MIN} minutes. Les grosses cuisses demandent environ {LARGE_MIN} minutes. Dans une friteuse à air de type four, le convertisseur donne {OS_F}°F ({OS_C}°C) pendant {OS_MIN} minutes. Un four traditionnel demande {OVEN_F}°F ({OVEN_C}°C) pendant environ {OVEN_MIN} minutes.',
      donenessHeading: 'Comment savoir si elles sont cuites',
      donenessBody:
        'Mesurez près de l’os sans le toucher : {INT_F}°F ({INT_C}°C) est sûr, mais les cuisses sont à leur meilleur vers 175–185°F (79–85°C), quand le tissu conjonctif s’est attendri et que la chair se détache proprement de l’os. Le jus doit couler clair quand on pique la partie la plus épaisse. La peau doit être d’un doré profond et croustillante jusqu’aux bords ; si les bords sont encore mous, donnez deux minutes de plus peau vers le haut.',
      prepHeading: 'Avant la cuisson',
      prepBody:
        'Coupez les grands lambeaux de peau qui dépassent sur les côtés, car ils brûleront avant que le reste ne croustille. Séchez bien la peau et salez-la ; une heure à découvert au réfrigérateur aide. Pas besoin d’huile côté peau. Si vos cuisses sont de tailles très différentes, placez les plus grosses sur les bords du panier, là où l’air circule le plus vite.',
      faqs: [
        {
          q: 'Combien de temps pour des cuisses de poulet avec os à la friteuse à air ?',
          a: 'Environ {MIN} minutes à {AF_F}°F ({AF_C}°C) pour des cuisses moyennes, retournées à {FLIP} minutes. Les petites demandent environ {SMALL_MIN} minutes et les grosses environ {LARGE_MIN}.',
        },
        {
          q: 'Quelle température à cœur pour des cuisses de poulet ?',
          a: '{INT_F}°F ({INT_C}°C) est le minimum sûr. Pour des cuisses tendres qui se détachent de l’os, visez 175–185°F (79–85°C).',
        },
        {
          q: 'Cuisses de poulet peau vers le haut ou vers le bas ?',
          a: 'Commencez peau vers le bas pour faire fondre le gras, puis retournez peau vers le haut pour la seconde moitié afin que la peau croustille dans l’air direct.',
        },
        {
          q: 'Les cuisses désossées cuisent-elles aussi longtemps ?',
          a: 'Non, elles sont plus fines et cuisent plus vite, généralement dans la durée de la ligne « petites » du tableau. Vérifiez la température tôt.',
        },
        {
          q: 'Quel est l’équivalent au four pour des cuisses de poulet ?',
          a: '{OVEN_F}°F ({OVEN_C}°C) pendant environ {OVEN_MIN} minutes dans un four traditionnel, ou {FAN_F}°F ({FAN_C}°C) pendant {FAN_MIN} minutes en chaleur tournante.',
        },
      ],
    },
    salmon: {
      label: 'Saumon',
      metaTitle: 'Saumon à la friteuse à air : temps, température et comment ne pas le dessécher',
      metaDescription:
        'Pavés de saumon à la friteuse à air : {AF_F}°F ({AF_C}°C) pendant {MIN} minutes, sans retourner, cuit à {INT_F}°F ({INT_C}°C). Durées par épaisseur, signes de cuisson et équivalent au four.',
      metaKeywords: 'saumon air fryer temps, pavé de saumon air fryer température, combien de temps saumon air fryer',
      heading: 'Saumon à la friteuse à air',
      subDesc:
        'Pavés de saumon frais, avec ou sans peau. Le réglage, la durée selon l’épaisseur et le signe qui montre qu’il est allé trop loin.',
      cardDesc: 'Peau dessous, sans retourner. Durée selon l’épaisseur.',
      sizeLabels: { thin: 'Fin, environ 2 cm', medium: 'Standard, environ 2,5 cm', thick: 'Épais, environ 4 cm' },
      failureHeading: 'Le dépôt blanc signifie qu’il est trop cuit',
      failureBody:
        'Le saumon a très peu de marge. Il passe de soyeux à sec en une ou deux minutes, et la friteuse à air est assez rapide pour que ces minutes filent. Le signal d’alerte est le dépôt blanc caillé qui apparaît en surface : c’est de l’albumine, une protéine chassée du muscle quand les fibres se resserrent. Un peu, c’est normal ; beaucoup signifie que le poisson a dépassé la cuisson. Comme le saumon cuit de l’extérieur vers l’intérieur, la seule façon fiable de régler la durée est l’épaisseur, c’est pourquoi le tableau classe les pavés par hauteur et non par poids. Un morceau fin de la queue et un pavé épais du centre du même poisson peuvent demander des durées très différentes : cuisez ensemble des morceaux d’épaisseur semblable, ou ajoutez les plus fins quelques minutes plus tard.',
      workedExampleHeading: 'Exemple concret',
      workedExampleTemplate:
        'Deux pavés de 2,5 cm avec la peau. Badigeonnez la chair d’huile, assaisonnez et posez-les peau vers le bas. Faites cuire à {AF_F}°F ({AF_C}°C) pendant {MEDIUM_MIN} minutes sans les retourner ; un pavé fin de 2 cm demande environ {THIN_MIN} minutes et un pavé épais de 4 cm environ {THICK_MIN}. Une friteuse à air de type four donne {OS_F}°F ({OS_C}°C) pendant {OS_MIN} minutes. Un four traditionnel demande {OVEN_F}°F ({OVEN_C}°C) pendant environ {OVEN_MIN} minutes.',
      donenessHeading: 'Comment savoir s’il est cuit',
      donenessBody:
        'La recommandation sanitaire est {INT_F}°F ({INT_C}°C) dans la partie la plus épaisse, quand la chair devient opaque et s’effeuille facilement à la fourchette. Beaucoup de cuisiniers préfèrent le saumon un peu moins cuit, vers 125–130°F (52–54°C), avec le centre encore légèrement nacré et très moelleux ; c’est une affaire de goût pour un poisson acheté frais et bien conservé. Appuyez doucement sur le dessus : un saumon cuit se sépare le long de ses lignes naturelles. Si vous voyez beaucoup d’albumine blanche, sortez-le immédiatement.',
      prepHeading: 'Avant la cuisson',
      prepBody:
        'Laissez les pavés dix minutes hors du réfrigérateur pour que le centre ne soit pas glacé. Séchez-les et huilez la chair, pas la peau. Les pavés avec peau n’ont pas besoin d’être retournés : la peau protège le dessous et se retire facilement ensuite si vous n’en voulez pas. Une feuille de papier cuisson perforée empêche les pavés sans peau d’accrocher au panier.',
      faqs: [
        {
          q: 'Combien de temps pour un saumon à la friteuse à air ?',
          a: 'Environ {MIN} minutes à {AF_F}°F ({AF_C}°C) pour un pavé de 2,5 cm. Les morceaux fins demandent environ {THIN_MIN} minutes et les pavés épais du centre environ {THICK_MIN}.',
        },
        {
          q: 'Faut-il retourner le saumon à la friteuse à air ?',
          a: 'Non. Cuisez-le peau vers le bas tout du long ; retourner un pavé fragile le casse souvent, et le dessus dore bien dans l’air direct.',
        },
        {
          q: 'À quelle température le saumon est-il cuit ?',
          a: '{INT_F}°F ({INT_C}°C) selon la recommandation sanitaire, quand il s’effeuille facilement. Beaucoup le préfèrent vers 125–130°F (52–54°C), légèrement nacré au centre.',
        },
        {
          q: 'Quel est ce dépôt blanc sur mon saumon ?',
          a: 'C’est de l’albumine, une protéine expulsée pendant la cuisson. Beaucoup de dépôt signifie que le saumon est trop cuit ; la prochaine fois, sortez-le une ou deux minutes plus tôt.',
        },
        {
          q: 'Quel est l’équivalent au four pour le saumon ?',
          a: '{OVEN_F}°F ({OVEN_C}°C) pendant environ {OVEN_MIN} minutes dans un four traditionnel, ou {FAN_F}°F ({FAN_C}°C) pendant {FAN_MIN} minutes en chaleur tournante.',
        },
      ],
    },
    bacon: {
      label: 'Bacon',
      metaTitle: 'Bacon à la friteuse à air : temps, température et sans fumée',
      metaDescription:
        'Bacon à la friteuse à air : {AF_F}°F ({AF_C}°C) pendant {MIN} minutes pour des tranches standard. Pourquoi une température plus basse évite la fumée, durées fines et épaisses, et four.',
      metaKeywords: 'bacon air fryer temps, bacon air fryer température, poitrine fumée air fryer',
      heading: 'Bacon à la friteuse à air',
      subDesc:
        'Tranches de bacon ou de poitrine fumée, cuites jusqu’à croustiller. Un réglage plus bas que pour la plupart des aliments, et pourquoi.',
      cardDesc: 'Une température plus basse empêche le gras de fumer.',
      sizeLabels: { thin: 'Tranches fines', medium: 'Tranches standard', thick: 'Tranches épaisses' },
      failureHeading: 'Pourquoi le bacon fume à la friteuse à air',
      failureBody:
        'Le bacon est le seul aliment où le réflexe habituel avec une friteuse à air, plus chaud et plus vite, se retourne contre vous. Pendant la cuisson, le gras fond et coule dans le tiroir sous le panier, et à réglage élevé cette flaque devient assez chaude pour fumer et crépiter. La cuisine s’enfume, le détecteur se déclenche et le bacon prend un goût âcre. C’est pourquoi ce préréglage reste à {AF_F}°F ({AF_C}°C) et non aux températures plus hautes de la plupart des viandes : le gras fond régulièrement au lieu de brûler, et les tranches croustillent quand même car elles sont très fines. Deux habitudes complètent le travail. Posez les tranches à plat sans chevauchement, car les parties superposées restent molles, et videz ou essuyez le gras entre les fournées.',
      workedExampleHeading: 'Exemple concret',
      workedExampleTemplate:
        'Six tranches standard étalées dans le panier, coupées en deux si elles sont trop longues pour rester à plat. Faites cuire à {AF_F}°F ({AF_C}°C) pendant {MEDIUM_MIN} minutes ; le bacon fin est prêt en environ {THIN_MIN} minutes et l’épais en environ {THICK_MIN}. Inutile de le retourner. Pour comparer, le même bacon sur une plaque dans un four traditionnel cuit à {OVEN_F}°F ({OVEN_C}°C) pendant environ {OVEN_MIN} minutes.',
      donenessHeading: 'Comment savoir s’il est cuit',
      donenessBody:
        'Le bacon est salé et fumé, on le juge donc à la couleur et à la texture plutôt qu’au thermomètre. Sortez-le quand le gras est passé du blanc au translucide doré et que le maigre a foncé. Il raffermit en refroidissant : des tranches qui plient encore un peu dans le panier seront croustillantes une minute plus tard sur du papier absorbant. Pour un bacon moelleux, sortez-le une ou deux minutes plus tôt ; pour un bacon cassant, attendez que les bords commencent à brunir.',
      prepHeading: 'Avant la cuisson',
      prepBody:
        'Inutile de préchauffer ou d’huiler quoi que ce soit ; le bacon apporte son propre gras. Utilisez le panier et non une plaque pleine, pour que le gras s’égoutte loin des tranches. Une tranche de pain ou un peu d’eau dans le tiroir sous le panier recueille le gras et limite la fumée. Le bacon épais peut être posé en rang légèrement chevauchant, mais séparez les tranches à mi-cuisson.',
      faqs: [
        {
          q: 'Combien de temps pour du bacon à la friteuse à air ?',
          a: 'Environ {MIN} minutes à {AF_F}°F ({AF_C}°C) pour des tranches standard. Le bacon fin demande environ {THIN_MIN} minutes et l’épais environ {THICK_MIN}.',
        },
        {
          q: 'Pourquoi ma friteuse à air fume-t-elle avec du bacon ?',
          a: 'Le gras coule dans le tiroir et brûle à haute température. Cuisez à {AF_F}°F ({AF_C}°C), videz le gras entre les fournées et mettez un peu d’eau ou une tranche de pain dans le tiroir.',
        },
        {
          q: 'Faut-il retourner le bacon à la friteuse à air ?',
          a: 'Non. L’air atteint les deux faces des tranches fines. Seul le bacon épais posé en chevauchement doit être séparé à mi-cuisson.',
        },
        {
          q: 'Faut-il préchauffer la friteuse à air pour le bacon ?',
          a: 'Non. Démarrer à froid laisse le gras fondre plus doucement, ce qui aide le bacon à cuire uniformément.',
        },
        {
          q: 'Quel est l’équivalent au four pour le bacon ?',
          a: '{OVEN_F}°F ({OVEN_C}°C) pendant environ {OVEN_MIN} minutes sur une grille dans un four traditionnel.',
        },
      ],
    },
    steak: {
      label: 'Steak',
      metaTitle: 'Steak à la friteuse à air : temps, température et cuissons',
      metaDescription:
        'Un steak de 2,5 cm à la friteuse à air : {AF_F}°F ({AF_C}°C) pendant {MIN} minutes, retourné à {FLIP}, saignant à {INT_F}°F ({INT_C}°C). Durées par épaisseur et comment obtenir une croûte.',
      metaKeywords: 'steak air fryer temps, entrecôte air fryer, faux-filet air fryer température',
      heading: 'Steak à la friteuse à air',
      subDesc:
        'Entrecôte, faux-filet ou rumsteck. Le réglage pour une cuisson saignante, comment l’épaisseur change la durée et comment colorer l’extérieur.',
      cardDesc: 'Séchez la surface et laissez reposer pour une vraie croûte.',
      sizeLabels: { thin: 'Fin, environ 2 cm', medium: 'Standard, environ 2,5 cm', thick: 'Épais, environ 4 cm' },
      failureHeading: 'Le problème de la bande grise',
      failureBody:
        'Une friteuse à air ne saisit pas comme une poêle en fonte. L’air chaud transporte bien moins de chaleur que le métal, si bien qu’un steak humide passe ses premières minutes à sécher, et quand la surface brunit enfin, la chaleur a déjà progressé vers l’intérieur et laissé une épaisse bande de viande grise et trop cuite sous une croûte pâle. La solution consiste à faire brunir la surface plus vite. Séchez entièrement le steak, salez-le à l’avance pour que la surface sèche encore, préchauffez complètement le panier et utilisez le réglage le plus haut de votre appareil. Cuisez un ou deux steaks à la fois avec de l’espace autour. Le résultat n’égale pas une poêle fumante, mais il s’en approche, avec beaucoup moins d’éclaboussures.',
      workedExampleHeading: 'Exemple concret',
      workedExampleTemplate:
        'Une entrecôte de 2,5 cm, salée une heure avant et séchée. Préchauffez la friteuse à air {PREHEAT} minutes, faites cuire à {AF_F}°F ({AF_C}°C) et retournez-la à {FLIP} minutes ; à {MEDIUM_MIN} minutes, elle devrait afficher environ {INT_F}°F ({INT_C}°C), une cuisson saignante. Un steak fin de 2 cm demande environ {THIN_MIN} minutes et une pièce épaisse de 4 cm environ {THICK_MIN}. Laissez reposer cinq minutes avant de couper.',
      donenessHeading: 'La cuisson selon la température',
      donenessBody:
        'Utilisez un thermomètre à lecture instantanée, piqué par le côté jusqu’au centre. Bleu correspond à environ 120–125°F (49–52°C), saignant à {INT_F}°F ({INT_C}°C), à point à 140°F (60°C) et bien cuit à 155°F (68°C) et plus ; la recommandation de l’USDA pour les pièces de bœuf entières est 145°F (63°C) suivis de trois minutes de repos. Sortez le steak environ cinq degrés avant votre objectif, car la température continue de monter au repos. L’entailler pour vérifier laisse s’échapper le jus.',
      prepHeading: 'Avant la cuisson',
      prepBody:
        'Sortez le steak du réfrigérateur 30 minutes avant la cuisson pour que le cœur ne soit pas froid. Salez-le au moins 40 minutes avant, ou juste avant ; entre les deux, la surface reste humide. Badigeonnez d’un peu d’huile qui supporte la chaleur plutôt que de beurre, qui brûle. Ajoutez beurre, ail ou herbes pendant le repos.',
      faqs: [
        {
          q: 'Combien de temps pour un steak à la friteuse à air ?',
          a: 'Environ {MIN} minutes à {AF_F}°F ({AF_C}°C) pour un steak de 2,5 cm saignant, retourné à {FLIP} minutes. Les steaks fins demandent environ {THIN_MIN} minutes et les épais environ {THICK_MIN}.',
        },
        {
          q: 'Quelle température pour un steak saignant ?',
          a: 'Environ {INT_F}°F ({INT_C}°C). La recommandation de l’USDA pour les pièces entières est 145°F (63°C) avec trois minutes de repos, plus proche d’une cuisson à point.',
        },
        {
          q: 'Peut-on obtenir une croûte sur un steak à la friteuse à air ?',
          a: 'Une bonne croûte, si la surface est parfaitement sèche et le panier bien préchauffé. Elle n’égale pas tout à fait une saisie en fonte, mais s’en approche.',
        },
        {
          q: 'Faut-il laisser reposer le steak ?',
          a: 'Oui, environ cinq minutes. Le jus se répartit dans la viande et la température monte de quelques degrés pour finir la cuisson.',
        },
        {
          q: 'Quel est l’équivalent au four pour un steak ?',
          a: '{OVEN_F}°F ({OVEN_C}°C) pendant environ {OVEN_MIN} minutes dans un four traditionnel, même si une poêle ou un gril donnent une meilleure croûte.',
        },
      ],
    },
    'pork-chops': {
      label: 'Côtes de porc',
      metaTitle: 'Côtes de porc à la friteuse à air : temps, température et moelleuses',
      metaDescription:
        'Côtes de porc à la friteuse à air : {AF_F}°F ({AF_C}°C) pendant {MIN} minutes pour des côtes de 2,5 cm, retournées à {FLIP}, cuites à {INT_F}°F ({INT_C}°C). Durées par épaisseur et four.',
      metaKeywords: 'côtes de porc air fryer temps, côtelette de porc air fryer, combien de temps côte de porc air fryer',
      heading: 'Côtes de porc à la friteuse à air',
      subDesc:
        'Côtes avec ou sans os. Le réglage, le retournement et la température qui les empêche de devenir farineuses.',
      cardDesc: 'Sortez-les à {INT_F}°F ({INT_C}°C) et laissez reposer ; saumurez si possible.',
      sizeLabels: { thin: 'Fines, 1 cm', medium: 'Standard, 2,5 cm', thick: 'Épaisses, 4 cm' },
      failureHeading: 'Pourquoi les côtes de porc deviennent sèches et farineuses',
      failureBody:
        'Le porc d’aujourd’hui est maigre. Avec peu de gras entre les fibres, une côte n’a plus rien pour la protéger une fois la cuisson dépassée, et elle devient sèche, serrée et farineuse en quelques minutes. L’habitude de cuire le porc jusqu’à ce qu’il soit gris de part en part vient d’anciennes recommandations ; aujourd’hui une côte est sûre à {INT_F}°F ({INT_C}°C) avec un court repos, quand le centre est encore légèrement rosé et juteux. Les côtes fines sont les plus délicates à la friteuse à air, car elles sont trop cuites avant que l’extérieur ne dore. Achetez des côtes d’au moins 2,5 cm si vous le pouvez, et si vous n’avez que des fines, cuisez-les dans le haut de la fourchette de temps et vérifiez tôt.',
      workedExampleHeading: 'Exemple concret',
      workedExampleTemplate:
        'Deux côtes désossées de 2,5 cm, saumurées une heure, séchées et frottées d’huile et d’épices. Préchauffez {PREHEAT} minutes, faites cuire à {AF_F}°F ({AF_C}°C) et retournez à {FLIP} minutes ; elles devraient atteindre {INT_F}°F ({INT_C}°C) vers {MEDIUM_MIN} minutes. Les côtes fines de 1 cm demandent environ {THIN_MIN} minutes et les épaisses de 4 cm environ {THICK_MIN}. Dans un four traditionnel, les mêmes côtes cuisent à {OVEN_F}°F ({OVEN_C}°C) pendant environ {OVEN_MIN} minutes.',
      donenessHeading: 'Comment savoir si elles sont cuites',
      donenessBody:
        'Mesurez par le côté dans la partie la plus épaisse, loin de l’os. {INT_F}°F ({INT_C}°C) suivis de trois minutes de repos est l’objectif sûr ; le centre aura une teinte rosée pâle et le jus sera clair. Les côtes avec os cuisent un peu plus lentement près de l’os, vérifiez donc là en dernier. Si vous entaillez une côte, la chair doit être moelleuse et à peine opaque, ni grise ni fibreuse.',
      prepHeading: 'Avant la cuisson',
      prepBody:
        'Une saumure simple, une cuillère à soupe de sel pour un demi-litre d’eau pendant 30 à 60 minutes, est ce qui change le plus le moelleux. Séchez bien les côtes ensuite. Incisez le gras du bord en deux ou trois endroits pour que la côte ne se recourbe pas à la cuisson. Un mélange d’épices avec un peu de sucre dore joliment, mais surveillez-le dans les dernières minutes.',
      faqs: [
        {
          q: 'Combien de temps pour des côtes de porc à la friteuse à air ?',
          a: 'Environ {MIN} minutes à {AF_F}°F ({AF_C}°C) pour des côtes de 2,5 cm, retournées à {FLIP} minutes. Les fines demandent environ {THIN_MIN} minutes et les épaisses environ {THICK_MIN}.',
        },
        {
          q: 'Quelle température à cœur pour des côtes de porc ?',
          a: '{INT_F}°F ({INT_C}°C), puis trois minutes de repos. Un centre légèrement rosé à cette température est sûr et bien plus juteux.',
        },
        {
          q: 'Faut-il saumurer les côtes de porc pour la friteuse à air ?',
          a: 'Si vous avez 30 minutes, oui. Les côtes maigres gagnent beaucoup d’humidité avec une courte saumure, et pardonnent mieux une minute de trop.',
        },
        {
          q: 'Côtes avec ou sans os à la friteuse à air ?',
          a: 'Les deux fonctionnent à la même température. Les côtes avec os demandent une ou deux minutes de plus et restent un peu plus juteuses près de l’os.',
        },
        {
          q: 'Quel est l’équivalent au four pour des côtes de porc ?',
          a: '{OVEN_F}°F ({OVEN_C}°C) pendant environ {OVEN_MIN} minutes dans un four traditionnel, ou {FAN_F}°F ({FAN_C}°C) pendant {FAN_MIN} minutes en chaleur tournante.',
        },
      ],
    },
    shrimp: {
      label: 'Crevettes',
      metaTitle: 'Crevettes à la friteuse à air : temps et température selon la taille',
      metaDescription:
        'Crevettes à la friteuse à air : {AF_F}°F ({AF_C}°C) pendant {MIN} minutes pour de grosses crevettes, secouées une fois. Durées par taille, signes de cuisson et équivalent au four.',
      metaKeywords: 'crevettes air fryer temps, crevettes air fryer température, gambas air fryer',
      heading: 'Crevettes à la friteuse à air',
      subDesc:
        'Crevettes crues, décortiquées et décongelées. Le réglage, la durée selon la taille et le changement de couleur qui dit d’arrêter.',
      cardDesc: 'Chaque minute compte : réglez la durée selon la taille.',
      sizeLabels: { small: 'Petites (110–130 au kg)', medium: 'Grosses (70–90 au kg)', large: 'Très grosses (35–45 au kg)' },
      failureHeading: 'La fenêtre d’une minute',
      failureBody:
        'Les crevettes cuisent en quelques minutes et sont trop cuites en une. Leur muscle se resserre vite à la chaleur, l’écart entre tendre et caoutchouteux est donc très court, et à la friteuse à air il est facile de le manquer pendant que vous préparez la sauce. La taille est la variable principale, c’est pourquoi les crevettes se vendent au nombre de pièces par kilo : les petites peuvent être cuites avant que les très grosses n’aient rosi. Cuisez une seule taille à la fois, réglez une minuterie sur la durée la plus courte du tableau et regardez-les plutôt que d’attendre la fin. L’autre erreur fréquente consiste à cuire des crevettes encore à moitié congelées, ce qui durcit l’extérieur et laisse le centre cru.',
      workedExampleHeading: 'Exemple concret',
      workedExampleTemplate:
        'Un demi-kilo de grosses crevettes, décortiquées, déveinées et séchées, mélangées avec une cuillère à soupe d’huile, de l’ail et du paprika. Préchauffez {PREHEAT} minutes, étalez-les en une couche et faites cuire à {AF_F}°F ({AF_C}°C) pendant {MEDIUM_MIN} minutes, en secouant une fois à mi-cuisson. Les petites crevettes demandent environ {SMALL_MIN} minutes et les très grosses environ {LARGE_MIN}. Sur une plaque dans un four traditionnel, elles cuisent à {OVEN_F}°F ({OVEN_C}°C) pendant environ {OVEN_MIN} minutes.',
      donenessHeading: 'Comment savoir si elles sont cuites',
      donenessBody:
        'Regardez la forme et la couleur. Les crevettes crues sont grises et translucides ; cuites, elles sont rose orangé et opaques de bout en bout. Une crevette courbée en C ouvert est cuite, alors qu’un O fermé signifie qu’elle est allée trop loin. Le repère sanitaire est {INT_F}°F ({INT_C}°C), mais les crevettes sont trop petites pour être mesurées facilement ; la couleur est le test pratique. Sortez-les dès que la dernière tache grise disparaît.',
      prepHeading: 'Avant la cuisson',
      prepBody:
        'Décongelez entièrement les crevettes, au réfrigérateur pendant la nuit ou dans un bol d’eau froide environ 20 minutes, puis séchez-les bien. Décortiquées, elles cuisent plus uniformément qu’avec la carapace et prennent mieux l’assaisonnement. Ajoutez un peu d’huile pour que les épices accrochent et ne surchargez pas le panier : une seule couche cuit uniformément, un tas cuit à la vapeur.',
      faqs: [
        {
          q: 'Combien de temps pour des crevettes à la friteuse à air ?',
          a: 'Environ {MIN} minutes à {AF_F}°F ({AF_C}°C) pour de grosses crevettes, secouées une fois. Les petites demandent environ {SMALL_MIN} minutes et les très grosses environ {LARGE_MIN}.',
        },
        {
          q: 'Comment savoir si les crevettes sont cuites ?',
          a: 'Elles deviennent roses et opaques et se courbent en C ouvert. Un O fermé signifie qu’elles sont trop cuites.',
        },
        {
          q: 'Peut-on cuire des crevettes surgelées à la friteuse à air ?',
          a: 'Mieux vaut les décongeler d’abord. Cuites surgelées, l’extérieur durcit avant que le centre ne cuise. Vingt minutes dans l’eau froide suffisent.',
        },
        {
          q: 'Faut-il secouer les crevettes à la friteuse à air ?',
          a: 'Une fois, à mi-cuisson, pour que celles du dessous prennent la même couleur que celles du dessus.',
        },
        {
          q: 'Quel est l’équivalent au four pour des crevettes ?',
          a: '{OVEN_F}°F ({OVEN_C}°C) pendant environ {OVEN_MIN} minutes sur une plaque dans un four traditionnel.',
        },
      ],
    },
    'baked-potato': {
      label: 'Pomme de terre au four',
      metaTitle: 'Pomme de terre au four à la friteuse à air : temps, température et peau croustillante',
      metaDescription:
        'Pomme de terre entière à la friteuse à air : {AF_F}°F ({AF_C}°C) pendant {MIN} minutes pour une pomme de terre moyenne, retournée à {FLIP}, cuite à {INT_F}°F ({INT_C}°C) à cœur. Durées par taille et four.',
      metaKeywords: 'pomme de terre air fryer, pomme de terre entière air fryer temps, pomme de terre en robe des champs air fryer',
      heading: 'Pomme de terre au four à la friteuse à air',
      subDesc:
        'Pommes de terre entières à la peau croustillante et salée. Le réglage, la durée selon la taille et la température à cœur pour une chair fondante.',
      cardDesc: 'Vérifiez au thermomètre, pas à la fourchette.',
      sizeLabels: { small: 'Petite, 170 g', medium: 'Moyenne, 250 g', large: 'Grosse, 350 g et plus' },
      failureHeading: 'Peau croustillante, cœur dur',
      failureBody:
        'Une pomme de terre est dense, et la chaleur la traverse lentement. À la friteuse à air, la peau croustille et fonce bien avant que le centre ne soit cuit, si bien qu’une pomme de terre peut sembler prête alors que le cœur est encore ferme et cireux. La fourchette est un mauvais test, car elle entre dans une pomme de terre à moitié cuite presque aussi facilement que dans une cuite. Le test fiable est la température : l’amidon ne devient fondant que lorsque le cœur atteint environ {INT_F}°F ({INT_C}°C). Les durées du tableau supposent des pommes de terre de taille semblable cuites ensemble. Si vous mélangez les tailles, les petites seront prêtes avant ; sortez-les et laissez aux grosses les minutes en plus.',
      workedExampleHeading: 'Exemple concret',
      workedExampleTemplate:
        'Deux pommes de terre moyennes d’environ 250 g chacune, brossées, séchées, frottées d’huile et de gros sel et piquées plusieurs fois. Faites cuire à {AF_F}°F ({AF_C}°C) pendant {MEDIUM_MIN} minutes en les retournant à {FLIP} minutes. Les petites demandent environ {SMALL_MIN} minutes et les grosses environ {LARGE_MIN}. Les mêmes pommes de terre cuisent à {OVEN_F}°F ({OVEN_C}°C) pendant environ {OVEN_MIN} minutes dans un four traditionnel : la friteuse à air gagne un bon quart d’heure.',
      donenessHeading: 'Comment savoir si elle est cuite',
      donenessBody:
        'Piquez un thermomètre au centre : {INT_F}–210°F ({INT_C}°C) signifie que l’amidon est cuit et que la chair sera fondante. Sans thermomètre, pressez doucement la pomme de terre dans un torchon ; elle doit céder facilement de part en part. La peau doit être sèche, croustillante et légèrement cloquée. Ouvrez-la aussitôt pour laisser sortir la vapeur, sinon la chair devient pâteuse.',
      prepHeading: 'Avant la cuisson',
      prepBody:
        'Choisissez des pommes de terre farineuses, comme la bintje ; les variétés à chair ferme restent denses. Brossez-les et séchez-les entièrement, puis frottez-les d’un peu d’huile et de beaucoup de gros sel, qui tire l’humidité de la peau. Piquez chaque pomme de terre plusieurs fois à la fourchette. Ne les emballez pas dans du papier aluminium : l’aluminium retient la vapeur et ramollit la peau.',
      faqs: [
        {
          q: 'Combien de temps pour une pomme de terre à la friteuse à air ?',
          a: 'Environ {MIN} minutes à {AF_F}°F ({AF_C}°C) pour une pomme de terre moyenne d’environ 250 g, retournée à {FLIP} minutes. Les petites demandent environ {SMALL_MIN} minutes et les grosses environ {LARGE_MIN}.',
        },
        {
          q: 'Quelle température à cœur pour une pomme de terre cuite ?',
          a: '{INT_F}–210°F ({INT_C}°C) au centre. En dessous, le cœur reste cireux, aussi croustillante que paraisse la peau.',
        },
        {
          q: 'Faut-il emballer les pommes de terre dans l’aluminium à la friteuse à air ?',
          a: 'Non. L’aluminium retient la vapeur et laisse la peau molle. De l’huile et du gros sel sur la peau nue donnent la robe croustillante que la friteuse à air réussit si bien.',
        },
        {
          q: 'Faut-il piquer les pommes de terre avant la friteuse à air ?',
          a: 'Oui, plusieurs fois à la fourchette. Cela laisse s’échapper la vapeur et évite qu’une pomme de terre n’éclate.',
        },
        {
          q: 'Quel est l’équivalent au four pour une pomme de terre ?',
          a: '{OVEN_F}°F ({OVEN_C}°C) pendant environ {OVEN_MIN} minutes dans un four traditionnel, ou {FAN_F}°F ({FAN_C}°C) pendant {FAN_MIN} minutes en chaleur tournante.',
        },
      ],
    },
    'homemade-fries': {
      label: 'Frites maison',
      metaTitle: 'Frites maison à la friteuse à air : temps, température et croustillant',
      metaDescription:
        'Frites fraîches à la friteuse à air : {AF_F}°F ({AF_C}°C) pendant {MIN} minutes, secouées deux fois. Pourquoi elles ramollissent, comment les faire tremper et durées selon l’épaisseur.',
      metaKeywords: 'frites maison air fryer, frites fraîches air fryer temps, frites sans huile air fryer',
      heading: 'Frites maison à la friteuse à air',
      subDesc:
        'Frites taillées dans des pommes de terre fraîches, pas surgelées. Le réglage, le trempage et comment l’épaisseur change la durée.',
      cardDesc: 'Tremper, sécher, une couche, deux secousses.',
      sizeLabels: { thin: 'Allumettes, 6 mm', medium: 'Standard, 1 cm', thick: 'Pont-Neuf, 1,3 cm et plus' },
      failureHeading: 'Pourquoi les frites fraîches ramollissent ou brûlent',
      failureBody:
        'Les pommes de terre fraîches sont pleines d’eau et d’amidon en surface. Mettez les frites taillées directement dans le panier et l’amidon extérieur dore puis brûle pendant que l’intérieur reste cru, ou l’eau les cuit à la vapeur et les ramollit si le panier est trop plein. Les frites surgelées évitent ces deux problèmes car l’usine les a déjà blanchies et séchées, d’où un réglage différent pour les surgelés. À la maison, un trempage fait le même travail : il rince l’amidon libre, si bien que l’extérieur dore uniformément au lieu de brûler par plaques. Le séchage qui suit compte tout autant. Une frite mouillée passe ses premières minutes à la vapeur, et une frite qui a cuit à la vapeur ne croustille jamais complètement.',
      workedExampleHeading: 'Exemple concret',
      workedExampleTemplate:
        'Deux pommes de terre moyennes taillées en bâtonnets de 1 cm, trempées 30 minutes dans l’eau froide, bien séchées et mélangées avec une cuillère à soupe d’huile et du sel. Faites cuire en une couche à {AF_F}°F ({AF_C}°C) pendant {MEDIUM_MIN} minutes, en secouant le panier deux fois. Les allumettes demandent environ {THIN_MIN} minutes et les Pont-Neuf environ {THICK_MIN}. La version au four, sur une plaque à {OVEN_F}°F ({OVEN_C}°C), prend environ {OVEN_MIN} minutes.',
      donenessHeading: 'Comment savoir si elles sont cuites',
      donenessBody:
        'Cherchez une couleur dorée uniforme avec des bords un peu plus foncés, et écoutez : une frite cuite sonne creux et croustillant en heurtant les autres. Sortez-en une et cassez-la ; l’intérieur doit être tendre et farineux, pas translucide. Si l’extérieur est doré mais l’intérieur encore ferme, les frites étaient trop épaisses pour la durée : donnez trois minutes de plus et baissez un peu la chaleur la prochaine fois.',
      prepHeading: 'Avant la cuisson',
      prepBody:
        'Utilisez des pommes de terre farineuses, comme la bintje. Taillez les frites d’une épaisseur régulière pour qu’elles finissent ensemble ; une fournée inégale a toujours des fines brûlées et des épaisses crues. Faites-les tremper au moins 30 minutes dans l’eau froide, puis séchez-les entièrement avec un torchon propre. Une cuillère à soupe d’huile pour deux pommes de terre suffit. Salez après la cuisson, pas avant, sinon le sel fait sortir l’eau.',
      faqs: [
        {
          q: 'Combien de temps pour des frites maison à la friteuse à air ?',
          a: 'Environ {MIN} minutes à {AF_F}°F ({AF_C}°C) pour des frites standard de 1 cm, secouées deux fois. Les allumettes demandent environ {THIN_MIN} minutes et les Pont-Neuf environ {THICK_MIN}.',
        },
        {
          q: 'Faut-il faire tremper les pommes de terre avant la friteuse à air ?',
          a: 'Cela aide beaucoup. Un trempage de 30 minutes dans l’eau froide retire l’amidon de surface, si bien que les frites dorent uniformément et croustillent au lieu de brûler par plaques.',
        },
        {
          q: 'Pourquoi mes frites sont-elles molles à la friteuse à air ?',
          a: 'En général, elles étaient encore humides ou le panier était trop plein. Séchez-les bien et cuisez-les en une seule couche, en plusieurs fournées si besoin.',
        },
        {
          q: 'Ce réglage convient-il aux frites surgelées ?',
          a: 'Non. Les frites surgelées sont déjà blanchies et suivent d’autres règles ; utilisez le mode surgelés avec la température du paquet.',
        },
        {
          q: 'Quel est l’équivalent au four pour des frites maison ?',
          a: '{OVEN_F}°F ({OVEN_C}°C) pendant environ {OVEN_MIN} minutes sur une plaque dans un four traditionnel, ou {FAN_F}°F ({FAN_C}°C) pendant {FAN_MIN} minutes en chaleur tournante.',
        },
      ],
    },
    'chicken-drumsticks': {
      label: 'Pilons de poulet',
      metaTitle: 'Pilons de poulet à la friteuse à air : temps, température et viande tendre',
      metaDescription:
        'Pilons de poulet à la friteuse à air : {AF_F}°F ({AF_C}°C) pendant {MIN} minutes, retournés à {FLIP}, sûrs à {INT_F}°F ({INT_C}°C). Pourquoi aller plus loin, temps selon la taille et équivalent au four.',
      metaKeywords: 'pilons de poulet friteuse à air, pilon de poulet airfryer temps, cuisson pilons poulet air fryer',
      heading: 'Pilons de poulet à la friteuse à air',
      subDesc:
        'Pilons frais, avec os et peau. Le réglage, le retournement et pourquoi un pilon simplement sûr n’est pas encore terminé.',
      cardDesc: 'Sûr à {INT_F}°F ({INT_C}°C), fondant vers {INT_ALT_F}°F ({INT_ALT_C}°C).',
      sizeLabels: { small: 'Petits, environ 90 g', medium: 'Moyens, environ 130 g', large: 'Gros, à partir de 170 g' },
      internalAltLine: 'Plus tendres à {INT_ALT_F}–{INT_ALT_F}°F ({INT_ALT_C}–{INT_ALT_C}°C), mesuré contre l’os',
      failureHeading: 'Sûr mais caoutchouteux : le piège du pilon',
      failureBody:
        'Le pilon est le muscle qui travaille le plus chez la volaille, entouré de tendons et de tissu conjonctif. À {INT_F}°F ({INT_C}°C) il est sans danger, mais ce tissu reste tendu : la chair colle à l’os, paraît élastique et peut rester un peu rosée près de l’articulation alors qu’elle est entièrement cuite. Ceux qui sortent les pilons à la température du blanc croient qu’ils sont crus ; ceux qui continuent jusqu’à ce que la peau soit très foncée les trouvent souvent secs à l’extérieur. La solution est de dépasser volontairement le seuil de sécurité. Le collagène commence à se transformer en gélatine vers {INT_ALT_F}°F ({INT_ALT_C}°C), et entre ce point et {INT_ALT_C}°C la chair se détend, devient soyeuse et se détache de l’os.',
      workedExampleHeading: 'Exemple concret',
      workedExampleTemplate:
        'Six pilons moyens, environ 700 g au total, séchés et frottés d’huile, d’ail en poudre et de paprika fumé. Préchauffez {PREHEAT} minutes, disposez-les en une couche avec de l’espace et faites cuire à {AF_F}°F ({AF_C}°C) pendant {MEDIUM_MIN} minutes en les retournant à {FLIP}. Mesurez le plus épais contre l’os. Les petits sont prêts en environ {SMALL_MIN} minutes, les gros demandent environ {LARGE_MIN}. Au four traditionnel, la même plaque demande {OVEN_F}°F ({OVEN_C}°C) pendant environ {OVEN_MIN} minutes.',
      donenessHeading: 'Comment savoir s’ils sont cuits',
      donenessBody:
        'Enfoncez le thermomètre par le haut charnu jusqu’à toucher l’os, puis reculez légèrement. {INT_F}°F ({INT_C}°C) est la limite de sécurité ; {INT_ALT_F}–{INT_ALT_F}°F ({INT_ALT_C}–{INT_ALT_C}°C) est la zone où les pilons sont les meilleurs. À l’œil, la peau est tendue et bien dorée, la chair s’est rétractée et dégage un peu d’os au bout étroit, et le pilon tourne facilement à l’articulation. Le rose près de l’os à la bonne température est un pigment, pas de la chair crue.',
      prepHeading: 'Avant la cuisson',
      prepBody:
        'Séchez bien la peau et assaisonnez généreusement ; les pilons sont assez épais pour être salés une heure à l’avance. Entaillez une ou deux fois jusqu’à l’os du côté le plus épais pour que la chaleur atteigne le cœur plus vite. Alternez gros bout et petit bout pour qu’ils s’emboîtent sans se toucher. Une sauce barbecue ou un glaçage ne s’ajoute qu’à deux ou trois minutes de la fin.',
      faqs: [
        {
          q: 'Combien de temps pour des pilons de poulet à la friteuse à air ?',
          a: 'Environ {MIN} minutes à {AF_F}°F ({AF_C}°C) pour des pilons frais moyens, retournés à {FLIP} minutes. Les petits demandent environ {SMALL_MIN} minutes et les gros environ {LARGE_MIN}.',
        },
        {
          q: 'Quelle température à cœur pour des pilons ?',
          a: 'Ils sont sûrs à {INT_F}°F ({INT_C}°C), mais la plupart des cuisiniers les montent à {INT_ALT_F}–{INT_ALT_F}°F ({INT_ALT_C}–{INT_ALT_C}°C), quand le tissu conjonctif fond et que la chair se détache de l’os.',
        },
        {
          q: 'Pourquoi mon pilon est-il rose près de l’os ?',
          a: 'Les os des jeunes poulets libèrent un peu de pigment dans la chair voisine. Si le thermomètre indique {INT_F}°F ({INT_C}°C) ou plus, la couleur est sans danger.',
        },
        {
          q: 'Quand mettre la sauce barbecue ?',
          a: 'Dans les deux ou trois dernières minutes. Le sucre de la sauce brûle bien avant que les pilons soient cuits s’il est là dès le départ.',
        },
        {
          q: 'Comment cela se compare-t-il au four ?',
          a: 'Un four traditionnel demande {OVEN_F}°F ({OVEN_C}°C) pendant environ {OVEN_MIN} minutes, un four à chaleur tournante {FAN_F}°F ({FAN_C}°C) pendant environ {FAN_MIN}. La friteuse à air rend la peau nettement plus croustillante.',
        },
      ],
    },
    'chicken-tenders': {
      label: 'Aiguillettes de poulet',
      metaTitle: 'Aiguillettes de poulet à la friteuse à air : temps et température (fraîches)',
      metaDescription:
        'Aiguillettes et lanières de poulet fraîches à la friteuse à air : {AF_F}°F ({AF_C}°C) pendant {MIN} minutes, retournées à {FLIP}, cuites à {INT_F}°F ({INT_C}°C). Nature ou panées, temps selon la taille.',
      metaKeywords: 'aiguillettes de poulet friteuse à air, tenders poulet airfryer, lanières de poulet air fryer temps',
      heading: 'Aiguillettes de poulet à la friteuse à air',
      subDesc:
        'Aiguillettes fraîches ou lanières taillées dans le blanc, nature ou panées maison. Le réglage court, le retournement et comment éviter qu’elles sèchent.',
      cardDesc: 'Petites et rapides : minuteur sur le temps le plus court.',
      sizeLabels: { small: 'Lanières fines, environ 30 g', medium: 'Aiguillettes entières, environ 60 g', large: 'Lanières épaisses, à partir de 90 g' },
      failureHeading: 'Cuites une minute, sèches la suivante',
      failureBody:
        'Une aiguillette est un morceau étroit, presque sans gras et avec beaucoup de surface. L’air chaud atteint tous les côtés à la fois, si bien que le morceau entier cuit en quelques minutes et qu’aucun cœur épais n’amortit une erreur. Laissez un panier d’aiguillettes deux minutes de trop pendant que vous préparez une sauce et elles rétrécissent, se resserrent et deviennent filandreuses. Le tendon blanc qui traverse l’aiguillette aggrave les choses, car il se contracte à la chaleur et fait se courber la lanière. Traitez-les comme une cuisson éclair, pas comme un rôti : retirez le tendon, coupez toutes les lanières à la même épaisseur, commencez à vérifier une minute avant la fin et sortez-les dès que la plus épaisse est cuite. La panure protège un peu la viande, mais elle a besoin d’un léger voile d’huile pour dorer avant que l’intérieur ne cuise trop.',
      workedExampleHeading: 'Exemple concret',
      workedExampleTemplate:
        '450 g d’aiguillettes entières, tendons retirés, passées dans l’œuf et le panko puis vaporisées d’un peu d’huile. Préchauffez {PREHEAT} minutes, posez-les à plat sans les superposer et faites cuire à {AF_F}°F ({AF_C}°C) pendant {MEDIUM_MIN} minutes en retournant à {FLIP}. Des lanières fines taillées dans le blanc sont prêtes en environ {SMALL_MIN} minutes, des épaisses en environ {LARGE_MIN}. Sur une grille au four traditionnel, la même fournée demande {OVEN_F}°F ({OVEN_C}°C) pendant environ {OVEN_MIN} minutes et ressort plus pâle.',
      donenessHeading: 'Comment savoir si elles sont cuites',
      donenessBody:
        'Mesurez l’aiguillette la plus épaisse par le bout, en poussant la sonde dans la longueur jusqu’au centre : à {INT_F}°F ({INT_C}°C), elle est cuite. Les lanières sont trop fines pour garder beaucoup de chaleur résiduelle, elles ne montent donc presque plus une fois sorties. Sans thermomètre, cassez la plus épaisse en deux ; elle doit être blanche, sans cœur translucide, avec un jus clair. La panure doit être dorée partout, pas pâle là où les morceaux se touchaient.',
      prepHeading: 'Avant la cuisson',
      prepBody:
        'Retirez le tendon blanc en pinçant son extrémité avec une fourchette et en faisant glisser la viande. Pour paner, préparez farine, œuf battu et panko, et pressez bien la chapelure pour que le ventilateur ne l’emporte pas. Quinze minutes dans du babeurre salé gardent les aiguillettes nature plus juteuses. Laissez un doigt d’espace entre les lanières.',
      faqs: [
        {
          q: 'Combien de temps pour des aiguillettes de poulet à la friteuse à air ?',
          a: 'Environ {MIN} minutes à {AF_F}°F ({AF_C}°C) pour des aiguillettes fraîches entières, retournées à {FLIP} minutes. Les lanières fines demandent environ {SMALL_MIN} minutes et les épaisses environ {LARGE_MIN}.',
        },
        {
          q: 'À quelle température les aiguillettes sont-elles cuites ?',
          a: '{INT_F}°F ({INT_C}°C) dans le morceau le plus épais. Comme elles sont fines, sortez-les dès cette lecture.',
        },
        {
          q: 'Les aiguillettes panées ont-elles besoin d’huile ?',
          a: 'Un léger voile, oui. Une chapelure sèche reste pâle et farineuse sans un peu de matière grasse pour l’aider à dorer.',
        },
        {
          q: 'Ce réglage convient-il aux aiguillettes panées surgelées ?',
          a: 'Non. Les aiguillettes surgelées du commerce sont précuites et suivent les indications du paquet ; utilisez le mode surgelés.',
        },
        {
          q: 'Quel serait le réglage au four ?',
          a: '{OVEN_F}°F ({OVEN_C}°C) pendant environ {OVEN_MIN} minutes au four traditionnel, ou {FAN_F}°F ({FAN_C}°C) pendant {FAN_MIN} minutes en chaleur tournante.',
        },
      ],
    },
    sausages: {
      label: 'Saucisses',
      metaTitle: 'Saucisses à la friteuse à air : temps, température et sans éclater',
      metaDescription:
        'Saucisses fraîches à la friteuse à air : {AF_F}°F ({AF_C}°C) pendant {MIN} minutes, retournées à {FLIP}, cuites à {INT_F}°F ({INT_C}°C) pour le porc ou le bœuf. Chipolatas, saucisses de Toulouse et saucisses précuites.',
      metaKeywords: 'saucisses friteuse à air, chipolatas airfryer temps, saucisse de Toulouse air fryer',
      heading: 'Saucisses à la friteuse à air',
      subDesc:
        'Saucisses fraîches de porc, de bœuf ou de volaille, de la chipolata à la saucisse de Toulouse, plus les saucisses précuites. Le réglage et comment garder la peau intacte.',
      cardDesc: 'Chaleur modérée pour que le boyau n’éclate pas.',
      sizeLabels: { thin: 'Chipolatas ou merguez fines', medium: 'Saucisses classiques, environ 2,5 cm', thick: 'Saucisse de Toulouse ou bratwurst' },
      internalAltLine: 'Saucisses de poulet ou de dinde : {INT_ALT_F}°F ({INT_ALT_C}°C). Les saucisses précuites doivent seulement être réchauffées à {INT_ALT_C}°C.',
      failureHeading: 'Pourquoi les saucisses éclatent à la friteuse à air',
      failureBody:
        'Une saucisse est un tube fermé de gras, d’eau et d’assaisonnement. En chauffant, l’eau se transforme en vapeur et le gras fond, et la pression à l’intérieur monte plus vite que le boyau ne peut s’étirer. Trop de chaleur, et la peau se fend sur toute la longueur, le gras coule dans le tiroir et fume, et la chair se dessèche. Beaucoup piquent les saucisses pour l’éviter, mais cela ne fait que laisser partir le jus plus tôt. Mieux vaut une température modérée, qui laisse le boyau se tendre et dorer au même rythme que la farce cuit, et un retournement à mi-cuisson pour colorer les deux faces. Les saucisses qui sortent du réfrigérateur éclatent plus facilement que celles qui ont attendu dix minutes, et celles qui se touchent dans le panier se déchirent souvent là où elles collent.',
      workedExampleHeading: 'Exemple concret',
      workedExampleTemplate:
        'Six saucisses de porc fraîches d’épaisseur classique, sorties du réfrigérateur dix minutes avant. Posez-les dans le panier en les espaçant, faites cuire à {AF_F}°F ({AF_C}°C) pendant {MEDIUM_MIN} minutes et retournez-les à {FLIP}. Des chipolatas demandent environ {THIN_MIN} minutes ; une saucisse de Toulouse fraîche environ {THICK_MIN}. Les saucisses précuites sont déjà sûres et doivent seulement chauffer à cœur, ce qui prend quelques minutes de moins. Au four traditionnel, les mêmes saucisses fraîches demandent {OVEN_F}°F ({OVEN_C}°C) pendant environ {OVEN_MIN} minutes.',
      donenessHeading: 'Comment savoir si elles sont cuites',
      donenessBody:
        'Enfoncez un thermomètre par une extrémité vers le centre. Les saucisses de porc et de bœuf sont cuites à {INT_F}°F ({INT_C}°C) ; celles de poulet et de dinde demandent {INT_ALT_F}°F ({INT_ALT_C}°C). Les saucisses précuites, comme les saucisses de Strasbourg et de nombreuses saucisses fumées, sont cuites en usine : il s’agit seulement de les réchauffer à {INT_ALT_C}°C. À l’œil, une saucisse fraîche est ferme au toucher, dorée des deux côtés et sans rose à la coupe.',
      prepHeading: 'Avant la cuisson',
      prepBody:
        'Séparez les saucisses attachées aux ciseaux plutôt qu’en tirant. Ne les piquez pas. Inutile d’ajouter de l’huile : elles rendent largement assez de gras, et une feuille de papier cuisson perforé dessous évite qu’il fume si votre tiroir chauffe fort. Pour des oignons avec vos saucisses, ajoutez des oignons émincés dans le tiroir pendant la seconde moitié de la cuisson.',
      faqs: [
        {
          q: 'Combien de temps pour des saucisses à la friteuse à air ?',
          a: 'Environ {MIN} minutes à {AF_F}°F ({AF_C}°C) pour des saucisses fraîches classiques, retournées à {FLIP} minutes. Les chipolatas demandent environ {THIN_MIN} minutes, la saucisse de Toulouse environ {THICK_MIN}.',
        },
        {
          q: 'À quelle température les saucisses sont-elles cuites ?',
          a: '{INT_F}°F ({INT_C}°C) pour le porc et le bœuf. Les saucisses de poulet et de dinde demandent {INT_ALT_F}°F ({INT_ALT_C}°C).',
        },
        {
          q: 'Comment cuire des saucisses précuites à la friteuse à air ?',
          a: 'À la même température, mais elles sont prêtes quelques minutes plus tôt. Elles sont déjà cuites : réchauffez-les jusqu’à {INT_ALT_F}°F ({INT_ALT_C}°C) à cœur et une peau dorée.',
        },
        {
          q: 'Faut-il piquer les saucisses avant la cuisson ?',
          a: 'Non. Les piquer laisse s’échapper le gras et le jus, et la saucisse se dessèche. Une température modérée empêche la peau d’éclater sans cela.',
        },
        {
          q: 'Quel est l’équivalent au four pour des saucisses ?',
          a: '{OVEN_F}°F ({OVEN_C}°C) pendant environ {OVEN_MIN} minutes sur une plaque au four traditionnel, en les retournant une fois.',
        },
      ],
    },
    burgers: {
      label: 'Steaks hachés',
      metaTitle: 'Burgers à la friteuse à air : temps, température et cuisson à cœur',
      metaDescription:
        'Steaks hachés de bœuf à la friteuse à air : {AF_F}°F ({AF_C}°C) pendant {MIN} minutes, retournés à {FLIP}, cuits à {INT_F}°F ({INT_C}°C). Temps selon l’épaisseur, steaks surgelés et équivalent au four.',
      metaKeywords: 'steak haché friteuse à air, burger airfryer temps, steak haché surgelé friteuse à air',
      heading: 'Burgers à la friteuse à air',
      subDesc:
        'Steaks hachés frais de bœuf, maison ou du commerce. Le réglage, le retournement et pourquoi la viande hachée n’a pas la même cible qu’un steak.',
      cardDesc: 'Viande hachée : {INT_F}°F ({INT_C}°C), pas la cuisson d’un steak.',
      sizeLabels: { thin: 'Fins, environ 8 mm', medium: 'Classiques, environ 1,3 cm', thick: 'Épais, environ 2 cm' },
      failureHeading: 'Bombés, rétrécis et fumants',
      failureBody:
        'La viande hachée ne se comporte pas du tout comme un steak. En chauffant, ses protéines se contractent et tirent les bords vers l’intérieur, si bien que le centre se bombe, cuit de façon inégale et ne tient plus à plat dans le pain. Pendant ce temps le gras fond, goutte sur le tiroir brûlant et peut fumer. Un creux peu profond au centre de chaque steak cru le garde à plat pendant qu’il rétrécit ; un tiroir essuyé entre deux fournées, et sur certains modèles un filet d’eau sous le panier, limitent la fumée. L’autre erreur consiste à reprendre la cuisson du steak. Le hachage répartit les bactéries de surface dans toute la viande, si bien qu’un steak haché doit atteindre {INT_F}°F ({INT_C}°C) à cœur, et non la valeur saignante qui convient à une pièce entière.',
      workedExampleHeading: 'Exemple concret',
      workedExampleTemplate:
        'Quatre steaks hachés de 1,3 cm à 20 % de matière grasse, environ 150 g chacun, avec un creux au centre et salés juste avant la cuisson. Préchauffez {PREHEAT} minutes, faites cuire à {AF_F}°F ({AF_C}°C) pendant {MEDIUM_MIN} minutes en retournant à {FLIP}. Des steaks fins façon smash demandent environ {THIN_MIN} minutes et des épais de 2 cm environ {THICK_MIN}. Ajoutez le fromage la dernière minute. Au four traditionnel, les mêmes steaks demandent {OVEN_F}°F ({OVEN_C}°C) pendant environ {OVEN_MIN} minutes.',
      donenessHeading: 'Comment savoir s’ils sont cuits',
      donenessBody:
        'Enfoncez le thermomètre par le côté jusqu’au centre : {INT_F}°F ({INT_C}°C) est la cible de sécurité pour le bœuf haché, et à ce stade le jus est clair et le centre brun, sans rouge. La couleur seule peut tromper, car certaines viandes brunissent tôt et d’autres restent roses une fois cuites. Un steak qui s’est bombé cuit plus vite sur les bords qu’au centre, mesurez donc au point le plus épais.',
      prepHeading: 'Avant la cuisson',
      prepBody:
        'Choisissez un bœuf haché à environ 20 % de matière grasse ; plus maigre, il devient sec. Travaillez-le peu et façonnez des steaks un peu plus larges que le pain, car ils rétrécissent. Creusez au pouce, à mi-épaisseur du steak. Salez seulement l’extérieur, juste avant la cuisson, sinon la viande prend une texture de saucisse. Pas besoin d’huile.',
      faqs: [
        {
          q: 'Combien de temps pour des burgers à la friteuse à air ?',
          a: 'Environ {MIN} minutes à {AF_F}°F ({AF_C}°C) pour des steaks hachés frais de 1,3 cm, retournés à {FLIP} minutes. Les fins demandent environ {THIN_MIN} minutes et les épais de 2 cm environ {THICK_MIN}.',
        },
        {
          q: 'À quelle température cuire un steak haché ?',
          a: '{INT_F}°F ({INT_C}°C) à cœur. C’est plus qu’un steak, car le hachage fait passer les bactéries de surface à l’intérieur.',
        },
        {
          q: 'Peut-on cuire des steaks hachés surgelés à la friteuse à air ?',
          a: 'Oui, à la même température. Ajoutez environ 4–6 minutes au temps des steaks frais, retournez à mi-cuisson et vérifiez quand même {INT_F}°F ({INT_C}°C) à cœur. Séparez d’abord ceux qui ont congelé collés.',
        },
        {
          q: 'Pourquoi mes burgers gonflent-ils à la friteuse à air ?',
          a: 'Les bords rétrécissent plus vite que le centre et le poussent vers le haut. Un creux au pouce dans chaque steak cru les garde à plat.',
        },
        {
          q: 'Quel est l’équivalent au four pour des burgers ?',
          a: '{OVEN_F}°F ({OVEN_C}°C) pendant environ {OVEN_MIN} minutes sur une grille au four traditionnel, retournés une fois.',
        },
      ],
    },
    'pork-tenderloin': {
      label: 'Filet mignon de porc',
      metaTitle: 'Filet mignon de porc à la friteuse à air : temps, température et repos',
      metaDescription:
        'Filet mignon de porc entier à la friteuse à air : {AF_F}°F ({AF_C}°C) pendant {MIN} minutes, retourné à {FLIP}, {INT_F}°F ({INT_C}°C) après repos. Temps selon la taille et équivalent au four.',
      metaKeywords: 'filet mignon de porc friteuse à air, filet mignon airfryer temps, filet mignon porc température à cœur',
      heading: 'Filet mignon de porc à la friteuse à air',
      subDesc:
        'Un filet mignon de porc entier, rôti d’un seul tenant. Le réglage, le retournement et comment le repos termine le travail.',
      cardDesc: 'Repliez la pointe, le repos fait le reste.',
      sizeLabels: { small: 'Petit, environ 340 g', medium: 'Moyen, environ 450 g', large: 'Gros, à partir de 570 g' },
      failureHeading: 'Pointe sèche, centre pas cuit',
      failureBody:
        'Un filet mignon s’affine d’une tête épaisse jusqu’à une pointe de deux ou trois centimètres à peine. À la friteuse à air, la pointe est cuite bien avant la tête, et quand la partie la plus épaisse est enfin sûre, l’extrémité étroite est grise et sèche. Replier les derniers centimètres de la pointe sous le filet et les maintenir avec de la ficelle ou une pique donne à toute la pièce une épaisseur plus régulière. L’autre moitié de la solution, c’est le repos. Sortez le filet un peu avant {INT_F}°F ({INT_C}°C) et laissez-le trois minutes sur une planche ; la chaleur stockée dans les couches extérieures continue d’avancer vers l’intérieur et le centre monte d’environ 5°F (3°C) pendant le repos. Ce repos fait partie de l’atteinte de la température sûre, ce n’est pas un bonus, et il laisse le jus se poser pour qu’il reste dans la viande à la découpe.',
      workedExampleHeading: 'Exemple concret',
      workedExampleTemplate:
        'Un filet de 450 g, membrane argentée retirée, pointe repliée, frotté d’huile, de moutarde et d’herbes. Préchauffez {PREHEAT} minutes, faites cuire à {AF_F}°F ({AF_C}°C) pendant {MEDIUM_MIN} minutes en retournant à {FLIP}. Sortez-le quand le gros bout indique environ 140°F (60°C), puis laissez reposer trois minutes pour atteindre {INT_F}°F ({INT_C}°C). Un petit filet de 340 g demande environ {SMALL_MIN} minutes et un gros environ {LARGE_MIN}. L’équivalent au four traditionnel est de {OVEN_F}°F ({OVEN_C}°C) pendant environ {OVEN_MIN} minutes.',
      donenessHeading: 'Comment savoir s’il est cuit',
      donenessBody:
        'Mesurez dans la partie la plus épaisse de la tête, par le côté. Après les trois minutes de repos, le centre doit indiquer {INT_F}°F ({INT_C}°C) : rosé pâle, juteux et sûr. S’il dépasse déjà nettement 145°F (63°C) à la sortie du panier, il sera ferme et sec après le repos ; la prochaine fois, sortez-le plus tôt. Tranchez contre le grain en médaillons d’un peu plus de 1 cm.',
      prepHeading: 'Avant la cuisson',
      prepBody:
        'Glissez un couteau fin sous la membrane argentée, la pellicule brillante d’un côté, et retirez-la ; elle rétrécit à la chaleur et fait se courber le filet. Séchez, frottez d’un peu d’huile et d’un mélange d’épices. Si votre panier est petit, coupez le filet en deux plutôt que de le courber. Un glaçage sucré ne s’ajoute que dans les dernières minutes.',
      faqs: [
        {
          q: 'Combien de temps pour un filet mignon de porc à la friteuse à air ?',
          a: 'Environ {MIN} minutes à {AF_F}°F ({AF_C}°C) pour un filet de 450 g, retourné à {FLIP} minutes, plus trois minutes de repos. Les petits demandent environ {SMALL_MIN} minutes et les gros environ {LARGE_MIN}.',
        },
        {
          q: 'À quelle température le filet mignon de porc est-il cuit ?',
          a: '{INT_F}°F ({INT_C}°C) après trois minutes de repos. Sortez-le environ 5°F (3°C) avant, car il monte pendant le repos.',
        },
        {
          q: 'Pourquoi faire reposer le filet mignon ?',
          a: 'L’extérieur garde une chaleur qui continue de cuire le centre quelques minutes, et le jus se pose pour rester dans les tranches.',
        },
        {
          q: 'Faut-il retirer la membrane argentée ?',
          a: 'Oui. Elle ne s’attendrit pas à la cuisson et se rétracte, ce qui courbe le filet et le rend caoutchouteux d’un côté.',
        },
        {
          q: 'Quel est l’équivalent dans un four classique ?',
          a: '{OVEN_F}°F ({OVEN_C}°C) pendant environ {OVEN_MIN} minutes au four traditionnel, ou {FAN_F}°F ({FAN_C}°C) pendant {FAN_MIN} minutes en chaleur tournante.',
        },
      ],
    },
    'white-fish': {
      label: 'Poisson blanc',
      metaTitle: 'Cabillaud et colin à la friteuse à air : poisson blanc, temps et température',
      metaDescription:
        'Filets de poisson blanc à la friteuse à air : {AF_F}°F ({AF_C}°C) pendant {MIN} minutes sans retourner, cuits à {INT_F}°F ({INT_C}°C). Cabillaud, colin, lieu, tilapia, temps selon l’épaisseur.',
      metaKeywords: 'cabillaud friteuse à air, filet de poisson airfryer temps, colin friteuse à air',
      heading: 'Poisson blanc à la friteuse à air',
      subDesc:
        'Cabillaud, colin, lieu, tilapia et filets semblables, frais ou décongelés. Le réglage, pourquoi ne pas le retourner et comment le sortir entier.',
      cardDesc: 'Ne le retournez pas : sortez-le entier sur le papier.',
      sizeLabels: { thin: 'Filets fins, tilapia ou sole', medium: 'Filets classiques, environ 2,5 cm', thick: 'Dos épais de cabillaud' },
      failureHeading: 'Collé au panier, cassé au retournement',
      failureBody:
        'Le poisson blanc a de grands feuillets lâches, tenus par très peu de gras et de tissu conjonctif. Une fois cuits, ces feuillets se séparent au moindre contact : c’est la texture qu’on veut dans l’assiette, et la raison pour laquelle il se défait en chemin. Les filets posés à nu collent aussi à la grille, car les protéines de la face inférieure s’accrochent au métal chaud avant de se raffermir. Vouloir retourner un filet à mi-cuisson, c’est là que presque tout le monde échoue : il se déchire, laisse sa face inférieure sur le panier et finit en morceaux. Alors ne le retournez pas. L’air qui circule cuit le dessus et la chaleur du panier suffit pour le dessous sur des filets d’épaisseur normale. Faites-le cuire sur du papier cuisson perforé ou un fond huilé et sortez la feuille entière à la fin.',
      workedExampleHeading: 'Exemple concret',
      workedExampleTemplate:
        'Deux filets de cabillaud d’environ 170 g et 2,5 cm d’épaisseur, séchés, badigeonnés de beurre fondu et parsemés de zeste de citron et de paprika. Préchauffez {PREHEAT} minutes, posez-les sur du papier perforé et faites cuire à {AF_F}°F ({AF_C}°C) pendant {MEDIUM_MIN} minutes sans les retourner. Un tilapia fin demande environ {THIN_MIN} minutes et un dos épais de cabillaud environ {THICK_MIN}. Au four traditionnel, les mêmes filets demandent {OVEN_F}°F ({OVEN_C}°C) pendant environ {OVEN_MIN} minutes.',
      donenessHeading: 'Comment savoir s’il est cuit',
      donenessBody:
        'Appuyez doucement sur la partie la plus épaisse avec une fourchette : le poisson blanc cuit passe du translucide à un blanc opaque et brillant, et se sépare en feuillets moelleux. La température à cœur sûre est de {INT_F}°F ({INT_C}°C). Les filets fins passent vite de cuits à secs, vérifiez donc deux minutes avant la fin. Si les feuillets paraissent crayeux et secs sur les bords, le poisson est trop cuit.',
      prepHeading: 'Avant la cuisson',
      prepBody:
        'Décongelez entièrement les filets surgelés au réfrigérateur et séchez-les bien, car le poisson décongelé rend beaucoup d’eau. Repliez une queue fine en dessous pour que le filet ait une épaisseur régulière. Un peu de gras sur le dessus aide la couleur et le goût : un peu de beurre, d’huile ou de mayonnaise aux herbes. Pour une croûte, pressez le panko sur le dessus seulement.',
      faqs: [
        {
          q: 'Combien de temps pour du poisson blanc à la friteuse à air ?',
          a: 'Environ {MIN} minutes à {AF_F}°F ({AF_C}°C) pour des filets de cabillaud ou de colin de 2,5 cm, sans retourner. Un tilapia fin demande environ {THIN_MIN} minutes et un dos épais environ {THICK_MIN}.',
        },
        {
          q: 'Faut-il retourner le poisson à la friteuse à air ?',
          a: 'Non. Les filets délicats cassent quand on les retourne, et l’air chaud cuit bien le dessus à lui seul.',
        },
        {
          q: 'Comment éviter que le poisson colle au panier ?',
          a: 'Faites-le cuire sur du papier cuisson perforé ou un fond huilé et sortez la feuille entière. Sécher le poisson et huiler le dessous aide aussi.',
        },
        {
          q: 'À quelle température le cabillaud est-il cuit ?',
          a: '{INT_F}°F ({INT_C}°C) au point le plus épais, quand la chair est opaque et se sépare facilement en feuillets.',
        },
        {
          q: 'Quel est l’équivalent au four pour du poisson blanc ?',
          a: '{OVEN_F}°F ({OVEN_C}°C) pendant environ {OVEN_MIN} minutes au four traditionnel, ou {FAN_F}°F ({FAN_C}°C) pendant {FAN_MIN} minutes en chaleur tournante.',
        },
      ],
    },
    broccoli: {
      label: 'Brocoli',
      metaTitle: 'Brocoli à la friteuse à air : temps, température et bouquets croustillants',
      metaDescription:
        'Brocoli frais à la friteuse à air : {AF_F}°F ({AF_C}°C) pendant {MIN} minutes, secoué une fois. Têtes croustillantes et tiges tendres, temps selon la taille des bouquets et équivalent au four.',
      metaKeywords: 'brocoli friteuse à air, brocoli airfryer temps, brocoli rôti friteuse à air',
      heading: 'Brocoli à la friteuse à air',
      subDesc:
        'Bouquets de brocoli frais, rôtis jusqu’à ce que les bords croustillent. Le réglage court, le secouage et comment couper pour que têtes et tiges finissent ensemble.',
      cardDesc: 'Coupez les tiges fines pour que les têtes ne brûlent pas.',
      sizeLabels: { small: 'Petits bouquets, une bouchée', medium: 'Bouquets moyens, environ 4 cm', large: 'Gros bouquets ou têtes en deux' },
      failureHeading: 'Têtes brûlées, tiges dures',
      failureBody:
        'Un bouquet de brocoli, ce sont deux aliments réunis. Le dessus est une grappe de minuscules boutons secs à l’immense surface, et dans l’air chaud en mouvement ces boutons perdent leur eau en quelques minutes, deviennent croustillants, puis noirs et amers. La tige en dessous est dense et humide et demande plusieurs minutes de plus pour s’attendrir. Cuit entier, un bouquet vous oblige à choisir entre des têtes carbonisées sur une tige crue et une tige tendre sous des miettes brûlées. La solution est au couteau. Coupez des bouquets à tige courte et fendez les tiges épaisses dans la longueur, pour que chaque morceau ait une tige fine. Épluchez le tronc principal et coupez-le en rondelles ; cuit, il est sucré. L’autre problème est le poids : les bouquets secs sont si légers que le ventilateur peut soulever les petits morceaux jusqu’à la résistance, alors enrobez-les d’huile d’abord.',
      workedExampleHeading: 'Exemple concret',
      workedExampleTemplate:
        'Une tête moyenne de brocoli coupée en bouquets d’environ 4 cm aux tiges fendues, mélangée à une cuillère à soupe d’huile d’olive, du sel et de l’ail. Préchauffez {PREHEAT} minutes, faites cuire à {AF_F}°F ({AF_C}°C) pendant {MEDIUM_MIN} minutes et secouez une fois à mi-cuisson. Les bouquets d’une bouchée sont prêts en environ {SMALL_MIN} minutes, les gros en environ {LARGE_MIN}. Rôtie sur une plaque au four traditionnel, la même tête demande {OVEN_F}°F ({OVEN_C}°C) pendant environ {OVEN_MIN} minutes.',
      donenessHeading: 'Comment savoir s’il est cuit',
      donenessBody:
        'Les têtes doivent être dorées sur les bords, avec quelques points sombres et croustillants, tandis que le reste du bouquet reste d’un vert vif. Piquez une tige avec un couteau : il doit entrer avec une légère résistance. Des bouquets vert-gris et mous étaient trop serrés et ont cuit à la vapeur ; des têtes noires et amères signifient que les morceaux étaient trop gros pour le temps ou manquaient d’huile.',
      prepHeading: 'Avant la cuisson',
      prepBody:
        'Lavez le brocoli à l’avance et laissez-le sécher complètement, ou passez-le à l’essoreuse à salade ; des bouquets mouillés cuisent à la vapeur au lieu de rôtir. Enrobez chaque morceau d’huile de façon régulière, ce qui protège les têtes et les alourdit. Le fromage râpé ou le jus de citron s’ajoutent après la cuisson. Ne remplissez pas le panier sur plus d’une couche.',
      faqs: [
        {
          q: 'Combien de temps pour du brocoli à la friteuse à air ?',
          a: 'Environ {MIN} minutes à {AF_F}°F ({AF_C}°C) pour des bouquets frais moyens, secoués une fois. Les petits demandent environ {SMALL_MIN} minutes et les gros environ {LARGE_MIN}.',
        },
        {
          q: 'Pourquoi mon brocoli brûle-t-il à la friteuse à air ?',
          a: 'Les boutons fins du dessus sèchent bien plus vite que la tige ne s’attendrit. Coupez des bouquets plus petits aux tiges fines et enrobez-les d’huile.',
        },
        {
          q: 'Peut-on cuire du brocoli surgelé à la friteuse à air ?',
          a: 'Oui, mais il rend beaucoup d’eau et reste plus mou. Utilisez le mode surgelés, qui tient compte de cette humidité, plutôt que ce réglage pour le frais.',
        },
        {
          q: 'Pourquoi le brocoli s’envole-t-il dans ma friteuse à air ?',
          a: 'Les bouquets secs sont assez légers pour que le ventilateur les soulève. Une couche d’huile les alourdit et les garde dans le panier.',
        },
        {
          q: 'Quel est l’équivalent au four pour le brocoli ?',
          a: '{OVEN_F}°F ({OVEN_C}°C) pendant environ {OVEN_MIN} minutes sur une plaque au four traditionnel.',
        },
      ],
    },
    'brussels-sprouts': {
      label: 'Choux de Bruxelles',
      metaTitle: 'Choux de Bruxelles à la friteuse à air : temps, température et feuilles croustillantes',
      metaDescription:
        'Choux de Bruxelles coupés en deux à la friteuse à air : {AF_F}°F ({AF_C}°C) pendant {MIN} minutes, secoués deux fois. Cœur tendre, face caramélisée, temps selon la taille et équivalent au four.',
      metaKeywords: 'choux de bruxelles friteuse à air, choux de bruxelles airfryer temps, choux de bruxelles croustillants',
      heading: 'Choux de Bruxelles à la friteuse à air',
      subDesc:
        'Choux de Bruxelles frais, coupés en deux et rôtis. Le réglage, les deux secouages et comment obtenir un cœur fondant avec une face caramélisée.',
      cardDesc: 'Coupez-les en deux, face coupée vers le bas.',
      sizeLabels: { small: 'Petits, coupés en deux', medium: 'Moyens, environ 2,5 cm, coupés en deux', large: 'Gros, coupés en quatre' },
      failureHeading: 'Cœur cru et feuilles brûlées',
      failureBody:
        'Un chou de Bruxelles est un faisceau serré de feuilles autour d’un cœur dense et compact. Les feuilles extérieures, lâches, sèchent et grillent presque aussitôt à la friteuse à air, mais la chaleur doit traverser couche après couche pour atteindre le centre, si bien qu’un chou entier peut être roussi dehors et encore dur et soufré au cœur. Le couper en deux est la solution principale, car cela expose le cœur et divise par deux le chemin de la chaleur. Ensuite, la face coupée compte. Posée à plat contre le panier chaud, elle caramélise en une croûte sucrée aux notes de noisette, tandis que le côté bombé gagne des feuilles croustillantes grâce à l’air. Placez-les face coupée vers le bas pour la première partie, et seulement ensuite commencez à secouer. Les gros choux doivent être coupés en quatre, sinon le centre reste en retard.',
      workedExampleHeading: 'Exemple concret',
      workedExampleTemplate:
        '450 g de choux moyens, parés et coupés en deux, mélangés à une cuillère à soupe et demie d’huile et du sel. Préchauffez {PREHEAT} minutes, posez-les face coupée vers le bas et faites cuire à {AF_F}°F ({AF_C}°C) pendant {MEDIUM_MIN} minutes en secouant deux fois dans la seconde moitié. Les petits coupés en deux demandent environ {SMALL_MIN} minutes et les gros en quartiers environ {LARGE_MIN}. Au four traditionnel, la même plaque demande {OVEN_F}°F ({OVEN_C}°C) pendant environ {OVEN_MIN} minutes.',
      donenessHeading: 'Comment savoir s’ils sont cuits',
      donenessBody:
        'Enfoncez un couteau dans la partie la plus épaisse du cœur : il doit entrer facilement, comme dans une pomme de terre cuite. La face coupée doit être d’un doré profond à brun foncé, et quelques feuilles extérieures se seront détachées, croustillantes et presque noires ; ce sont les meilleures. Une couleur grise ou une forte odeur de chou signifient qu’ils ont cuit trop longtemps à trop basse température, ou à la vapeur dans un panier trop plein.',
      prepHeading: 'Avant la cuisson',
      prepBody:
        'Coupez la base sèche du trognon et retirez les feuilles jaunies. Coupez à travers le trognon pour que chaque moitié tienne. Mélangez avec l’huile jusqu’à ce que chaque face coupée brille. Crème de balsamique, miel ou filet de citron s’ajoutent après la cuisson, car le sucre brûle en fin de cuisson vive.',
      faqs: [
        {
          q: 'Combien de temps pour des choux de Bruxelles à la friteuse à air ?',
          a: 'Environ {MIN} minutes à {AF_F}°F ({AF_C}°C) pour des choux moyens coupés en deux, secoués deux fois. Les petits demandent environ {SMALL_MIN} minutes et les gros en quartiers environ {LARGE_MIN}.',
        },
        {
          q: 'Faut-il couper les choux de Bruxelles en deux ?',
          a: 'Oui. Entiers, ils brûlent dehors avant que le cœur dense ne cuise ; coupés en deux, le cœur est exposé et une face plate peut dorer.',
        },
        {
          q: 'Pourquoi mes choux restent-ils durs au centre ?',
          a: 'Ils étaient trop gros pour le temps. Coupez les gros en quatre et vérifiez le cœur au couteau avant de les sortir.',
        },
        {
          q: 'Face coupée vers le haut ou vers le bas ?',
          a: 'Vers le bas. La face plate caramélise contre le panier chaud, puis les secouages rendent les feuilles croustillantes.',
        },
        {
          q: 'Quel est l’équivalent au four pour les choux de Bruxelles ?',
          a: '{OVEN_F}°F ({OVEN_C}°C) pendant environ {OVEN_MIN} minutes sur une plaque au four traditionnel, ou {FAN_F}°F ({FAN_C}°C) pendant {FAN_MIN} minutes en chaleur tournante.',
        },
      ],
    },
    'sweet-potato-fries': {
      label: 'Frites de patate douce',
      metaTitle: 'Frites de patate douce à la friteuse à air : temps, température et croustillant',
      metaDescription:
        'Frites de patate douce maison à la friteuse à air : {AF_F}°F ({AF_C}°C) pendant {MIN} minutes, secouées deux fois. Pourquoi elles brûlent et restent molles, l’astuce de la fécule, temps selon l’épaisseur.',
      metaKeywords: 'frites de patate douce friteuse à air, patate douce airfryer temps, frites patate douce croustillantes',
      heading: 'Frites de patate douce à la friteuse à air',
      subDesc:
        'Frites taillées dans des patates douces fraîches. Un réglage plus bas que pour les frites classiques, l’enrobage qui aide à croustiller et les temps selon l’épaisseur.',
      cardDesc: 'Plus bas que les frites : le sucre brûle d’abord.',
      sizeLabels: { thin: 'Fines, 6 mm', medium: 'Classiques, 1 cm', thick: 'Épaisses, 1,3 cm' },
      failureHeading: 'Bords foncés, cœur mou',
      failureBody:
        'La patate douce n’est pas une pomme de terre orange. Elle contient beaucoup plus de sucre et beaucoup moins de l’amidon qui rend une frite croustillante. À la chaleur, ce sucre caramélise puis brûle à une température plus basse que celle où l’amidon dore, si bien que les pointes foncent et deviennent amères pendant que le reste est encore mou. Ce moelleux est l’autre moitié du problème : avec peu d’amidon pour former une croûte rigide, la frite de patate douce a tendance à rester molle, quelle que soit la durée de cuisson. C’est pourquoi ce réglage est plus bas que celui des frites classiques et un peu plus court, et pourquoi une fine couche de fécule de maïs change tout. La fécule apporte la couche d’amidon sec qui manque à la patate douce, et elle croustille dans l’air avant que les sucres en dessous n’aient le temps de brûler.',
      workedExampleHeading: 'Exemple concret',
      workedExampleTemplate:
        'Deux patates douces moyennes taillées en bâtonnets de 1 cm, séchées, mélangées d’abord à une cuillère à soupe de fécule de maïs, puis à une cuillère à soupe d’huile et une pincée de sel. Faites cuire en une couche à {AF_F}°F ({AF_C}°C) pendant {MEDIUM_MIN} minutes en secouant deux fois. Les fines demandent environ {THIN_MIN} minutes et les épaisses environ {THICK_MIN}. Procédez en plusieurs fournées ; elles croustillent un peu plus en refroidissant une minute. Sur une plaque au four traditionnel : {OVEN_F}°F ({OVEN_C}°C) pendant environ {OVEN_MIN} minutes.',
      donenessHeading: 'Comment savoir si elles sont cuites',
      donenessBody:
        'Cherchez des bords dorés et légèrement cloqués, mais pas noirs, et des frites qui gardent leur forme quand on les soulève par un bout au lieu de pendre. Elles restent plus tendres à l’intérieur qu’une frite classique ; c’est leur nature. Si les pointes foncent avant que le centre ne cuise, coupez la fournée suivante un peu plus épaisse et plus régulière plutôt que de monter la chaleur.',
      prepHeading: 'Avant la cuisson',
      prepBody:
        'Les éplucher est facultatif ; la peau croustille bien. Taillez des bâtonnets d’épaisseur régulière et sautez le long trempage des pommes de terre, car il y a peu d’amidon de surface à rincer. Séchez-les, saupoudrez d’abord de fécule, puis ajoutez l’huile pour que la poudre adhère. Assaisonnez au paprika fumé ou à la cannelle et salez de nouveau après la cuisson.',
      faqs: [
        {
          q: 'Combien de temps pour des frites de patate douce à la friteuse à air ?',
          a: 'Environ {MIN} minutes à {AF_F}°F ({AF_C}°C) pour des frites de 1 cm, secouées deux fois. Les fines demandent environ {THIN_MIN} minutes et les épaisses environ {THICK_MIN}.',
        },
        {
          q: 'Pourquoi cuire les frites de patate douce plus bas que les frites classiques ?',
          a: 'Elles contiennent beaucoup plus de sucre, qui brûle à une température plus basse que celle où l’amidon de pomme de terre dore. Un réglage un peu plus bas laisse cuire l’intérieur avant que les bords ne noircissent.',
        },
        {
          q: 'Comment rendre les frites de patate douce croustillantes ?',
          a: 'Saupoudrez-les de fécule avant l’huile, faites-les cuire en une couche et laissez-les reposer une minute après la cuisson. Elles ne seront jamais aussi rigides que des frites classiques.',
        },
        {
          q: 'Faut-il faire tremper les frites de patate douce ?',
          a: 'Non. Le trempage des frites classiques rince l’amidon de surface, et la patate douce en a très peu.',
        },
        {
          q: 'Quel est l’équivalent au four pour des frites de patate douce ?',
          a: '{OVEN_F}°F ({OVEN_C}°C) pendant environ {OVEN_MIN} minutes sur une plaque au four traditionnel, ou {FAN_F}°F ({FAN_C}°C) pendant {FAN_MIN} minutes en chaleur tournante.',
        },
      ],
    },
    'potato-wedges': {
      label: 'Potatoes',
      metaTitle: 'Potatoes à la friteuse à air : temps, température et cœur fondant',
      metaDescription:
        'Quartiers de pommes de terre avec la peau à la friteuse à air : {AF_F}°F ({AF_C}°C) pendant {MIN} minutes, retournés une fois. Croustillants dehors, fondants dedans, temps selon la taille et équivalent au four.',
      metaKeywords: 'potatoes friteuse à air, quartiers de pommes de terre airfryer, potatoes maison air fryer temps',
      heading: 'Potatoes à la friteuse à air',
      subDesc:
        'Quartiers épais avec la peau, taillés dans des pommes de terre fraîches. Le réglage, le seul retournement et comment cuire le cœur avant que l’extérieur ne fonce trop.',
      cardDesc: 'Morceaux épais : espacez-les et retournez une fois.',
      sizeLabels: { small: 'Petits quartiers, de petites pommes de terre', medium: 'Moyens, pomme de terre en 8', large: 'Gros, pomme de terre en 6' },
      failureHeading: 'Doré dehors, compact dedans',
      failureBody:
        'Un quartier est épais côté peau et tranchant côté intérieur, il cuit donc de façon inégale par sa seule forme. L’arête fine dore en premier pendant que le cœur du quartier, souvent large de plus de deux centimètres, reste ferme et cireux. Contrairement à une frite fine, un quartier a assez de masse pour que l’extérieur paraisse cuit bien avant le centre. Deux choses règlent le problème. D’abord, laissez de la place à chaque quartier : entassés dans le panier, ils se font de l’ombre, les faces cachées cuisent à la vapeur et l’extérieur est mou par endroits et brûlé ailleurs. Ensuite, retournez-les une fois sur l’autre face coupée, pour que les deux faces planes colorent contre le panier pendant que la peau fait face au ventilateur. Pour un cœur vraiment fondant, faites-les frémir cinq minutes avant la cuisson.',
      workedExampleHeading: 'Exemple concret',
      workedExampleTemplate:
        'Deux pommes de terre farineuses moyennes, coupées chacune en huit quartiers dans la longueur, séchées et mélangées à une cuillère à soupe d’huile, du sel, de l’ail en poudre et du paprika. Faites cuire en une couche, peau vers le bas, à {AF_F}°F ({AF_C}°C) pendant {MEDIUM_MIN} minutes en retournant une fois à mi-cuisson. Les quartiers de petites pommes de terre demandent environ {SMALL_MIN} minutes ; les gros sixièmes environ {LARGE_MIN}. Sur une plaque au four traditionnel, comptez {OVEN_F}°F ({OVEN_C}°C) pendant environ {OVEN_MIN} minutes.',
      donenessHeading: 'Comment savoir s’ils sont cuits',
      donenessBody:
        'Enfoncez un couteau dans la partie la plus épaisse, près de la peau : il doit entrer sans résistance, et l’intérieur doit paraître blanc et moelleux, pas translucide. Les faces coupées doivent être dorées avec des bords plus foncés et la peau ridée et croustillante. Si l’extérieur est prêt et pas le centre, baissez un peu la chaleur pour les dernières minutes plutôt que de sacrifier la croûte.',
      prepHeading: 'Avant la cuisson',
      prepBody:
        'Prenez des pommes de terre farineuses pour un cœur moelleux ; les fermes donnent un quartier plus crémeux. Brossez-les sans les éplucher. Coupez chaque pomme de terre en autant de quartiers pour qu’ils finissent ensemble. Un rinçage rapide suffit ; séchez bien. Un peu de parmesan râpé dans les deux dernières minutes va très bien.',
      faqs: [
        {
          q: 'Combien de temps pour des potatoes à la friteuse à air ?',
          a: 'Environ {MIN} minutes à {AF_F}°F ({AF_C}°C) pour des quartiers moyens, retournés une fois. Les petits demandent environ {SMALL_MIN} minutes et les gros environ {LARGE_MIN}.',
        },
        {
          q: 'Faut-il précuire les quartiers avant la friteuse à air ?',
          a: 'C’est facultatif. Cinq minutes dans l’eau frémissante donnent un cœur plus moelleux et une surface plus rugueuse qui croustille mieux ; séchez bien ensuite.',
        },
        {
          q: 'Quelle différence entre potatoes et frites à la friteuse à air ?',
          a: 'Les quartiers sont bien plus épais : le défi est de cuire le cœur avant que l’extérieur ne dore trop. Ils demandent plus de temps et un seul retournement.',
        },
        {
          q: 'Quelles pommes de terre pour des potatoes ?',
          a: 'Des variétés farineuses comme la bintje pour un intérieur moelleux ; des chairs fermes pour un intérieur plus crémeux.',
        },
        {
          q: 'Quel est l’équivalent au four pour des potatoes ?',
          a: '{OVEN_F}°F ({OVEN_C}°C) pendant environ {OVEN_MIN} minutes sur une plaque au four traditionnel, ou {FAN_F}°F ({FAN_C}°C) pendant {FAN_MIN} minutes en chaleur tournante.',
        },
      ],
    },
    'frozen-fries': {
      label: 'Frites surgelées',
      metaTitle: 'Frites surgelées au air fryer : temps, température et emballage',
      metaDescription:
        'Frites surgelées à la friteuse à air : {AF_F}°F ({AF_C}°C) pendant {MIN} minutes, secouées {SHAKES} fois, directement du sachet. Des allumettes aux frites épaisses, et comment convertir l’emballage.',
      metaKeywords: 'frites surgelées air fryer, temps frites surgelées friteuse à air, combien de temps frites surgelées friteuse sans huile',
      heading: 'Frites surgelées à la friteuse à air',
      subDesc:
        'Des frites en sachet cuites directement depuis le congélateur, sans décongélation et sans huile en plus. Le réglage, quand secouer et comment passer des indications de l’emballage à la friteuse à air.',
      cardDesc: 'Directement du sachet, une couche, deux secousses.',
      sizeLabels: { thin: 'Frites allumettes', medium: 'Frites classiques', thick: 'Frites épaisses ou potatoes' },
      failureHeading: 'Pourquoi les frites surgelées sortent molles',
      failureBody:
        'Chaque frite surgelée porte une fine couche de glace, et dans les premières minutes cette glace fond et se transforme en vapeur. S’il y a de la place autour de chaque morceau, le ventilateur chasse la vapeur et la surface dore dans l’huile où l’usine les a déjà précuites. Videz tout le sachet et la vapeur reste prisonnière : les frites du fond baignent dans leur propre eau et ressortent pâles et molles, quel que soit le temps de cuisson. Remplissez le panier au plus à moitié et faites un gros sachet en deux fois. Les {SHAKES} secousses font le reste : elles séparent les frites collées par le gel et remontent la couche humide du fond vers l’air chaud.',
      workedExampleHeading: 'Exemple concret : de l’emballage à la friteuse à air',
      workedExampleTemplate:
        'Un sachet classique de frites indique {OVEN_F}°F ({OVEN_C}°C) pendant {OVEN_MIN} minutes au four. Une friteuse à panier ne monte pas aussi haut, elle tourne donc à {AF_F}°F ({AF_C}°C) et le temps tombe à {MIN} minutes, parce que le ventilateur transmet la chaleur bien plus vite qu’une plaque. Préchauffez {PREHEAT} minutes, mettez la moitié du sachet et secouez à peu près au tiers et aux deux tiers du temps. Les allumettes sont prêtes en environ {THIN_MIN} minutes ; les frites épaisses demandent environ {THICK_MIN} minutes. Un sachet européen prévu pour la chaleur tournante indique {FAN_F}°F ({FAN_C}°C) pendant {FAN_MIN} minutes et aboutit au même réglage.',
      donenessHeading: 'Comment savoir si elles sont prêtes',
      donenessBody:
        'Les frites surgelées sont déjà précuites, vous cherchez donc la couleur et le croustillant. Cassez-en une : l’extérieur doit être doré et craquer, l’intérieur moelleux et chaud. Si le fond du panier est encore pâle, secouez une fois de plus et ajoutez deux minutes. Les coupes épaisses ont l’air prêtes avant que le cœur soit fondant : goûtez une grosse frite avant de tout sortir.',
      prepHeading: 'Avant de les mettre',
      prepBody:
        'Ne les décongelez pas et cassez les blocs gelés avant de les verser. L’huile est facultative puisque les frites sont précuites, mais un léger spray aide les frites ondulées à dorer uniformément. Salez après la cuisson, pas avant, pour que le sel ne fasse pas sortir davantage d’eau.',
      faqs: [
        {
          q: 'Combien de temps pour des frites surgelées à la friteuse à air ?',
          a: 'Environ {MIN} minutes à {AF_F}°F ({AF_C}°C) pour des frites classiques, secouées {SHAKES} fois. Les allumettes prennent environ {THIN_MIN} minutes et les frites épaisses environ {THICK_MIN}.',
        },
        {
          q: 'Faut-il décongeler les frites avant ?',
          a: 'Non. Cuisez-les directement depuis le congélateur. En décongelant, la surface devient humide et molle, et elles ne croustillent plus jamais vraiment.',
        },
        {
          q: 'Les frites surgelées ont-elles besoin d’huile ?',
          a: 'En général non. Elles sont précuites avant d’être surgelées et dorent toutes seules. Un léger spray aide les frites assaisonnées ou ondulées à colorer uniformément.',
        },
        {
          q: 'Pourquoi mes frites surgelées restent-elles molles ?',
          a: 'Il y en a trop dans le panier. La glace de chaque frite devient vapeur et un panier plein la retient. Faites un demi-sachet à la fois et secouez quand le minuteur l’indique.',
        },
        {
          q: 'Mon sachet indique {OVEN_F}°F ({OVEN_C}°C) pendant {OVEN_MIN} minutes. Que dois-je régler ?',
          a: '{AF_F}°F ({AF_C}°C) pendant environ {MIN} minutes dans une friteuse à panier. Le convertisseur de cette page accepte les chiffres de n’importe quel sachet, y compris ceux pour chaleur tournante.',
        },
      ],
    },
    'frozen-chicken-wings': {
      label: 'Ailes de poulet surgelées',
      metaTitle: 'Ailes de poulet surgelées au air fryer : crues et précuites',
      metaDescription:
        'Ailes de poulet crues surgelées à la friteuse à air : {AF_F}°F ({AF_C}°C) pendant {MIN} minutes, secouées {SHAKES} fois, cuites à {INT_F}°F ({INT_C}°C). Les ailes précuites ou en sauce prennent environ {PRE_MIN} minutes.',
      metaKeywords: 'ailes de poulet surgelées air fryer, ailes surgelées friteuse à air temps, cuire des ailes surgelées friteuse sans huile',
      heading: 'Ailes de poulet surgelées à la friteuse à air',
      subDesc:
        'Des ailes crues cuites depuis le congélateur, sans décongélation, plus le réglage court pour les ailes déjà cuites ou en sauce. Comment séparer le bloc et obtenir une peau croustillante.',
      cardDesc: 'Crues et surgelées : séparez-les à la première secousse.',
      sizeLabels: { small: 'Petites ailes, manchons et pilons', medium: 'Ailes coupées classiques', large: 'Grosses ailes ou ailes entières' },
      failureHeading: 'Pourquoi les ailes surgelées cuisent de façon inégale',
      failureBody:
        'Les ailes crues gèlent le plus souvent en paquets dans le sachet. Là où deux ailes se touchent, aucune des deux faces ne voit d’air chaud : ce côté reste pâle et la chair en dessous prend du retard. Laissez un bloc entier et vous obtenez des ailes qui semblent cuites dessus et restent crues là où elles étaient collées. La peau a un second problème : les ailes surgelées portent de la glace, et l’eau qu’elle libère doit s’évaporer avant que la graisse sous la peau fonde et la rende croustillante. C’est pourquoi ce réglage est long et régulier, pas court et violent. Séparez les ailes à la pince à la première secousse, étalez-les, et laissez la seconde les retourner pour que chaque face passe près du ventilateur.',
      workedExampleHeading: 'Exemple concret : un sachet d’ailes crues surgelées',
      workedExampleTemplate:
        'Un sachet d’ailes crues coupées indique de cuire depuis le congélateur à {OVEN_F}°F ({OVEN_C}°C) pendant {OVEN_MIN} minutes. Dans une friteuse à panier, cela devient {AF_F}°F ({AF_C}°C) pendant {MIN} minutes. Préchauffez {PREHEAT} minutes, disposez-les en une seule couche et secouez deux fois ; à la première, séparez les ailes encore collées. Les petites ailes sont prêtes en environ {SMALL_MIN} minutes, les grosses en environ {LARGE_MIN}. Nappez-les de sauce après la cuisson, pas avant, sinon le sucre brûle bien avant que la viande soit sûre.',
      donenessHeading: 'Comment savoir si elles sont cuites',
      donenessBody:
        'Les ailes crues doivent atteindre {INT_F}°F ({INT_C}°C) près de l’os : vérifiez le pilon le plus épais au thermomètre. Un sachet surgelé est justement le cas où la couleur trompe, car la peau peut dorer alors que le centre est encore froid. Au-delà de cette température les ailes tiennent bien, et beaucoup les poussent plus loin pour une chair plus fondante. La peau doit être croustillante et cloquée, sans zones molles et pâles là où les ailes se touchaient.',
      prepHeading: 'Avant de les mettre',
      prepBody:
        'Lisez d’abord le sachet : ailes crues et ailes déjà cuites se ressemblent mais demandent des réglages différents. Tapez le sachet sur le plan de travail pour casser les gros blocs avant de l’ouvrir. Inutile d’ajouter de l’huile, la peau a assez de gras. Ajoutez un mélange d’épices sèches une fois les ailes séparées, à la première secousse, pour qu’il adhère à la surface décongelée.',
      faqs: [
        {
          q: 'Combien de temps pour des ailes crues surgelées à la friteuse à air ?',
          a: 'Environ {MIN} minutes à {AF_F}°F ({AF_C}°C), secouées {SHAKES} fois, jusqu’à {INT_F}°F ({INT_C}°C). Les petites ailes prennent environ {SMALL_MIN} minutes et les grosses environ {LARGE_MIN}.',
        },
        {
          q: 'Et les ailes surgelées déjà cuites ou en sauce ?',
          a: 'Elles doivent seulement être réchauffées, pas cuites : environ {PRE_MIN} minutes à {PRE_F}°F ({PRE_C}°C), secouées une fois. Elles ont été cuites à l’usine, il n’y a donc pas de risque de poulet cru ; arrêtez quand la sauce bouillonne et devient collante.',
        },
        {
          q: 'Faut-il décongeler les ailes avant ?',
          a: 'Non. Le réglage ci-dessus est prévu pour des ailes sortant du congélateur. Séparez-les simplement à la première secousse.',
        },
        {
          q: 'Quand ajouter la sauce ?',
          a: 'Après la cuisson. Mélangez les ailes chaudes à la sauce dans un saladier, puis remettez-les une ou deux minutes si vous voulez qu’elle fige.',
        },
        {
          q: 'Puis-je utiliser le réglage des ailes fraîches pour des surgelées ?',
          a: 'Non. Les ailes fraîches cuisent plus vite et plus chaud ; les surgelées ont besoin de temps en plus pour que la glace parte et que le centre monte en température.',
        },
      ],
    },
    'frozen-chicken-breast': {
      label: 'Blanc de poulet surgelé',
      metaTitle: 'Blanc de poulet surgelé au air fryer : temps et température sûre',
      metaDescription:
        'Blanc de poulet cru directement du congélateur à la friteuse à air : {AF_F}°F ({AF_C}°C) pendant {MIN} minutes, retourné à {FLIP}, cuit à {INT_F}°F ({INT_C}°C). Temps selon le poids et équivalent au four.',
      metaKeywords: 'blanc de poulet surgelé air fryer, combien de temps blanc de poulet surgelé friteuse à air, poulet surgelé friteuse sans huile',
      heading: 'Blanc de poulet surgelé à la friteuse à air',
      subDesc:
        'Des blancs crus sans os cuits directement depuis le congélateur, sans décongélation. Un réglage plus bas et plus long que pour le poulet frais, et pourquoi le thermomètre n’est pas facultatif ici.',
      cardDesc: 'Plus bas et plus long que le frais : vérifiez au thermomètre.',
      sizeLabels: { small: 'Petit, 150 g (5–6 oz)', medium: 'Moyen, 220 g (7–8 oz)', large: 'Gros, 300 g (10–12 oz)' },
      failureHeading: 'Pourquoi l’extérieur sèche avant que le cœur soit sûr',
      failureBody:
        'Un blanc surgelé commence avec un bloc de glace au milieu. La chaleur doit d’abord décongeler le cœur avant de pouvoir le cuire, pendant que l’extérieur continue de chauffer tout le temps. Au réglage vif d’un blanc frais, la surface devient caoutchouteuse alors que le centre reste sous une température sûre. Voilà pourquoi ce préréglage est plus bas et plus long que pour le poulet frais : une température plus douce réduit l’écart entre l’extérieur et l’intérieur, et le cœur atteint une lecture sûre avant que les bords ne sèchent. L’épaisseur compte plus que tout : cuisez ensemble des morceaux de taille proche et contrôlez le plus gros.',
      workedExampleHeading: 'Exemple concret : deux blancs d’un sachet',
      workedExampleTemplate:
        'Un sachet de blancs crus surgelés à l’unité indique {OVEN_F}°F ({OVEN_C}°C) pendant {OVEN_MIN} minutes au four. Dans une friteuse à panier, cela devient {AF_F}°F ({AF_C}°C) pendant environ {MIN} minutes pour un blanc moyen. Préchauffez {PREHEAT} minutes, posez deux blancs à plat avec de l’espace entre eux et retournez-les à {FLIP} minutes, c’est aussi le moment d’assaisonner, car la surface décongelée retient alors les épices. Les petits blancs sont généralement prêts en environ {SMALL_MIN} minutes ; les gros demandent environ {LARGE_MIN}. Sondez le plus épais avant d’en sortir un seul.',
      donenessHeading: 'Comment savoir s’il est cuit',
      donenessBody:
        'Seul un thermomètre est fiable ici : {INT_F}°F ({INT_C}°C) dans la partie la plus épaisse, la sonde enfoncée par le côté pour que la pointe soit bien au centre. Un blanc surgelé peut être doré et ferme dehors avec un cœur encore rosé et froid, et l’entailler pour vérifier fait couler le jus. Si un blanc est prêt et pas l’autre, sortez le premier et laissez quelques minutes de plus au second. Laissez reposer trois minutes avant de trancher.',
      prepHeading: 'Avant de le mettre',
      prepBody:
        'Séparez les blancs collés par le gel ; passez-les quelques secondes sous l’eau froide s’ils résistent. Retirez la pellicule de glace et épongez la surface. Badigeonnez d’un peu d’huile pour que l’assaisonnement accroche ensuite, mais gardez les épices pour le moment où vous les retournez, car elles glissent sur une surface gelée.',
      faqs: [
        {
          q: 'Combien de temps pour un blanc de poulet surgelé à la friteuse à air ?',
          a: 'Environ {MIN} minutes à {AF_F}°F ({AF_C}°C) pour un blanc moyen, retourné à {FLIP} minutes. Les petits prennent environ {SMALL_MIN} minutes et les gros environ {LARGE_MIN}. Terminez toujours par un contrôle au thermomètre.',
        },
        {
          q: 'Est-ce sûr de cuire un blanc de poulet surgelé ?',
          a: 'Oui, tant que la partie la plus épaisse atteint {INT_F}°F ({INT_C}°C). Il faut simplement plus de temps qu’avec du frais, et le réglage plus bas évite que l’extérieur sèche en premier.',
        },
        {
          q: 'Pourquoi ne pas utiliser le réglage du blanc frais ?',
          a: 'Le poulet frais cuit plus chaud et plus vite. Sur un blanc surgelé, cela dore l’extérieur bien avant que le cœur ait décongelé et cuit.',
        },
        {
          q: 'Quand faut-il l’assaisonner ?',
          a: 'Au moment de le retourner. La surface a alors décongelé et l’assaisonnement adhère au lieu de glisser sur la glace.',
        },
        {
          q: 'Puis-je cuire de la même façon des blancs panés surgelés ?',
          a: 'Regardez l’emballage. Beaucoup de produits panés sont vendus crus et suivent la page des aiguillettes de poulet surgelées ; ceux déjà cuits doivent seulement être réchauffés.',
        },
      ],
    },
    'frozen-chicken-nuggets': {
      label: 'Nuggets de poulet surgelés',
      metaTitle: 'Nuggets de poulet surgelés au air fryer : temps et température',
      metaDescription:
        'Nuggets de poulet surgelés à la friteuse à air : {AF_F}°F ({AF_C}°C) pendant {MIN} minutes, secoués une fois, chauds à cœur à {INT_F}°F ({INT_C}°C). Du poulet pop-corn aux formes de dinosaure, avec la conversion de l’emballage.',
      metaKeywords: 'nuggets surgelés air fryer, nuggets friteuse à air temps, combien de temps nuggets surgelés friteuse sans huile',
      heading: 'Nuggets de poulet surgelés à la friteuse à air',
      subDesc:
        'Des nuggets panés déjà cuits, directement du sachet. Vous réchauffez, vous ne cuisez pas : le but est une panure croustillante sans un cœur desséché.',
      cardDesc: 'Déjà cuits : vous ne faites que les réchauffer.',
      sizeLabels: { small: 'Poulet pop-corn ou mini bouchées', medium: 'Nuggets classiques', large: 'Grandes formes ou nuggets dinosaures' },
      internalLine: 'Chauds à cœur à {INT_F}°F ({INT_C}°C) au centre ; ils sont déjà cuits',
      failureHeading: 'Pourquoi les nuggets deviennent secs et durs',
      failureBody:
        'Presque tous les nuggets surgelés du commerce sont entièrement cuits avant d’être surgelés. Le poulet à l’intérieur est prêt ; la friteuse doit seulement rendre la panure croustillante et ramener la chaleur au centre. Cela change ce qui peut mal tourner. Le danger n’est pas le manque de cuisson mais l’excès : les nuggets sont petits, deux minutes de trop dessèchent le poulet jusqu’à le rendre ferme et filandreux, et la panure passe de croustillante à dure. Traitez-les comme un réchauffage court. Suivez le temps de cette page, secouez le panier une fois à mi-cuisson pour retourner les morceaux restés à plat, et commencez à vérifier une ou deux minutes plus tôt. Des nuggets entassés sur deux couches se cuisent aussi à la vapeur, et la panure du dessous reste molle.',
      workedExampleHeading: 'Exemple concret : un demi-sachet pour deux',
      workedExampleTemplate:
        'Un sachet de nuggets panés indique {OVEN_F}°F ({OVEN_C}°C) pendant {OVEN_MIN} minutes sur une plaque. Dans une friteuse à panier, cela devient {AF_F}°F ({AF_C}°C) pendant {MIN} minutes. Préchauffez {PREHEAT} minutes, étalez une vingtaine de nuggets en une couche et secouez une fois à mi-cuisson. Le poulet pop-corn est prêt en environ {SMALL_MIN} minutes et les grands dinosaures en environ {LARGE_MIN}. Si l’emballage donne un réglage pour chaleur tournante, {FAN_F}°F ({FAN_C}°C) pendant {FAN_MIN} minutes, on obtient le même réglage de friteuse.',
      donenessHeading: 'Comment savoir s’ils sont prêts',
      donenessBody:
        'Comme le poulet est déjà cuit, vous vérifiez que le centre est chaud, pas qu’il atteint une température d’hygiène : {INT_F}°F ({INT_C}°C) dans le nugget le plus épais si vous voulez un chiffre, ou cassez-en un et cherchez de la vapeur d’un bout à l’autre. La panure doit être dorée de façon régulière et craquer sous la pression. Si elle est dure plutôt que croustillante, la fournée suivante demande une ou deux minutes de moins.',
      prepHeading: 'Avant de les mettre',
      prepBody:
        'Vérifiez que l’emballage indique entièrement cuit. Quelques produits de poulet pané sont vendus crus, et ceux-là relèvent de la page des aiguillettes de poulet surgelées, avec un thermomètre. Ne décongelez pas et n’ajoutez pas d’huile : la panure a été frite à l’usine. Laissez un peu d’espace entre les nuggets pour que l’air atteigne chaque face.',
      faqs: [
        {
          q: 'Combien de temps pour des nuggets surgelés à la friteuse à air ?',
          a: 'Environ {MIN} minutes à {AF_F}°F ({AF_C}°C), secoués une fois. Le poulet pop-corn prend environ {SMALL_MIN} minutes et les grandes formes environ {LARGE_MIN}.',
        },
        {
          q: 'Les nuggets de poulet surgelés sont-ils déjà cuits ?',
          a: 'La plupart, oui. L’emballage indique « entièrement cuit ». S’il dit « cru » ou « non cuit », cuisez-les jusqu’à {INT_F}°F ({INT_C}°C) au thermomètre, comme du poulet cru.',
        },
        {
          q: 'Faut-il retourner les nuggets ?',
          a: 'Une secousse à mi-cuisson suffit. Les petits morceaux se retournent tout seuls quand on secoue ; inutile de les retourner un par un.',
        },
        {
          q: 'Pourquoi mes nuggets sont-ils durs ?',
          a: 'Ils sont restés trop longtemps. Les nuggets n’ont besoin que d’être réchauffés, deux minutes de trop les dessèchent. Essayez le temps le plus court à la prochaine fournée.',
        },
        {
          q: 'Peut-on cuire nuggets et frites ensemble ?',
          a: 'Oui, si le panier n’est pas plein. Lancez d’abord les frites et ajoutez les nuggets pour les {MIN} dernières minutes, pour que tout finisse en même temps.',
        },
      ],
    },
    'frozen-tater-tots': {
      label: 'Tater tots surgelés',
      metaTitle: 'Tater tots surgelés au air fryer : temps, température et croustillant',
      metaDescription:
        'Tater tots surgelés à la friteuse à air : {AF_F}°F ({AF_C}°C) pendant {MIN} minutes, secoués {SHAKES} fois. Des mini tots aux couronnes de pomme de terre, croustillants dehors et chauds à cœur.',
      metaKeywords: 'tater tots air fryer, tater tots surgelés friteuse à air temps, pommes noisettes surgelées friteuse à air',
      heading: 'Tater tots surgelés à la friteuse à air',
      subDesc:
        'Des tots et bouchées de pomme de terre en sachet cuits depuis le congélateur. Le réglage, les secousses et comment obtenir un cœur chaud sous le croustillant.',
      cardDesc: 'Secouez deux fois pour que chaque face croûte.',
      sizeLabels: { small: 'Mini tots', medium: 'Tater tots classiques', large: 'Couronnes ou grosses bouchées de pomme de terre' },
      failureHeading: 'Pourquoi les tots sont croustillants dehors et froids dedans',
      failureBody:
        'Un tot est un petit cylindre de pomme de terre râpée bien tassée, beaucoup plus dense qu’une frite de même taille. L’extérieur frit vite dans l’air chaud et forme une croûte en quelques minutes, mais les filaments serrés du centre mettent longtemps à chauffer : un tot qui a l’air doré peut rester tiède et pâteux au cœur. Montez la température pour aller plus vite et la croûte fonce avant que le centre ne rattrape. La solution est un réglage régulier et assez de temps, avec le panier secoué deux fois pour que les tots roulent sur une nouvelle face à chaque fois. Comme ils sont ronds, ils roulent au lieu de rester à plat, et la secousse fait le retournement à votre place.',
      workedExampleHeading: 'Exemple concret : un sachet familial',
      workedExampleTemplate:
        'Un sachet de tots indique {OVEN_F}°F ({OVEN_C}°C) pendant {OVEN_MIN} minutes au four, en les retournant une fois. Dans une friteuse à panier, cela devient {AF_F}°F ({AF_C}°C) pendant {MIN} minutes. Préchauffez {PREHEAT} minutes, versez de quoi couvrir le fond en une couche et secouez deux fois, à peu près au tiers et aux deux tiers du temps. Les mini tots sont prêts en environ {SMALL_MIN} minutes et les couronnes en environ {LARGE_MIN}. Pour beaucoup de monde, faites deux fournées plutôt que de les entasser.',
      donenessHeading: 'Comment savoir s’ils sont prêts',
      donenessBody:
        'Les tots sont précuits : vous jugez le croustillant et la chaleur. Ils doivent être bien dorés partout et sonner creux quand ils s’entrechoquent dans le panier. Croquez-en un du milieu de la fournée : l’intérieur doit être tendre, moelleux et chaud. Si l’extérieur est prêt mais le centre encore froid, ne montez pas la température ; ajoutez deux minutes et secouez à nouveau.',
      prepHeading: 'Avant de les mettre',
      prepBody:
        'Cuisez-les directement surgelés et séparez ceux qui sont collés. Ils n’ont pas besoin d’huile, mais un léger spray donne une croûte plus foncée et régulière. Salez ou assaisonnez à la dernière secousse ou juste après la cuisson, quand la surface est encore un peu grasse et retient l’assaisonnement.',
      faqs: [
        {
          q: 'Combien de temps pour des tater tots à la friteuse à air ?',
          a: 'Environ {MIN} minutes à {AF_F}°F ({AF_C}°C), secoués {SHAKES} fois. Les mini tots prennent environ {SMALL_MIN} minutes et les grosses couronnes environ {LARGE_MIN}.',
        },
        {
          q: 'Faut-il secouer ou retourner les tater tots ?',
          a: 'Secouer. Les tots sont ronds et roulent sur une autre face quand on secoue le panier : deux secousses les dorent uniformément sans les retourner un par un.',
        },
        {
          q: 'Pourquoi mes tots sont-ils froids au milieu ?',
          a: 'Ils sont plus denses que des frites et ont besoin de tout le temps. Les sortir dès qu’ils paraissent dorés laisse le cœur tassé froid.',
        },
        {
          q: 'Les tater tots ont-ils besoin d’huile ?',
          a: 'Non, ils sont précuits avant d’être surgelés. Un léger spray n’ajoute que de la couleur.',
        },
        {
          q: 'Peut-on faire des tots garnis à la friteuse à air ?',
          a: 'Oui. Cuisez entièrement les tots, ajoutez fromage et garnitures, puis remettez une ou deux minutes jusqu’à ce que le fromage fonde.',
        },
      ],
    },
    'frozen-pizza': {
      label: 'Pizza surgelée',
      metaTitle: 'Pizza surgelée au air fryer : temps, température et taille qui rentre',
      metaDescription:
        'Pizza surgelée à la friteuse à air : {AF_F}°F ({AF_C}°C) pendant {MIN} minutes pour une pizza individuelle. Quelles tailles rentrent dans le panier, et comment obtenir une pâte croustillante sous le fromage fondu.',
      metaKeywords: 'pizza surgelée air fryer, pizza surgelée friteuse à air temps, pizza individuelle friteuse sans huile',
      heading: 'Pizza surgelée à la friteuse à air',
      subDesc:
        'Des pizzas surgelées individuelles et mini, cuites depuis le congélateur. Le réglage, quelles tailles rentrent dans votre panier et comment éviter que le dessus soit prêt avant la pâte.',
      cardDesc: 'L’individuelle rentre dans un panier ; la familiale non.',
      sizeLabels: { small: 'Mini pizza, 13 cm (5")', medium: 'Pizza individuelle, 18–20 cm (7–8")', large: '25–30 cm (10–12") : type four ou 8 qt et plus uniquement' },
      failureHeading: 'Pourquoi le dessus est prêt avant la pâte',
      failureBody:
        'Dans une friteuse à air la chaleur vient d’en haut, et le ventilateur la souffle directement sur la pizza. Le fromage et la garniture sont au plus près de la résistance et commencent à dorer presque tout de suite, alors que la pâte en dessous est encore surgelée, posée sur le panier. Réglez trop chaud et vous obtenez un chorizo brûlé sur une pâte pâle et souple. Un réglage un peu plus bas que prévu laisse la chaleur descendre à travers la pizza, si bien que la pâte croustille quand le fromage a fondu et gratiné. La taille est l’autre moitié du problème : une pizza coincée contre les parois bloque l’air, et la pâte cuit à la vapeur au lieu de croustiller. Elle doit être à plat, avec un espace tout autour.',
      workedExampleHeading: 'Exemple concret : une pizza individuelle',
      workedExampleTemplate:
        'La boîte d’une pizza individuelle indique {OVEN_F}°F ({OVEN_C}°C) pendant {OVEN_MIN} minutes, directement sur la grille du four. Dans une friteuse à panier, cela devient {AF_F}°F ({AF_C}°C) pendant {MIN} minutes. Préchauffez {PREHEAT} minutes pour que la pâte démarre sur une surface chaude, posez la pizza à plat et n’y touchez plus ; il n’y a rien à retourner. Vérifiez le dessous au temps le plus court en soulevant un bord à la spatule. Une mini pizza est prête en environ {SMALL_MIN} minutes ; une grande dans une friteuse type four demande environ {LARGE_MIN}.',
      donenessHeading: 'Comment savoir si elle est prête',
      donenessBody:
        'Soulevez le bord : le dessous doit être doré et ferme, et la part doit tenir droite au lieu de pendre. Le fromage doit être entièrement fondu et bouillonner au centre, pas seulement sur les bords. Si le dessus est prêt mais la pâte encore molle, couvrez la pizza sans serrer d’une feuille d’aluminium et ajoutez deux minutes.',
      prepHeading: 'Est-ce que ça rentre ?',
      prepBody:
        'Mesurez votre panier avant d’acheter. Un panier rond de 5 qt ne fait qu’environ 20 à 22 cm (8 à 8½ pouces) de large à l’intérieur, donc une pizza individuelle de 18 à 20 cm rentre avec un peu de marge. Une pizza de 25 ou 30 cm ne rentre pas : il faut une friteuse type four ou un panier d’environ 8 qt et plus. Retirez tout l’emballage, y compris le disque en carton.',
      faqs: [
        {
          q: 'Combien de temps pour une pizza surgelée à la friteuse à air ?',
          a: 'Environ {MIN} minutes à {AF_F}°F ({AF_C}°C) pour une pizza individuelle de 18–20 cm. Une mini de 13 cm prend environ {SMALL_MIN} minutes.',
        },
        {
          q: 'Quelle taille de pizza surgelée rentre dans une friteuse à air ?',
          a: 'Dans un panier de 5 qt, environ 20 cm au maximum, car il ne mesure qu’environ 20 à 22 cm à l’intérieur. Une pizza de 25–30 cm demande une friteuse type four ou un panier de 8 qt et plus ; sinon, coupez-la en deux et faites-la en deux fois.',
        },
        {
          q: 'Faut-il préchauffer pour une pizza surgelée ?',
          a: 'Oui, {PREHEAT} minutes. Un panier chaud donne de l’avance à la pâte surgelée pour qu’elle croustille avant que le fromage ne cuise trop.',
        },
        {
          q: 'Pourquoi la pâte de ma pizza est-elle molle ?',
          a: 'La pizza est trop grande pour le panier et l’air ne circule pas autour, ou le carton est resté dessous. Elle doit être à plat avec de l’espace sur les bords.',
        },
        {
          q: 'Faut-il retourner une pizza surgelée ?',
          a: 'Non. La garniture tombe. Laissez-la à plat et vérifiez le dessous au temps le plus court.',
        },
      ],
    },
    'frozen-fish-sticks': {
      label: 'Bâtonnets de poisson surgelés',
      metaTitle: 'Bâtonnets de poisson surgelés au air fryer : temps et température',
      metaDescription:
        'Bâtonnets de poisson surgelés à la friteuse à air : {AF_F}°F ({AF_C}°C) pendant {MIN} minutes, retournés à {FLIP}, cuits à {INT_F}°F ({INT_C}°C). Bâtonnets, bouchées et filets panés du sachet.',
      metaKeywords: 'bâtonnets de poisson surgelés air fryer, poisson pané surgelé friteuse à air, fish sticks friteuse sans huile temps',
      heading: 'Bâtonnets de poisson surgelés à la friteuse à air',
      subDesc:
        'Bâtonnets de poisson, croquettes et filets panés cuits depuis le congélateur. Le réglage, un retournement délicat et comment garder la panure sur le poisson.',
      cardDesc: 'Retournez délicatement : la panure prend avant le poisson.',
      sizeLabels: { small: 'Bouchées ou mini bâtonnets', medium: 'Bâtonnets de poisson', large: 'Filets panés ou en pâte à frire' },
      failureHeading: 'Pourquoi la panure se déchire et le poisson s’effrite',
      failureBody:
        'Un bâtonnet de poisson est un bloc de poisson blanc feuilleté tenu uniquement par sa panure. Dans la friteuse, la chapelure prend et dore vite sur la face tournée vers le ventilateur, pendant que le poisson reste mou à l’intérieur et que la panure du dessous est encore humide contre le panier. Retournez trop tôt et le dessous reste collé à la grille : la panure s’arrache et le poisson casse. Retournez sans douceur et c’est pareil. Attendez la mi-cuisson, quand le dessous s’est raffermi, puis glissez une spatule fine ou une pince sous chaque bâtonnet et retournez-le d’un seul geste. Les filets en pâte à frire sont encore plus fragiles que les panés, alors un peu d’huile sur le panier les aide à se décoller.',
      workedExampleHeading: 'Exemple concret : une boîte de bâtonnets',
      workedExampleTemplate:
        'Une boîte de bâtonnets de poisson panés indique {OVEN_F}°F ({OVEN_C}°C) pendant {OVEN_MIN} minutes au four, en les retournant une fois. Dans une friteuse à panier, cela devient {AF_F}°F ({AF_C}°C) pendant {MIN} minutes. Préchauffez {PREHEAT} minutes, posez les bâtonnets en une couche avec un petit espace entre eux et retournez-les à {FLIP} minutes. Les bouchées demandent environ {SMALL_MIN} minutes ; les filets panés épais environ {LARGE_MIN}. Si la boîte donne un réglage pour chaleur tournante, {FAN_F}°F ({FAN_C}°C) pendant {FAN_MIN} minutes, le réglage de friteuse est le même.',
      donenessHeading: 'Comment savoir s’ils sont prêts',
      donenessBody:
        'La panure doit être dorée et croustillante des deux côtés, et le poisson à l’intérieur blanc, opaque, s’effeuillant sous la fourchette. Un thermomètre au centre du morceau le plus épais doit indiquer {INT_F}°F ({INT_C}°C). Une seconde face encore pâle signifie une ou deux minutes de plus ; un bâtonnet qui plie au lieu de rester droit n’est pas chaud à cœur.',
      prepHeading: 'Avant de les mettre',
      prepBody:
        'Cuisez-les directement surgelés ; décongelés, ils ramollissent et perdent leur panure. Huilez légèrement le panier ou utilisez un papier perforé pour que la chapelure n’accroche pas. Séparez les bâtonnets collés avant de les mettre, car les décoller ensuite déchire la panure.',
      faqs: [
        {
          q: 'Combien de temps pour des bâtonnets de poisson à la friteuse à air ?',
          a: 'Environ {MIN} minutes à {AF_F}°F ({AF_C}°C), retournés à {FLIP} minutes. Les bouchées prennent environ {SMALL_MIN} minutes et les filets panés environ {LARGE_MIN}.',
        },
        {
          q: 'Faut-il retourner les bâtonnets de poisson ?',
          a: 'Oui, une fois à mi-cuisson, délicatement. Avant, le dessous est trop mou pour se décoller proprement.',
        },
        {
          q: 'Pourquoi la panure colle-t-elle au panier ?',
          a: 'Le dessous était encore humide au moment de retourner, ou le panier était sec. Huilez-le légèrement et attendez la mi-cuisson.',
        },
        {
          q: 'Les bâtonnets de poisson ont-ils besoin d’huile ?',
          a: 'Pas sur le poisson : la panure est précuite. Un peu d’huile sur le panier évite qu’ils collent.',
        },
        {
          q: 'Peut-on cuire de la même façon des filets en pâte à frire ?',
          a: 'Oui, environ {LARGE_MIN} minutes. La pâte est plus molle que la chapelure : utilisez un papier et retournez-les avec une large spatule.',
        },
      ],
    },
    'frozen-chicken-tenders': {
      label: 'Aiguillettes de poulet surgelées',
      metaTitle: 'Aiguillettes de poulet surgelées au air fryer : crues ou cuites ?',
      metaDescription:
        'Aiguillettes de poulet panées surgelées à la friteuse à air : {AF_F}°F ({AF_C}°C) pendant {MIN} minutes, retournées à {FLIP}, contrôlées à {INT_F}°F ({INT_C}°C). Comment distinguer cru et cuit sur l’emballage.',
      metaKeywords: 'aiguillettes de poulet surgelées air fryer, tenders de poulet surgelés friteuse à air, poulet pané surgelé friteuse sans huile',
      heading: 'Aiguillettes de poulet surgelées à la friteuse à air',
      subDesc:
        'Aiguillettes panées, tenders et bâtonnets de poulet du congélateur. Le réglage, le retournement et la seule ligne de l’emballage qui décide du soin à apporter.',
      cardDesc: 'Lisez l’emballage : beaucoup sont vendues crues.',
      sizeLabels: { small: 'Fines lamelles ou bâtonnets de poulet', medium: 'Aiguillettes panées classiques', large: 'Aiguillettes épaisses ou façon maison' },
      failureHeading: 'L’emballage dit cru, la panure dit cuit',
      failureBody:
        'Les aiguillettes panées existent en deux versions identiques dans le sachet. Certaines sont entièrement cuites et doivent seulement être réchauffées. Beaucoup d’autres, notamment les marques de distributeur et les versions façon maison, sont du poulet cru dans une panure déjà dorée, et l’emballage le dit en petits caractères : non cuit, à cuire à cœur ou cru. Cette panure n’a été frite que le temps de la fixer, elle paraît donc dorée avant même que la friteuse démarre, et il est facile de les sortir quand elles semblent prêtes alors que le poulet est encore cru. Une aiguillette est aussi plus épaisse qu’un nugget, donc le centre met plus longtemps à monter en température. Traitez chaque sachet comme cru, sauf s’il indique clairement entièrement cuit, et utilisez un thermomètre sur la plus épaisse.',
      workedExampleHeading: 'Exemple concret : un sachet d’aiguillettes panées crues',
      workedExampleTemplate:
        'Un sachet d’aiguillettes panées non cuites indique {OVEN_F}°F ({OVEN_C}°C) pendant {OVEN_MIN} minutes, en les retournant une fois. Dans une friteuse à panier, cela devient {AF_F}°F ({AF_C}°C) pendant {MIN} minutes. Préchauffez {PREHEAT} minutes, posez six à huit aiguillettes à plat sans qu’elles se touchent et retournez-les à {FLIP} minutes. Les fins bâtonnets prennent environ {SMALL_MIN} minutes ; les aiguillettes épaisses façon maison demandent environ {LARGE_MIN}. Sondez la plus épaisse avant de servir ; celles déjà cuites peuvent sortir quelques minutes plus tôt.',
      donenessHeading: 'Comment savoir si elles sont cuites',
      donenessBody:
        'Pour des aiguillettes crues, {INT_F}°F ({INT_C}°C) dans la plus épaisse, la sonde enfoncée par le bout pour que la pointe soit au centre. La couleur de la panure ne dit rien ici, puisqu’elle a été dorée avant la surgélation. Les aiguillettes déjà cuites doivent simplement être chaudes d’un bout à l’autre. Dans les deux cas, la panure doit être croustillante des deux côtés, sans zones molles là où elles se touchaient.',
      prepHeading: 'Avant de les mettre',
      prepBody:
        'Repérez d’abord la ligne de cuisson sur l’emballage et notez s’il est écrit cru ou entièrement cuit. Ne les décongelez pas. Laissez un espace entre elles et, si la panure paraît sèche et farineuse, donnez un léger coup de spray d’huile. Lavez-vous les mains après avoir manipulé du poulet pané cru, même surgelé.',
      faqs: [
        {
          q: 'Combien de temps pour des aiguillettes de poulet surgelées à la friteuse à air ?',
          a: 'Environ {MIN} minutes à {AF_F}°F ({AF_C}°C), retournées à {FLIP} minutes. Les fines prennent environ {SMALL_MIN} minutes et les épaisses environ {LARGE_MIN}.',
        },
        {
          q: 'Comment savoir si des aiguillettes surgelées sont crues ?',
          a: 'L’emballage le dit. Cherchez « non cuit », « cru » ou « à cuire à cœur » près des instructions. En cas de doute, traitez-les comme crues et vérifiez au thermomètre.',
        },
        {
          q: 'À quelle température les aiguillettes crues doivent-elles arriver ?',
          a: '{INT_F}°F ({INT_C}°C) dans le morceau le plus épais, mesurée au thermomètre, pas jugée à la couleur.',
        },
        {
          q: 'Quelle différence entre aiguillettes et nuggets ?',
          a: 'Les nuggets sont presque toujours déjà cuits et petits. Les aiguillettes sont plus épaisses et souvent crues : il leur faut plus de temps et un thermomètre.',
        },
        {
          q: 'Faut-il retourner les aiguillettes surgelées ?',
          a: 'Oui, une fois à {FLIP} minutes, pour que la face contre le panier croustille aussi.',
        },
      ],
    },
    'frozen-hash-browns': {
      label: 'Galettes de pommes de terre surgelées',
      metaTitle: 'Galettes de pommes de terre surgelées au air fryer : temps et température',
      metaDescription:
        'Galettes de pommes de terre (hash browns) surgelées à la friteuse à air : {AF_F}°F ({AF_C}°C) pendant {MIN} minutes, retournées à {FLIP}. Des mini galettes aux plus épaisses, dorées des deux côtés sans coller.',
      metaKeywords: 'galettes de pommes de terre surgelées air fryer, hash browns friteuse à air, röstis surgelés friteuse sans huile',
      heading: 'Galettes de pommes de terre surgelées à la friteuse à air',
      subDesc:
        'Galettes et mini röstis de pomme de terre râpée du congélateur. Le réglage, l’unique retournement et comment dorer les deux faces au lieu d’une.',
      cardDesc: 'Galettes plates : un retournement à mi-cuisson.',
      sizeLabels: { small: 'Mini galettes ou bouchées', medium: 'Galettes classiques', large: 'Galettes épaisses ou grandes' },
      failureHeading: 'Pourquoi une face reste pâle et colle',
      failureBody:
        'Une galette de pommes de terre est plate : elle repose sur le panier avec toute une face contre la grille. La face du dessus reçoit tout le souffle du ventilateur et dore, tandis que celle du dessous reçoit beaucoup moins d’air et reste pâle. Secouer n’aide pas, une galette plate glisse simplement sur la même face. La pomme de terre râpée libère aussi de l’amidon en chauffant, et sur un panier sec cet amidon colle le dessous au métal : la croûte s’arrache quand vous essayez enfin de la bouger. La solution est un seul retournement à mi-cuisson, à la spatule, et un film d’huile sur le panier ou les galettes pour que l’amidon dore au lieu de coller. Après le retournement, la face pâle se retrouve face au ventilateur et rattrape son retard.',
      workedExampleHeading: 'Exemple concret : un petit-déjeuner pour quatre',
      workedExampleTemplate:
        'Une boîte de galettes de pommes de terre indique {OVEN_F}°F ({OVEN_C}°C) pendant {OVEN_MIN} minutes, en les retournant une fois. Dans une friteuse à panier, cela devient {AF_F}°F ({AF_C}°C) pendant {MIN} minutes. Préchauffez {PREHEAT} minutes, posez quatre galettes à plat sans chevauchement et retournez-les à {FLIP} minutes. Les mini galettes demandent environ {SMALL_MIN} minutes et les épaisses environ {LARGE_MIN}. Il ne reste de place pour rien d’autre : cuisez le bacon ou les saucisses avant ou après, pas en même temps.',
      donenessHeading: 'Comment savoir si elles sont prêtes',
      donenessBody:
        'Les deux faces doivent être bien dorées et croustillantes, avec des bords un peu plus foncés. Appuyez au centre avec une spatule : il doit être ferme, pas mou, et l’intérieur chaud et tendre quand vous en coupez une. Si la seconde face est encore pâle, ajoutez une ou deux minutes plutôt que de monter la température.',
      prepHeading: 'Avant de les mettre',
      prepBody:
        'Cuisez-les surgelées et ne les empilez pas. Badigeonnez ou vaporisez légèrement les galettes d’huile, ou huilez le panier, pour que l’amidon dore au lieu de se souder à la grille. Salez et poivrez après le retournement.',
      faqs: [
        {
          q: 'Combien de temps pour des galettes de pommes de terre surgelées à la friteuse à air ?',
          a: 'Environ {MIN} minutes à {AF_F}°F ({AF_C}°C), retournées à {FLIP} minutes. Les mini galettes prennent environ {SMALL_MIN} minutes et les épaisses environ {LARGE_MIN}.',
        },
        {
          q: 'Faut-il retourner les galettes ?',
          a: 'Oui. Elles sont plates, donc en secouant la même face reste dessous. Un retournement à mi-cuisson dore les deux côtés.',
        },
        {
          q: 'Pourquoi les galettes collent-elles au panier ?',
          a: 'L’amidon de la pomme de terre les colle à un panier sec. Un léger spray d’huile l’évite.',
        },
        {
          q: 'Peut-on cuire des pommes de terre râpées en vrac ?',
          a: 'Oui, en couche fine sur un papier, bien tassée. Retournez-les par morceaux à mi-cuisson ; elles prennent quelques minutes de plus que les galettes.',
        },
        {
          q: 'Quelle différence avec les tater tots ici ?',
          a: 'Les galettes sont plates et se retournent une fois. Les tots sont ronds : on les secoue et ils roulent seuls sur de nouvelles faces.',
        },
      ],
    },
    'frozen-egg-rolls': {
      label: 'Nems et rouleaux de printemps surgelés',
      metaTitle: 'Nems surgelés au air fryer : temps, température et feuille croustillante',
      metaDescription:
        'Nems, egg rolls et rouleaux de printemps surgelés à la friteuse à air : {AF_F}°F ({AF_C}°C) pendant {MIN} minutes, retournés à {FLIP}. Feuille croustillante et cloquée, farce chaude.',
      metaKeywords: 'nems surgelés air fryer, egg rolls surgelés friteuse à air, samoussas surgelés friteuse sans huile',
      heading: 'Nems et rouleaux de printemps surgelés à la friteuse à air',
      subDesc:
        'Nems, egg rolls, rouleaux de printemps et feuilletés roulés du même genre, cuits depuis le congélateur. Le réglage, le retournement et comment chauffer la farce avant que les bouts ne brûlent.',
      cardDesc: 'Vaporisez la feuille et retournez une fois.',
      sizeLabels: { small: 'Mini nems', medium: 'Nems ou egg rolls classiques', large: 'Grands egg rolls ou samoussas' },
      failureHeading: 'Pourquoi les bouts brûlent et le centre reste froid',
      failureBody:
        'Un nem est une feuille fine et sèche roulée autour d’une farce épaisse et humide. La feuille prend couleur en quelques minutes, et les bouts repliés, là où la pâte est la plus fine et dépasse dans le flux d’air, cloquent et foncent les premiers. Pendant ce temps, la farce de chou et de viande est partie entièrement gelée et chauffe lentement : un nem parfait à l’extérieur peut rester glacé au milieu. Deux gestes règlent le problème. Un léger spray d’huile sur la feuille la laisse dorer lentement et uniformément au lieu de sécher et de brûler aux extrémités. Et un retournement à mi-cuisson remonte la face pâle vers le ventilateur tout en laissant à la farce le temps de rattraper. Laissez de l’espace entre les nems pour que les côtés croustillent aussi.',
      workedExampleHeading: 'Exemple concret : une boîte d’egg rolls',
      workedExampleTemplate:
        'Une boîte d’egg rolls surgelés indique {OVEN_F}°F ({OVEN_C}°C) pendant {OVEN_MIN} minutes sur une plaque, en les retournant une fois. Dans une friteuse à panier, cela devient {AF_F}°F ({AF_C}°C) pendant {MIN} minutes. Préchauffez {PREHEAT} minutes, vaporisez légèrement les rouleaux, posez-les en une couche avec un espace entre chacun et retournez-les à {FLIP} minutes. Les mini nems demandent environ {SMALL_MIN} minutes et les grands egg rolls environ {LARGE_MIN}. Attendez deux minutes avant de croquer : la farce garde beaucoup de chaleur.',
      donenessHeading: 'Comment savoir s’ils sont prêts',
      donenessBody:
        'La feuille doit être dorée et cloquée partout, sans zones blanches et farineuses, et craquer sous la pression. Le vrai test, c’est la farce : coupez-en un en deux et vérifiez qu’il fume jusqu’au centre. Si la feuille est prête mais le cœur encore froid, ajoutez deux minutes ; les bouts prennent un peu plus de couleur mais ne devraient pas brûler à ce réglage.',
      prepHeading: 'Avant de les mettre',
      prepBody:
        'Cuisez-les surgelés ; décongelée, la feuille ramollit et se déchire. Vaporisez ou badigeonnez un peu d’huile sur toutes les faces, ce qui compte plus pour eux que pour tout autre produit du congélateur. Séparez délicatement ceux qui ont gelé ensemble pour que la feuille ne s’ouvre pas. Servez la sauce à part pour que la feuille reste croustillante.',
      faqs: [
        {
          q: 'Combien de temps pour des nems surgelés à la friteuse à air ?',
          a: 'Environ {MIN} minutes à {AF_F}°F ({AF_C}°C), retournés à {FLIP} minutes. Les mini nems prennent environ {SMALL_MIN} minutes et les grands egg rolls environ {LARGE_MIN}.',
        },
        {
          q: 'Les nems surgelés ont-ils besoin d’huile à la friteuse à air ?',
          a: 'Un léger spray, oui. Sans lui la feuille sèche, devient farineuse et brûle aux bouts.',
        },
        {
          q: 'Pourquoi mes nems sont-ils froids à l’intérieur ?',
          a: 'La farce est partie gelée et a besoin de tout le temps. Coupez-en un pour vérifier au lieu de vous fier à la couleur.',
        },
        {
          q: 'Cela marche-t-il pour les samoussas et les rouleaux de printemps ?',
          a: 'Oui. Les mini rouleaux sont plus rapides et les samoussas épais prennent à peu près autant que les grands egg rolls.',
        },
        {
          q: 'Faut-il décongeler les nems avant ?',
          a: 'Non. La feuille décongelée absorbe l’humidité de la farce et se déchire quand on la manipule.',
        },
      ],
    },
    'reheat-pizza': {
      label: 'Restes de pizza',
      metaTitle: 'Réchauffer une pizza à la friteuse à air : pâte croustillante',
      metaDescription:
        'Réchauffez une pizza à la friteuse à air : {AF_F}°F ({AF_C}°C) pendant {MIN} minutes pour une pâte croustillante et un fromage fondu. Durées pour pâte fine, classique et épaisse, et la méthode au four.',
      metaKeywords: 'réchauffer pizza friteuse à air, combien de temps réchauffer pizza air fryer, restes de pizza friteuse sans huile, température réchauffer pizza',
      heading: 'Réchauffer une pizza à la friteuse à air',
      subDesc:
        'Des parts froides sorties du frigo, de nouveau avec une pâte croustillante et un fromage fondant. Le réglage doux, pourquoi plus de chaleur aggrave les choses et ce qui change pour une pâte épaisse.',
      cardDesc: 'Une chaleur modérée laisse la pâte rattraper le fromage.',
      sizeLabels: { thin: 'Part à pâte fine', medium: 'Part classique', thick: 'Part à pâte épaisse ou deep-dish' },
      failureHeading: 'Pourquoi la pâte reste molle pendant que le fromage brûle',
      failureBody:
        'Une part sortie du frigo est froide de haut en bas, et dans une friteuse à air la chaleur arrive par le dessus. Le fromage et la garniture sont pile dans ce flux : ils fondent, rendent leur huile puis deviennent caoutchouteux, pendant que la pâte en dessous reste froide et un peu humide après une nuit dans la boîte. Monter la température ne fait qu’agrandir cet écart. La solution est une température modérée et un temps court, pour que la chaleur descende à travers la part et chasse l’humidité de la pâte avant que le dessus ne cuise trop. Posez les parts directement dans le panier, sans papier aluminium, pour que l’air passe dessous, et ne les empilez jamais : une part posée sur une autre la fait cuire à la vapeur.',
      workedExampleHeading: 'Exemple concret : deux parts classiques',
      workedExampleTemplate:
        'Deux parts d’une pizza à emporter classique, sorties du frigo. Préchauffez {PREHEAT} minutes, posez-les côte à côte dans le panier et réchauffez à {AF_F}°F ({AF_C}°C) pendant {MEDIUM_MIN} minutes. Une part à pâte fine est prête en {THIN_MIN} minutes environ, et une part à pâte épaisse demande environ {THICK_MIN}, car la pâte épaisse met plus longtemps à chauffer. Pour réchauffer une plaque entière dans un four traditionnel, comptez {OVEN_F}°F ({OVEN_C}°C) pendant environ {OVEN_MIN} minutes.',
      donenessHeading: 'Comment savoir qu’elle est prête',
      donenessBody:
        'Soulevez une part avec une pince : elle doit rester droite sans que la pointe retombe, et le dessous doit paraître sec et légèrement grillé. Le fromage doit être fondu et brillant, et commencer à bouillonner sur les bords. Si le fromage dore par endroits alors que la pâte plie encore, le réglage était trop chaud ou la part trop épaisse pour la durée.',
      prepHeading: 'Avant de l’enfourner',
      prepBody:
        'Sortez les parts de la boîte quelques minutes plus tôt pour casser le plus gros du froid. Retirez les garnitures fraîches comme la roquette ou le basilic et remettez-les après. Pour une part très sèche, quelques gouttes d’eau dans le panier, à côté et non dessus, gardent le fromage moelleux.',
      faqs: [
        {
          q: 'Combien de temps pour réchauffer une pizza à la friteuse à air ?',
          a: 'Environ {MIN} minutes à {AF_F}°F ({AF_C}°C) pour une part classique. La pâte fine demande environ {THIN_MIN} minutes et la pâte épaisse environ {THICK_MIN}.',
        },
        {
          q: 'Pourquoi ne pas réchauffer la pizza plus chaud ?',
          a: 'La chaleur vient du dessus : un réglage plus chaud cuit trop le fromage avant que la pâte froide n’ait chauffé et séché.',
        },
        {
          q: 'Faut-il mettre du papier aluminium ou du papier cuisson sous la part ?',
          a: 'Non. L’air doit atteindre le dessous pour le rendre croustillant. Utilisez une feuille seulement pour des parts très fromagées qui coulent, plus petite que la part.',
        },
        {
          q: 'Est-ce la même chose que cuire une pizza surgelée ?',
          a: 'Non. Une pizza surgelée est crue dessus et congelée à cœur, elle demande donc un autre réglage ; celui-ci ne fait que réchauffer et recroustiller une part déjà cuite.',
        },
        {
          q: 'Comment réchauffer une pizza au four ?',
          a: 'Posez les parts sur une plaque à {OVEN_F}°F ({OVEN_C}°C) pendant environ {OVEN_MIN} minutes, ou sur une plaque préchauffée pour une pâte plus croustillante.',
        },
      ],
    },
    'reheat-fries': {
      label: 'Restes de frites',
      metaTitle: 'Réchauffer des frites à la friteuse à air : croustillantes',
      metaDescription:
        'Réchauffez des restes de frites à la friteuse à air : {AF_F}°F ({AF_C}°C) pendant {MIN} minutes, en secouant une fois. Pourquoi les frites de la veille deviennent caoutchouteuses et la méthode au four.',
      metaKeywords: 'réchauffer frites friteuse à air, comment réchauffer des frites air fryer, restes de frites friteuse sans huile, réchauffer frites mcdo',
      heading: 'Réchauffer des frites à la friteuse à air',
      subDesc:
        'Des frites de la veille, à emporter ou maison, de nouveau croustillantes en quelques minutes. Pourquoi elles deviennent caoutchouteuses au frigo, et le réchauffage court et chaud qui en sauve la plupart.',
      cardDesc: 'Court et chaud, avec un peu d’huile, en une couche.',
      sizeLabels: { small: 'Une petite poignée', medium: 'Une portion à emporter', large: 'Une grande portion ou familiale' },
      failureHeading: 'Pourquoi les frites de la veille deviennent caoutchouteuses',
      failureBody:
        'Une frite fraîche est croustillante parce que sa surface est sèche et son cœur fait d’amidon cuit et moelleux. Au frigo, cet amidon recristallise lentement et rejette de l’eau, qui imbibe la croûte de l’intérieur. Le lendemain, l’extérieur est mou et le cœur est devenu dense et élastique. Un réchauffage long et doux aggrave les choses : il dessèche l’intérieur jusqu’au carton avant que la surface ne croustille. Ce qui marche, c’est l’inverse : un coup d’air chaud bref qui sèche et frit la surface vite, avec une très fine couche d’huile pour aider, pendant que l’intérieur se contente de chauffer. Les frites fines se rattrapent le mieux ; les grosses frites ne redeviennent jamais tout à fait comme neuves.',
      workedExampleHeading: 'Exemple concret : une portion à emporter',
      workedExampleTemplate:
        'Une portion de frites restantes sortie du frigo, mélangée avec une demi-cuillère à café d’huile. Préchauffez {PREHEAT} minutes, étalez-les en une seule couche et réchauffez à {AF_F}°F ({AF_C}°C) pendant {MEDIUM_MIN} minutes, en secouant une fois à mi-temps. Une petite poignée est prête en {SMALL_MIN} minutes environ et une grande portion, en une seule couche, en {LARGE_MIN} environ. Sur une plaque dans un four traditionnel, les mêmes frites demandent {OVEN_F}°F ({OVEN_C}°C) pendant environ {OVEN_MIN} minutes.',
      donenessHeading: 'Comment savoir qu’elles sont prêtes',
      donenessBody:
        'Prenez-en une : elle doit tenir droite et sonner croustillante quand on la tapote sur le panier. Cassez-la : l’intérieur doit être chaud, pas tiède. Des frites qui se brisent, paraissent creuses ou ont un goût sec ont trop chauffé ; si elles plient encore, elles étaient entassées ou le panier n’était pas préchauffé.',
      prepHeading: 'Avant de les enfourner',
      prepBody:
        'Secouez le sel en trop et les miettes, qui brûlent. Une toute petite quantité d’huile change vraiment le résultat, car l’essentiel de l’huile de friture a été absorbé. Séparez les frites collées entre elles dans la boîte. Ne resalez qu’après le réchauffage. Des frites gardées dans un sac fermé sont plus humides que celles gardées à l’air, donnez-leur donc le temps le plus long.',
      faqs: [
        {
          q: 'Combien de temps pour réchauffer des frites à la friteuse à air ?',
          a: 'Environ {MIN} minutes à {AF_F}°F ({AF_C}°C) pour une portion, en secouant une fois. Une petite poignée demande environ {SMALL_MIN} minutes et une grande portion environ {LARGE_MIN}.',
        },
        {
          q: 'Peut-on réchauffer des frites de McDonald’s à la friteuse à air ?',
          a: 'Oui. Les frites fines de fast-food se rattrapent mieux que les grosses ; vérifiez-les une minute plus tôt, car elles passent très vite de croustillantes à sèches.',
        },
        {
          q: 'Pourquoi mes frites réchauffées sont-elles dures ?',
          a: 'Elles ont chauffé trop longtemps. Les restes de frites n’ont besoin que d’un réchauffage court et chaud ; l’intérieur a déjà perdu de l’eau et sèche vite.',
        },
        {
          q: 'Faut-il ajouter de l’huile ?',
          a: 'Un peu aide. L’essentiel de l’huile de friture a pénétré la pomme de terre pendant la nuit, une fine couche aide donc la surface à recroustiller.',
        },
        {
          q: 'Comment réchauffer des frites au four ?',
          a: 'Étalez-les sur une plaque à {OVEN_F}°F ({OVEN_C}°C) pendant environ {OVEN_MIN} minutes, en les retournant une fois. Une plaque préchauffée dore le dessous plus vite.',
        },
      ],
    },
    'reheat-fried-chicken': {
      label: 'Restes de poulet frit',
      metaTitle: 'Réchauffer du poulet frit à la friteuse à air : croustillant',
      metaDescription:
        'Réchauffez du poulet frit à la friteuse à air : {AF_F}°F ({AF_C}°C) pendant {MIN} minutes, retourné à {FLIP}, jusqu’à {INT_F}°F ({INT_C}°C). Durées pour pilons, hauts de cuisse et blancs, et la méthode au four.',
      metaKeywords: 'réchauffer poulet frit friteuse à air, combien de temps réchauffer poulet frit air fryer, restes de poulet frit friteuse sans huile, réchauffer kfc air fryer',
      heading: 'Réchauffer du poulet frit à la friteuse à air',
      subDesc:
        'Des restes de poulet frit avec os, de nouveau avec une panure croustillante et un cœur chaud. Pourquoi la panure ramollit au frigo et comment la sécher avant de l’enfourner.',
      cardDesc: 'Laissez-le dehors un moment pour sécher la croûte.',
      sizeLabels: { small: 'Pilon', medium: 'Haut de cuisse', large: 'Blanc ou gros morceau' },
      internalLine: 'Chaud à cœur à {INT_F}°F ({INT_C}°C) dans la partie la plus épaisse : la recommandation de l’USDA pour les restes',
      failureHeading: 'Pourquoi la panure ramollit au frigo',
      failureBody:
        'Le poulet frit, c’est une croûte sèche et croustillante autour d’une viande humide. Après une nuit dans une boîte fermée, l’humidité passe de la viande à la panure, et l’air froid de la boîte se condense aussi dessus. Le matin, la croûte est molle et un peu collante. Mis tel quel dans la friteuse à air, toute cette eau doit partir en vapeur avant que la panure puisse croustiller, si bien que l’extérieur est encore humide quand la zone de l’os est enfin chaude. La solution commence avant le réchauffage. Sortez les morceaux de la boîte et posez-les sur une grille pendant que la friteuse préchauffe, pour que la surface sèche et que le froid s’atténue. Ensuite, une chaleur modérée termine le travail : elle rend la croûte croustillante et amène la viande près de l’os à température au même rythme.',
      workedExampleHeading: 'Exemple concret : deux hauts de cuisse du frigo',
      workedExampleTemplate:
        'Deux hauts de cuisse de poulet frit restants, posés à découvert sur une grille pendant que la friteuse chauffe. Préchauffez {PREHEAT} minutes, posez-les peau vers le haut et réchauffez à {AF_F}°F ({AF_C}°C) pendant {MEDIUM_MIN} minutes, en les retournant à {FLIP}. Un pilon demande environ {SMALL_MIN} minutes et un gros blanc environ {LARGE_MIN}. Dans un four traditionnel, les mêmes morceaux se réchauffent à {OVEN_F}°F ({OVEN_C}°C) pendant environ {OVEN_MIN} minutes sur une grille au-dessus d’une plaque.',
      donenessHeading: 'Comment savoir qu’il est prêt',
      donenessBody:
        'Vérifiez le plus gros morceau avec un thermomètre près de l’os, sans le toucher : la recommandation de l’USDA est de {INT_F}°F ({INT_C}°C) pour les restes réchauffés. La panure doit sonner croustillante quand on la tapote et paraître sèche, avec un peu de graisse qui grésille autour. Un point froid près de l’os sous une croûte foncée signifie que la chaleur était trop forte pour la taille.',
      prepHeading: 'Avant de l’enfourner',
      prepBody:
        'Laissez les morceaux à découvert pendant le préchauffage et épongez la graisse restée au fond de la boîte. Pas besoin d’huile en plus. Réchauffez ensemble des morceaux de taille proche, ou ajoutez les petits quelques minutes plus tard.',
      faqs: [
        {
          q: 'Combien de temps pour réchauffer du poulet frit à la friteuse à air ?',
          a: 'Environ {MIN} minutes à {AF_F}°F ({AF_C}°C) pour un haut de cuisse, retourné à {FLIP}. Un pilon demande environ {SMALL_MIN} minutes et un gros blanc environ {LARGE_MIN}.',
        },
        {
          q: 'Quelle température doit atteindre le poulet réchauffé ?',
          a: '{INT_F}°F ({INT_C}°C) dans la partie la plus épaisse, la recommandation de l’USDA pour tous les restes réchauffés.',
        },
        {
          q: 'Peut-on réchauffer ainsi du poulet KFC ou d’un autre fast-food ?',
          a: 'Oui. Le poulet frit sous pression des fast-foods a une panure plus épaisse : donnez-lui le temps le plus long et vérifiez près de l’os.',
        },
        {
          q: 'Faut-il le vaporiser d’huile ?',
          a: 'Non. La panure contient encore beaucoup d’huile de friture ; en ajouter ne fait que la rendre grasse.',
        },
        {
          q: 'Comment réchauffer du poulet frit au four ?',
          a: 'Sur une grille au-dessus d’une plaque à {OVEN_F}°F ({OVEN_C}°C) pendant environ {OVEN_MIN} minutes. La grille laisse l’air passer dessous pour qu’il ne ramollisse pas.',
        },
      ],
    },
    'reheat-wings': {
      label: 'Restes d’ailes de poulet',
      metaTitle: 'Réchauffer des ailes de poulet à la friteuse à air',
      metaDescription:
        'Réchauffez des restes d’ailes de poulet à la friteuse à air : {AF_F}°F ({AF_C}°C) pendant {MIN} minutes, en secouant une fois, jusqu’à {INT_F}°F ({INT_C}°C). Comment éviter que la sauce brûle, et la méthode au four.',
      metaKeywords: 'réchauffer ailes de poulet friteuse à air, combien de temps réchauffer wings air fryer, restes d’ailes de poulet friteuse sans huile, réchauffer buffalo wings',
      heading: 'Réchauffer des ailes de poulet à la friteuse à air',
      subDesc:
        'Des restes d’ailes, en sauce ou aux épices sèches, de nouveau chaudes et croustillantes. Pourquoi la sauce brûle avant que la viande soit chaude, et l’astuce qui empêche les ailes collantes de brûler.',
      cardDesc: 'Retirez la sauce épaisse avant, remettez-en après.',
      sizeLabels: { small: 'Petites ailes, manchons et ailerons', medium: 'Ailes coupées classiques', large: 'Grosses ailes' },
      internalLine: 'Chaudes à cœur à {INT_F}°F ({INT_C}°C) près de l’os : la recommandation de l’USDA pour les restes',
      failureHeading: 'Pourquoi la sauce brûle avant que l’aile soit chaude',
      failureBody:
        'La plupart des sauces pour ailes reposent sur le sucre : miel, sucre roux, ketchup, sauce barbecue ou sauce chili douce. Le sucre commence à caraméliser à une température bien plus basse que celle qu’il faut pour chauffer une aile froide jusqu’à l’os, et dans une friteuse à air la sauce est à l’extérieur, en plein dans l’air chaud. Le glaçage fonce donc, puis devient amer et noir, alors que la viande est encore froide dedans. La sauce buffalo contient moins de sucre, mais elle se sépare et laisse une flaque de beurre. La solution : réchauffer l’aile, pas la sauce. Raclez ou essuyez le glaçage épais, réchauffez les ailes presque nature, puis enrobez-les à la fin de sauce neuve ou tiédie. Les ailes aux épices sèches peuvent y aller directement.',
      workedExampleHeading: 'Exemple concret : une boîte d’ailes à emporter',
      workedExampleTemplate:
        'Huit ailes barbecue restantes, débarrassées de la sauce la plus épaisse. Préchauffez {PREHEAT} minutes, étalez-les en une seule couche et réchauffez à {AF_F}°F ({AF_C}°C) pendant {MEDIUM_MIN} minutes, en secouant une fois. Les petits manchons et ailerons demandent environ {SMALL_MIN} minutes et les grosses ailes environ {LARGE_MIN}. Enrobez de sauce tiède et remettez une minute pour la fixer. Dans un four traditionnel, les mêmes ailes se réchauffent à {OVEN_F}°F ({OVEN_C}°C) pendant environ {OVEN_MIN} minutes.',
      donenessHeading: 'Comment savoir qu’elles sont prêtes',
      donenessBody:
        'Vérifiez le manchon le plus charnu près de l’os : la recommandation de l’USDA est de {INT_F}°F ({INT_C}°C) pour les restes réchauffés. La peau doit être croustillante et grésillante, et la sauce restante doit bouillonner, pas noircir. Des bords foncés avec un centre froid signifient qu’il restait trop de sauce.',
      prepHeading: 'Avant de les enfourner',
      prepBody:
        'Gardez la sauce restée dans la boîte pour la réchauffer à part. Essuyez les ailes collantes avec du papier absorbant ; une fine pellicule ne pose pas de problème. Séparez les ailes collées entre elles pour que l’air atteigne chaque face. Pas besoin d’huile. Des ailes en sauce depuis la veille en ont absorbé une partie par la peau : elles ne seront jamais aussi croustillantes que des ailes aux épices sèches, mais le réchauffage court et la sauce neuve s’en approchent. Réchauffez-les en une seule couche, en deux fois si besoin.',
      faqs: [
        {
          q: 'Combien de temps pour réchauffer des ailes à la friteuse à air ?',
          a: 'Environ {MIN} minutes à {AF_F}°F ({AF_C}°C) pour des ailes classiques, en secouant une fois. Les petites demandent environ {SMALL_MIN} minutes et les grosses environ {LARGE_MIN}.',
        },
        {
          q: 'Pourquoi mes ailes réchauffées brûlent-elles ?',
          a: 'Le sucre de la sauce caramélise bien avant que la viande soit chaude. Retirez d’abord la sauce épaisse et ajoutez de la sauce neuve à la fin.',
        },
        {
          q: 'Peut-on réchauffer des buffalo wings à la friteuse à air ?',
          a: 'Oui. La sauce buffalo tranche au réchauffage : réchauffez les ailes nature et enrobez-les ensuite de sauce tiède.',
        },
        {
          q: 'Quelle température doivent atteindre les ailes réchauffées ?',
          a: '{INT_F}°F ({INT_C}°C) près de l’os, la recommandation de l’USDA pour tous les restes réchauffés.',
        },
        {
          q: 'Comment réchauffer des ailes au four ?',
          a: 'Sur une grille au-dessus d’une plaque à {OVEN_F}°F ({OVEN_C}°C) pendant environ {OVEN_MIN} minutes, puis enrobez de sauce.',
        },
      ],
    },
    'reheat-steak': {
      label: 'Reste de steak',
      metaTitle: 'Réchauffer un steak à la friteuse à air : {INT_F}°F ({INT_C}°C) ou rosé',
      metaDescription:
        'Réchauffez un reste de steak à la friteuse à air à {AF_F}°F ({AF_C}°C) : environ {MIN} minutes pour atteindre les {INT_F}°F ({INT_C}°C) de l’USDA pour les restes, ou arrêtez plus tôt pour le garder saignant. Les deux, clairement.',
      metaKeywords: 'réchauffer steak friteuse à air, comment réchauffer une viande air fryer, reste de steak friteuse sans huile, réchauffer steak sans trop le cuire',
      heading: 'Réchauffer un steak à la friteuse à air',
      subDesc:
        'Un reste de steak, entier ou tranché. Le réglage bas, les deux objectifs différents de cuisson et de sécurité, et pourquoi le trancher avant donne le meilleur des deux.',
      cardDesc: 'Chaleur basse, et thermomètre dès le retournement.',
      sizeLabels: { thin: 'Steak tranché', medium: 'Steak entier, environ 2,5 cm', thick: 'Steak entier, environ 4 cm' },
      internalLine: 'Recommandation de l’USDA pour les restes : {INT_F}°F ({INT_C}°C) à cœur',
      internalAltLine:
        'Pour le garder saignant : {INT_ALT_F}–{INT_ALT_F}°F ({INT_ALT_C}–{INT_ALT_C}°C), atteint en général vers {FLIP} min. S’arrêter là, c’est votre choix.',
      failureHeading: 'Sûr ou rosé : deux objectifs qui ne se rejoignent pas',
      failureBody:
        'Un steak cuit saignant a terminé à environ {INT_ALT_F}°F ({INT_ALT_C}°C) à cœur. La recommandation de l’USDA pour réchauffer tout reste est de {INT_F}°F ({INT_C}°C), et porter le centre d’un steak à cette température le cuit bien cuit. Aucun réglage ne fait les deux, alors cette page vous donne les deux chiffres et vous laisse choisir. C’est la température basse qui rend chaque option réussie : à chaleur douce, l’extérieur ne durcit pas et ne grisaille pas pendant que le centre chauffe, si bien que le steak chauffe de façon homogène. La durée indiquée est une estimation pour qu’un steak entier atteigne {INT_C}°C, pas un chiffre testé, car l’épaisseur et la température du frigo varient. Commencez à mesurer au thermomètre au retournement et décidez d’après la lecture.',
      workedExampleHeading: 'Exemple concret : un reste de faux-filet',
      workedExampleTemplate:
        'Un faux-filet d’environ 2,5 cm de la veille, sorti du frigo. Préchauffez {PREHEAT} minutes et réchauffez à {AF_F}°F ({AF_C}°C), en le retournant à {FLIP} minutes et en mesurant le centre à ce moment-là. Pour les {INT_F}°F ({INT_C}°C) de l’USDA, comptez environ {MEDIUM_MIN} minutes au total ; un steak de 4 cm demande environ {THICK_MIN}. Un steak tranché est chaud à cœur en {THIN_MIN} minutes environ. Dans un four traditionnel, la méthode lente est {OVEN_F}°F ({OVEN_C}°C) pendant environ {OVEN_MIN} minutes sur une grille.',
      donenessHeading: 'Comment le vérifier',
      donenessBody:
        'Utilisez un thermomètre à lecture instantanée au centre même de la partie la plus épaisse. Au retournement, une lecture de {INT_ALT_F}–{INT_ALT_F}°F ({INT_ALT_C}–{INT_ALT_C}°C) signifie que le steak est chaud et encore rosé ; continuez jusqu’à {INT_F}°F ({INT_C}°C) si vous suivez la recommandation de l’USDA pour les restes. La surface doit grésiller, sans sécher ni se recroqueviller sur les bords.',
      prepHeading: 'Avant de l’enfourner',
      prepBody:
        'Laissez le steak dehors pendant que la friteuse chauffe, pour que le centre soit moins froid. Badigeonnez-le d’un peu d’huile ou de beurre pour que la surface ne sèche pas. Gardez le jus de l’assiette et versez-le dessus avant de servir.',
      faqs: [
        {
          q: 'Comment réchauffer un steak à cœur sans trop le cuire ?',
          a: 'Tranchez-le avant de le réchauffer si vous le voulez chaud à cœur sans trop le cuire. Les tranches fines atteignent {INT_F}°F ({INT_C}°C) en {THIN_MIN} minutes environ, avant de devenir grises et dures.',
        },
        {
          q: 'Quelle température doit atteindre un steak réchauffé ?',
          a: 'La recommandation de l’USDA pour les restes est de {INT_F}°F ({INT_C}°C). Beaucoup s’arrêtent à {INT_ALT_F}–{INT_ALT_F}°F ({INT_ALT_C}–{INT_ALT_C}°C) pour le garder rosé ; c’est votre choix.',
        },
        {
          q: 'La durée de cette page est-elle exacte ?',
          a: 'Non. C’est une estimation pour un steak de 2,5 cm sorti du frigo. Commencez à mesurer au thermomètre à {FLIP} minutes et fiez-vous à la lecture.',
        },
        {
          q: 'Pourquoi une température si basse ?',
          a: 'Une chaleur douce réchauffe le centre avant que l’extérieur ne sèche, et le steak garde la même couleur du bord au centre.',
        },
        {
          q: 'Comment réchauffer un steak au four ?',
          a: 'Sur une grille à {OVEN_F}°F ({OVEN_C}°C) pendant environ {OVEN_MIN} minutes, puis saisissez-le brièvement dans une poêle très chaude si vous voulez retrouver la croûte.',
        },
      ],
    },
    cookies: {
      label: 'Cookies',
      metaTitle: 'Cookies à la friteuse à air : durée, température et papier',
      metaDescription:
        'Faites des cookies à la friteuse à air : {AF_F}°F ({AF_C}°C) pendant {MIN} minutes à partir de la pâte. Pourquoi la pâte légère et le papier cuisson s’envolent avec le ventilateur, durées par taille et équivalent au four.',
      metaKeywords: 'cookies friteuse à air, cookies air fryer temps et température, cookies pépites de chocolat friteuse sans huile, cuire des cookies à la friteuse à air',
      heading: 'Cookies à la friteuse à air',
      subDesc:
        'Des cookies à la cuillère cuits quelques-uns à la fois, avec une pâte fraîche ou surgelée. Le réglage plus bas, comment garder le papier en place et quand les sortir.',
      cardDesc: 'Lestez le papier avec la pâte elle-même.',
      sizeLabels: { small: 'Petits, une cuillère à soupe rase', medium: 'Moyens, environ 2 cuillères à soupe', large: 'Grands, format boulangerie' },
      failureHeading: 'Pourquoi le papier et la pâte s’envolent avec le ventilateur',
      failureBody:
        'Le ventilateur d’une friteuse à air est puissant, et une feuille de papier cuisson posée seule ne pèse rien. Mettez le papier à préchauffer seul et il s’envole vers la résistance, où il peut roussir. Même avec de la pâte dessus, un coin nu se soulève et se replie sur les cookies. La pâte elle-même est le second souci : une pâte molle s’étale en chauffant, et l’air qui balaie le dessus le fige trop tôt, si bien que les cookies bombent et se fendent au lieu de s’étaler régulièrement. Les solutions sont simples. N’ajoutez le papier qu’avec la pâte déjà dessus, recoupez-le pour qu’aucun bord ne dépasse et laissez de l’espace entre les boules. Le réglage plus bas ralentit le dessus pour que le cookie s’étale avant de prendre.',
      workedExampleHeading: 'Exemple concret : cookies aux pépites de chocolat',
      workedExampleTemplate:
        'Une fournée de pâte à cookies aux pépites de chocolat qui indique {OVEN_F}°F ({OVEN_C}°C) pendant {OVEN_MIN} minutes au four. Dans une friteuse à air à panier, faites cuire à {AF_F}°F ({AF_C}°C) pendant {MEDIUM_MIN} minutes. Préchauffez {PREHEAT} minutes, posez quatre boules d’environ deux cuillères à soupe sur le papier recoupé et glissez-le dans le panier. Les petits cookies demandent environ {SMALL_MIN} minutes et les grands, format boulangerie, environ {LARGE_MIN}. Laissez chaque fournée raffermir sur le papier avant de la déplacer.',
      donenessHeading: 'Comment savoir qu’ils sont cuits',
      donenessBody:
        'Les bords doivent être pris et légèrement dorés, tandis que le centre paraît encore un peu mou et gonflé ; il se raffermit en refroidissant. Un cure-dent planté au milieu doit ressortir avec des miettes humides, pas de pâte crue. Des cookies brun foncé sont allés trop loin. Laissez-les sur le papier le temps qu’ils se raffermissent, puis passez-les sur une grille, où le dessous reste croustillant.',
      prepHeading: 'Avant de les enfourner',
      prepBody:
        'Mettez brièvement au frais une pâte très molle pour qu’elle garde sa forme. Découpez le papier à la taille du fond du panier, plus petit que la base, ou utilisez une feuille perforée. Faites-en quatre à six à la fois, avec de la place pour s’étaler. Les boules de pâte surgelées vont telles quelles, avec une ou deux minutes de plus.',
      faqs: [
        {
          q: 'Combien de temps cuisent les cookies à la friteuse à air ?',
          a: 'Environ {MIN} minutes à {AF_F}°F ({AF_C}°C) pour des cookies moyens. Les petits demandent environ {SMALL_MIN} minutes et les grands environ {LARGE_MIN}.',
        },
        {
          q: 'Faut-il du papier cuisson pour les cookies à la friteuse à air ?',
          a: 'Il aide à les décoller proprement, mais ne le mettez qu’avec la pâte dessus et recoupé à la bonne taille, pour que le ventilateur ne le projette pas sur la résistance.',
        },
        {
          q: 'Peut-on cuire de la pâte à cookies surgelée à la friteuse à air ?',
          a: 'Oui, directement sortie du congélateur. Ajoutez une ou deux minutes et vérifiez le centre au cure-dent.',
        },
        {
          q: 'Pourquoi mes cookies sont-ils bombés et pâles dessous ?',
          a: 'Le dessus a pris avant que la pâte ait pu s’étaler. Utilisez le réglage plus bas et aplatissez un peu les boules.',
        },
        {
          q: 'Quel est l’équivalent au four ?',
          a: '{OVEN_F}°F ({OVEN_C}°C) pendant environ {OVEN_MIN} minutes sur une plaque chemisée dans un four traditionnel.',
        },
      ],
    },
    muffins: {
      label: 'Muffins',
      metaTitle: 'Muffins à la friteuse à air : durée, température et moules',
      metaDescription:
        'Faites des muffins à la friteuse à air : {AF_F}°F ({AF_C}°C) pendant {MIN} minutes. Moules en silicone ou petit moule qui rentre, pourquoi un moule à 12 ne rentre pas et comment vérifier le centre.',
      metaKeywords: 'muffins friteuse à air, muffins air fryer temps et température, muffins myrtilles friteuse sans huile, cuire des muffins à la friteuse à air',
      heading: 'Muffins à la friteuse à air',
      subDesc:
        'Des muffins cuits par fournées dans une friteuse à air à panier. Le réglage, les moules qui rentrent et comment éviter que le dessus dore avant que le centre soit cuit.',
      cardDesc: 'Moules en silicone, et jugez le centre, pas le dessus.',
      sizeLabels: { small: 'Mini muffins', medium: 'Muffins classiques', large: 'Gros muffins ou format boulangerie' },
      failureHeading: 'Pourquoi le dessus dore pendant que le centre reste cru',
      failureBody:
        'Dans un four, un muffin chauffe de tous les côtés dans un air calme. Dans une friteuse à air, la chaleur se déverse sur le dessus : le dôme dore tôt et paraît cuit alors que le centre est encore de la pâte. La couleur est le piège : un muffin bien doré peut être cru au milieu. Le réglage plus bas proposé ici ralentit le dessus pour que l’intérieur le rattrape, et la durée suppose que vous vérifiez le centre, pas la couleur. Les muffins riches en pâte, en fruits ou en yaourt contiennent plus d’eau et demandent la durée complète. Si le dessus fonce bien avant la fin, posez une petite feuille d’aluminium sans serrer pour le reste de la cuisson, bien coincée pour que le ventilateur ne la soulève pas.',
      workedExampleHeading: 'Exemple concret : six muffins aux myrtilles',
      workedExampleTemplate:
        'Une recette de muffins aux myrtilles qui indique {OVEN_F}°F ({OVEN_C}°C) pendant {OVEN_MIN} minutes au four. Dans une friteuse à air à panier, faites cuire à {AF_F}°F ({AF_C}°C) pendant {MEDIUM_MIN} minutes. Préchauffez {PREHEAT} minutes, remplissez six moules en silicone aux deux tiers et posez-les avec de l’espace entre eux. Les mini muffins demandent environ {SMALL_MIN} minutes et les gros environ {LARGE_MIN}. Faites cuire le reste de la pâte en une deuxième fournée.',
      donenessHeading: 'Comment savoir qu’ils sont cuits',
      donenessBody:
        'Plantez un cure-dent au centre du muffin du milieu : il doit ressortir propre ou avec quelques miettes sèches, jamais avec de la pâte humide. Le dessus doit reprendre sa forme quand on appuie doucement. Ignorez la couleur, qui devance l’intérieur dans une friteuse à air. Les muffins au bord du panier cuisent plus vite que ceux du centre : testez celui du milieu et intervertissez-les à mi-cuisson si votre panier dore de façon inégale. Laissez-les reposer dans leurs moules avant de démouler.',
      prepHeading: 'Avant de les enfourner',
      prepBody:
        'Utilisez des moules en silicone, des caissettes en aluminium doublées pour qu’elles tiennent, ou un petit moule à muffins qui pose à plat au fond du panier. Un moule classique à 12 empreintes ne rentre pas dans un panier de 5 qt (environ 4,7 litres). Remplissez aux deux tiers et laissez des espaces pour que l’air circule entre les moules.',
      faqs: [
        {
          q: 'Combien de temps cuisent les muffins à la friteuse à air ?',
          a: 'Environ {MIN} minutes à {AF_F}°F ({AF_C}°C) pour des muffins classiques. Les mini demandent environ {SMALL_MIN} minutes et les gros environ {LARGE_MIN}.',
        },
        {
          q: 'Un moule à muffins rentre-t-il dans ma friteuse à air ?',
          a: 'Un moule à 12 empreintes ne rentre pas dans un panier de 5 qt. Utilisez des moules en silicone ou un petit moule à 4 ou 6 empreintes qui pose à plat au fond.',
        },
        {
          q: 'Peut-on utiliser des caissettes en papier ?',
          a: 'Seulement à l’intérieur de moules en silicone ou en aluminium. Seules, les caissettes en papier sont trop souples pour tenir la pâte et peuvent se renverser.',
        },
        {
          q: 'Pourquoi mes muffins sont-ils crus au milieu ?',
          a: 'Le dessus a doré en premier et ils sont sortis sur la couleur. Vérifiez le centre au cure-dent et baissez la chaleur si le dessus fonce tôt.',
        },
        {
          q: 'Quel est l’équivalent au four ?',
          a: '{OVEN_F}°F ({OVEN_C}°C) pendant environ {OVEN_MIN} minutes dans un moule à 12 muffins dans un four traditionnel.',
        },
      ],
    },
    brownies: {
      label: 'Brownies',
      metaTitle: 'Brownies à la friteuse à air : taille du moule, durée et température',
      metaDescription:
        'Faites un brownie à la friteuse à air : {AF_F}°F ({AF_C}°C) pendant {MIN} minutes dans un moule de 18 cm. Les moules qui rentrent dans un panier de 5 qt, comment diviser une recette de 23×23 par deux et l’équivalent au four.',
      metaKeywords: 'brownie friteuse à air, brownie air fryer temps et température, moule brownie friteuse sans huile, cuire un brownie à la friteuse à air',
      heading: 'Brownies à la friteuse à air',
      subDesc:
        'Un petit moule de brownie cuit dans une friteuse à air à panier. Le moule qui rentre, comment adapter une recette classique et comment obtenir un cœur fondant sans bords durs.',
      cardDesc: 'Un moule de 15–18 cm, et une recette de 23×23 divisée par deux.',
      sizeLabels: { small: 'Moule rond de 15 cm', medium: 'Moule carré de 18 cm', thick: 'Fournée plus haute ou très fondante' },
      failureHeading: 'Pourquoi les bords cuisent trop pendant que le centre reste humide',
      failureBody:
        'La pâte à brownie est dense et lourde, et dans un moule en métal les bords reçoivent la chaleur la plus forte, contre les parois chaudes et juste sous le ventilateur. Ils prennent et sèchent bien avant le centre, isolé par la pâte de tous côtés. Montez la chaleur pour presser le centre et vous obtenez un bord dur et une croûte qui se fend et se décolle d’un cœur cru. Le réglage plus bas laisse à la chaleur le temps d’atteindre le centre. La taille du moule compte tout autant : un panier de 5 qt mesure environ 20–22 cm de large, donc un moule de 15 ou 18 cm rentre en laissant l’air circuler autour. Une recette classique de 23×23 cm doit être divisée par deux ou cuite en deux fois ; versée plus haut dans un petit moule, elle ne prendra pas au centre.',
      workedExampleHeading: 'Exemple concret : une demi-recette de 23×23',
      workedExampleTemplate:
        'Une recette de brownie de 23×23 cm qui indique {OVEN_F}°F ({OVEN_C}°C) pendant {OVEN_MIN} minutes, divisée par deux et versée dans un moule carré chemisé de 18 cm. Préchauffez {PREHEAT} minutes et faites cuire à {AF_F}°F ({AF_C}°C) pendant {MEDIUM_MIN} minutes. Un moule rond de 15 cm demande environ {SMALL_MIN} minutes, et une fournée plus haute ou très fondante environ {THICK_MIN}. Laissez refroidir dans le moule avant de couper.',
      donenessHeading: 'Comment savoir qu’il est cuit',
      donenessBody:
        'Un cure-dent planté au centre doit ressortir avec des miettes humides, pas de pâte liquide. Le dessus doit paraître sec et un peu craquelé sur les bords, avec à peine un léger tremblement au centre. Le brownie continue de cuire dans le moule chaud : sortez-le un peu tôt. Ne le coupez qu’une fois complètement refroidi, pour des carrés nets.',
      prepHeading: 'Avant de l’enfourner',
      prepBody:
        'Chemisez le moule de papier cuisson en laissant dépasser deux côtés pour soulever le brownie. Vérifiez que le moule pose à plat avec de l’espace tout autour. Si le dessus fonce tôt, couvrez-le sans serrer d’aluminium, rentré sous le moule pour qu’il ne s’envole pas.',
      faqs: [
        {
          q: 'Combien de temps cuit un brownie à la friteuse à air ?',
          a: 'Environ {MIN} minutes à {AF_F}°F ({AF_C}°C) dans un moule carré de 18 cm. Un moule rond de 15 cm demande environ {SMALL_MIN} minutes et une fournée plus haute environ {THICK_MIN}.',
        },
        {
          q: 'Quelle taille de moule rentre dans une friteuse à air de 5 qt ?',
          a: 'Un moule rond ou carré de 15 ou 18 cm. Le panier mesure environ 20–22 cm de large, et l’air a besoin d’espace autour du moule.',
        },
        {
          q: 'Peut-on faire une recette de brownie de 23×23 à la friteuse à air ?',
          a: 'Divisez-la par deux ou cuisez-la en deux fois. Versée dans un seul petit moule, elle est trop haute pour prendre au centre.',
        },
        {
          q: 'Peut-on utiliser une préparation pour brownie en boîte ?',
          a: 'Oui. La plupart des boîtes sont prévues pour un moule de 20 ou 23 cm : utilisez la moitié de la pâte par fournée et suivez les durées indiquées ici.',
        },
        {
          q: 'Quel est l’équivalent au four ?',
          a: '{OVEN_F}°F ({OVEN_C}°C) pendant environ {OVEN_MIN} minutes pour le même moule dans un four traditionnel.',
        },
      ],
    },
    'garlic-bread': {
      label: 'Pain à l’ail',
      metaTitle: 'Pain à l’ail à la friteuse à air : frais ou surgelé',
      metaDescription:
        'Pain à l’ail à la friteuse à air : {AF_F}°F ({AF_C}°C) pendant {MIN} minutes, croustillant et doré. Tranches, demi-baguette ou pain à l’ail surgelé, et l’équivalent au four.',
      metaKeywords: 'pain à l’ail friteuse à air, pain à l’ail air fryer durée, pain à l’ail surgelé friteuse sans huile, pain à l’ail maison friteuse à air',
      heading: 'Pain à l’ail à la friteuse à air',
      subDesc:
        'Pain à l’ail maison ou du commerce, grillé et croustillant sur les bords, moelleux au milieu. Le réglage, et comment empêcher l’ail de brûler.',
      cardDesc: 'Gardez l’ail sous le beurre, pas dessus.',
      sizeLabels: { thin: 'Pain à l’ail en tranches', medium: 'Demi-baguette, face coupée vers le haut', thick: 'Tartine épaisse ou pain à l’ail surgelé' },
      failureHeading: 'Pourquoi l’ail brûle et devient amer',
      failureBody:
        'L’ail haché est petit, sec et riche en sucres, et sur le pain il se retrouve en plein dans l’air le plus chaud. Il passe de doré à brun puis à noir amer en moins d’une minute, souvent avant que le pain en dessous soit grillé. Le beurre fait partie du problème : il fond et coule de la surface, laissant l’ail à nu et sec. La solution tient à la façon de tartiner. Écrasez l’ail dans du beurre mou pour que chaque morceau soit enrobé, étalez jusqu’aux bords et pressez-le dans la mie. L’ail râpé brûle moins que l’ail haché, et l’ail en poudre ne brûle presque pas. Un réglage moyen grille le pain à cœur pendant que le dessus dore, sans foncer.',
      workedExampleHeading: 'Exemple concret : une demi-baguette',
      workedExampleTemplate:
        'Une demi-baguette ouverte dans la longueur et tartinée de beurre à l’ail. Une recette au four indiquerait {OVEN_F}°F ({OVEN_C}°C) pendant environ {OVEN_MIN} minutes. Dans une friteuse à air à panier, préchauffez {PREHEAT} minutes et faites griller face coupée vers le haut à {AF_F}°F ({AF_C}°C) pendant {MEDIUM_MIN} minutes. Les tranches seules demandent environ {THIN_MIN} minutes, et une tartine épaisse ou un pain à l’ail surgelé environ {THICK_MIN}.',
      donenessHeading: 'Comment savoir qu’il est prêt',
      donenessBody:
        'Les bords doivent être croustillants et bien dorés, et le beurre doit bouillonner dans le pain plutôt que faire une flaque dessus. Appuyez au milieu : il doit rester moelleux. Le moindre ail brun foncé signifie que la fournée suivante demande moins de temps ou plus de beurre autour de l’ail.',
      prepHeading: 'Avant de l’enfourner',
      prepBody:
        'Utilisez du beurre mou, pas fondu, pour qu’il reste là où vous l’étalez. N’ajoutez le persil ou le fromage râpé qu’à la dernière minute. Coupez les pains longs pour qu’ils rentrent dans le panier et posez les morceaux en une seule couche. Le pain de la veille convient très bien, car sa mie plus sèche absorbe le beurre au lieu de ramollir. Le pain à l’ail surgelé va directement du congélateur, sans décongeler, sinon le beurre s’échappe avant que la croûte croustille. S’il est emballé dans de l’aluminium, retirez-le pour la friteuse à air.',
      faqs: [
        {
          q: 'Combien de temps cuit le pain à l’ail à la friteuse à air ?',
          a: 'Environ {MIN} minutes à {AF_F}°F ({AF_C}°C) pour une demi-baguette. Les tranches demandent environ {THIN_MIN} minutes et les morceaux épais ou surgelés environ {THICK_MIN}.',
        },
        {
          q: 'Pain à l’ail frais ou surgelé : quelle différence ?',
          a: 'Le pain à l’ail frais a seulement besoin d’être grillé. Le surgelé va directement du congélateur et demande la durée la plus longue, pour que le centre décongèle et ramollisse avant que le dessus croustille.',
        },
        {
          q: 'Pourquoi mon ail brûle-t-il à la friteuse à air ?',
          a: 'Il est à découvert dans l’air le plus chaud. Écrasez-le dans du beurre mou et pressez-le dans le pain pour le protéger.',
        },
        {
          q: 'Peut-on ajouter du fromage ?',
          a: 'Oui, pour la dernière minute ou deux. Ajouté au début, il dore avant que le pain soit grillé.',
        },
        {
          q: 'Quel est l’équivalent au four ?',
          a: '{OVEN_F}°F ({OVEN_C}°C) pendant environ {OVEN_MIN} minutes sur une plaque dans un four traditionnel.',
        },
      ],
    },
    'corn-on-the-cob': {
      label: 'Épis de maïs',
      metaTitle: 'Épis de maïs à la friteuse à air : durée, température et taille',
      metaDescription:
        'Épis de maïs à la friteuse à air : {AF_F}°F ({AF_C}°C) pendant {MIN} minutes, retournés à {FLIP}. Grains juteux et légèrement grillés, pourquoi couper les épis longs et l’équivalent au four.',
      metaKeywords: 'épi de maïs friteuse à air, maïs grillé air fryer, combien de temps épi de maïs friteuse sans huile, maïs en épi friteuse à air',
      heading: 'Épis de maïs à la friteuse à air',
      subDesc:
        'Du maïs frais rôti jusqu’à être sucré, juteux et légèrement grillé. Le réglage, l’unique retournement et comment faire tenir des épis entiers dans un panier.',
      cardDesc: 'Coupez les épis longs et enrobez-les de beurre ou d’huile.',
      sizeLabels: { small: 'Demi-épis ou petits épis', medium: 'Épis moyens, coupés pour rentrer', large: 'Gros épis épais, coupés' },
      failureHeading: 'Pourquoi les grains se dessèchent et se rident',
      failureBody:
        'Le maïs bouilli baigne dans l’eau, il ne peut donc que devenir plus humide. Dans une friteuse à air, c’est l’inverse : l’air chaud en mouvement retire l’eau de chaque grain exposé, et un épi nu laissé trop longtemps finit ridé, caoutchouteux et pâle. Ce qui le protège, c’est une couche de matière grasse. Le beurre ou l’huile scellent les grains pour qu’ils chauffent et deviennent juteux, pendant que le gras dore par endroits et donne ce goût de grillé au barbecue. La taille compte aussi. La plupart des épis entiers sont plus longs qu’un panier de 5 qt, et un épi coincé en biais touche les parois, cuit à la vapeur aux extrémités et bloque l’air. Coupez tout épi plus long que le panier pour que les morceaux reposent à plat en une couche.',
      workedExampleHeading: 'Exemple concret : quatre épis',
      workedExampleTemplate:
        'Quatre épis moyens, épluchés, coupés en deux et badigeonnés de beurre fondu et de sel. Préchauffez {PREHEAT} minutes, posez les moitiés en une couche et faites rôtir à {AF_F}°F ({AF_C}°C) pendant {MEDIUM_MIN} minutes, en les retournant à {FLIP}. Les petits épis ou les morceaux courts demandent environ {SMALL_MIN} minutes, et les gros épis épais environ {LARGE_MIN}. Sur une plaque dans un four traditionnel, le même maïs demande {OVEN_F}°F ({OVEN_C}°C) pendant environ {OVEN_MIN} minutes.',
      donenessHeading: 'Comment savoir qu’il est cuit',
      donenessBody:
        'Les grains doivent être jaune vif, bien pleins et brillants, avec quelques points dorés. Pressez-en un avec l’ongle : il doit éclater et rendre du jus. Des grains ternes et creusés signifient que le maïs s’est desséché, faute de gras ou par excès de temps.',
      prepHeading: 'Avant de l’enfourner',
      prepBody:
        'Retirez entièrement les feuilles et les barbes. Coupez chaque épi avec un couteau lourd, en basculant la lame à travers le cœur plutôt qu’en sciant. Badigeonnez de beurre ou d’huile sur tout le tour, et assaisonnez après cuisson si vous utilisez un mélange d’épices qui brûle. Paprika fumé, piment et parmesan râpé vont très bien sur le maïs chaud avec un peu plus de beurre. Un maïs très frais et sucré demande la durée la plus courte ; les épis plus vieux et farineux de fin de saison mettent un peu plus longtemps à devenir tendres.',
      faqs: [
        {
          q: 'Combien de temps cuisent les épis de maïs à la friteuse à air ?',
          a: 'Environ {MIN} minutes à {AF_F}°F ({AF_C}°C) pour des épis moyens, retournés à {FLIP}. Les petits demandent environ {SMALL_MIN} minutes et les gros environ {LARGE_MIN}.',
        },
        {
          q: 'Faut-il couper le maïs pour qu’il rentre dans la friteuse à air ?',
          a: 'En général, oui. Coupez tout épi plus long que le panier pour qu’il repose à plat ; les épis coincés cuisent de façon inégale.',
        },
        {
          q: 'Peut-on cuire le maïs dans ses feuilles ?',
          a: 'C’est possible, mais il cuit à la vapeur au lieu de rôtir et les feuilles sèches peuvent roussir. Épluché et beurré donne le meilleur résultat.',
        },
        {
          q: 'Peut-on cuire des épis de maïs surgelés à la friteuse à air ?',
          a: 'Oui, directement surgelés. Ajoutez quelques minutes et badigeonnez de beurre à mi-cuisson, une fois la glace partie.',
        },
        {
          q: 'Quel est l’équivalent au four ?',
          a: '{OVEN_F}°F ({OVEN_C}°C) pendant environ {OVEN_MIN} minutes sur une plaque dans un four traditionnel, en les retournant une fois.',
        },
      ],
    },
    'frozen-vegetables': {
      label: 'Légumes surgelés',
      metaTitle: 'Légumes surgelés à la friteuse à air : rôtis, pas ramollis',
      metaDescription:
        'Légumes surgelés à la friteuse à air : {AF_F}°F ({AF_C}°C) pendant {MIN} minutes, en secouant {SHAKES} fois, directement du sachet. Comment les rôtir au lieu de les cuire à la vapeur, et l’équivalent de l’emballage.',
      metaKeywords: 'légumes surgelés friteuse à air, légumes surgelés air fryer, rôtir des légumes surgelés friteuse sans huile, poêlée de légumes surgelés friteuse à air',
      heading: 'Légumes surgelés à la friteuse à air',
      subDesc:
        'Légumes mélangés, petits pois, maïs ou bouquets directement sortis du congélateur, rôtis plutôt que cuits à la vapeur. Sans décongélation, et pourquoi la quantité dans le panier décide du résultat.',
      cardDesc: 'Ne les décongelez jamais : directement, un demi-panier au plus.',
      sizeLabels: { small: 'Petits pois, maïs ou mélange en dés', medium: 'Légumes mélangés', large: 'Bouquets de brocoli ou de chou-fleur' },
      failureHeading: 'Pourquoi les légumes surgelés sortent mous et détrempés',
      failureBody:
        'Les légumes surgelés sont blanchis avant d’être congelés, et les cristaux de glace qui se forment à l’intérieur font éclater beaucoup de leurs parois cellulaires. En chauffant, cette structure abîmée lâche son eau d’un coup, en plus du givre en surface. Dans un panier plein, l’eau n’a nulle part où aller : elle stagne, se change en vapeur et fait bouillir les légumes jusqu’à les rendre mous et gris avant qu’aucun ne puisse dorer. La réponse : moins de légumes et pas de décongélation. Des légumes décongelés ont déjà rendu leur eau et deviennent flasques aussitôt ; surgelés, ils gardent leur forme pendant que l’extérieur sèche. Ne remplissez pas le panier à plus de moitié, pour que la vapeur s’échappe, et les légumes rôtiront dans la chaleur sèche qui suit.',
      workedExampleHeading: 'Exemple concret : un sachet de légumes mélangés',
      workedExampleTemplate:
        'Un demi-sachet de légumes mélangés surgelés qui indique de les rôtir à {OVEN_F}°F ({OVEN_C}°C) pendant {OVEN_MIN} minutes. Dans une friteuse à air à panier, préchauffez {PREHEAT} minutes, versez-les encore surgelés avec une cuillère à soupe d’huile et faites cuire à {AF_F}°F ({AF_C}°C) pendant {MEDIUM_MIN} minutes, en secouant {SHAKES} fois. Les petits pois, le maïs et les petits mélanges en dés demandent environ {SMALL_MIN} minutes ; les gros bouquets environ {LARGE_MIN}.',
      donenessHeading: 'Comment savoir qu’ils sont cuits',
      donenessBody:
        'Le panier doit être sec, sans eau au fond, et les bords des légumes doivent présenter des points dorés. Les carottes et les bouquets doivent être tendres sous la pointe d’un couteau, sans être en purée. Une flaque sous des légumes pâles et mous signifie que le panier était trop plein.',
      prepHeading: 'Avant de les enfourner',
      prepBody:
        'Défaites les blocs gelés dans le sachet. Mélangez avec l’huile juste avant la cuisson ; elle accroche moins bien aux morceaux givrés, alors remuez de nouveau à la première secousse. Salez et épicez à la fin, car la vapeur du début emporte tout. Les sachets mêlant gros et petits morceaux cuisent de façon inégale : retirez les petits s’ils commencent à brûler, ou faites le mélange en deux fois. Les sachets de légumes déjà en sauce ou au beurre n’indiquent souvent que le micro-ondes ; la sauce brûle dans une friteuse à air, prenez donc des légumes nature.',
      faqs: [
        {
          q: 'Combien de temps cuisent les légumes surgelés à la friteuse à air ?',
          a: 'Environ {MIN} minutes à {AF_F}°F ({AF_C}°C) pour des légumes mélangés, en secouant {SHAKES} fois. Les petits morceaux demandent environ {SMALL_MIN} minutes et les gros bouquets environ {LARGE_MIN}.',
        },
        {
          q: 'Faut-il décongeler les légumes avant la friteuse à air ?',
          a: 'Non. Des légumes décongelés ont déjà rendu leur eau et deviennent flasques. Cuisez-les directement surgelés.',
        },
        {
          q: 'Pourquoi mes légumes surgelés sont-ils mous à la friteuse à air ?',
          a: 'Le panier était trop plein et leur eau les a cuits à la vapeur. Utilisez au plus un demi-panier à la fois.',
        },
        {
          q: 'Est-ce différent du brocoli frais ?',
          a: 'Oui. Les bouquets frais demandent un réglage plus court et plus doux ; les surgelés ont besoin de plus de chaleur et de temps pour éliminer d’abord la glace.',
        },
        {
          q: 'Que dit l’emballage pour le four ?',
          a: 'La plupart des sachets indiquent {OVEN_F}°F ({OVEN_C}°C) pendant environ {OVEN_MIN} minutes dans un four traditionnel.',
        },
      ],
    },

    // Holiday batch - 2026-11-17 target
    'turkey-breast': {
      label: 'Filet de dinde',
      metaTitle: 'Filet de dinde à la friteuse à air : durée, température et repos',
      metaDescription:
        'Filet de dinde avec ou sans os à la friteuse à air : {AF_F}°F ({AF_C}°C) pendant {MIN} minutes, retourné à {FLIP}, à {INT_F}°F ({INT_C}°C). Durées par taille et le repos qui finalise la cuisson.',
      metaKeywords: 'filet de dinde friteuse à air, dinde air fryer durée, filet dinde air fryer température, comment cuire filet de dinde friteuse à air',
      heading: 'Filet de dinde à la friteuse à air',
      subDesc:
        'Filet de dinde avec ou sans os, rôti jusqu’à ce que la peau soit dorée et le centre atteigne 165°F (74°C). Le réglage, le retournement et pourquoi le repos après cuisson fait partie de la température.',
      cardDesc: 'Cuisez à {INT_F}°F ({INT_C}°C), puis laissez reposer.',
      sizeLabels: { small: 'Filet sans os, 0,9–1,4 kg', medium: 'Filet avec os, 1,4–1,8 kg', large: 'Filet avec os, 1,8–2,7 kg' },
      failureHeading: 'Pourquoi le filet sèche avant que le centre ne soit sûr',
      failureBody:
        'Un filet de dinde est un muscle maigre et conique : la pointe fine cuit bien avant la pointe épaisse, et la peau de dehors reçoit tout le souffle du ventilateur. Quand la partie la plus épaisse atteint une température sûre, la pointe fine et la peau peuvent être sèches et filandreuses. Deux choses changent cela. D’abord, égaliser l’épaisseur. Un filet sans os doit être ouvert en papillon ou aplati à une hauteur constante ; un filet avec os cuit plus uniformément si on rentre les pointes d’ailes et on le ficelle pour qu’il garde une forme arrondie. Ensuite, le repos n’est pas optionnel. Cuisez à {INT_F}°F ({INT_C}°C) au cœur de la partie la plus épaisse, puis laissez reposer le filet sous du papier aluminium pendant trois minutes. Le repos répartit la chaleur des couches extérieures vers le centre pendant que les jus se réinstallent dans la viande au lieu de couler sur la planche.',
      workedExampleHeading: 'Exemple concret : un filet de dinde avec os',
      workedExampleTemplate:
        'Un filet de 1,6 kg avec os, ficelé, badigeonné d’huile, de sel et d’herbes. Préchauffez {PREHEAT} minutes, cuisez à {AF_F}°F ({AF_C}°C) pendant {MEDIUM_MIN} minutes, en le retournant à {FLIP} minutes. Un filet avec os de 2,3 kg demande environ {LARGE_MIN} minutes. Un rôti sans os de 1,4 kg demande environ {SMALL_MIN}, plus que le filet avec os plus léger, car un rôti ficelé est un cylindre plein et la chaleur a plus de chemin jusqu’au centre. Cuisez à {INT_F}°F ({INT_C}°C), puis laissez reposer trois minutes et tranchez.',
      donenessHeading: 'Comment savoir qu’il est cuit',
      donenessBody:
        'Piquez la partie la plus épaisse du filet, de côté, en évitant l’os : cuisez à {INT_F}°F ({INT_C}°C), puis laissez reposer trois minutes. Les jus doivent couler clairs en piquant le milieu, et la peau doit être bien dorée et croustillante. La dinde peut rester rose même à {INT_C}°C, une température sûre : l’USDA FSIS explique que les gaz d’un four chaud réagissent avec l’hémoglobine de la viande, la même réaction qui colore le jambon salé. Fiez-vous au thermomètre, pas à la couleur. Tranchiez contre le grain après le repos.',
      prepHeading: 'Avant de l’enfourner',
      prepBody:
        'Pour un filet sans os, ouvrez-le en papillon ou aplatissez-le à 3,5 cm d’épaisseur constante. Pour un filet avec os, rentrez les pointes d’ailes et ficelez-le avec de la ficelle de cuisine pour qu’il reste compact. Badigeonnez d’huile et un mélange sec sel-herbes va bien avec la dinde ; 30 minutes à découvert au frigo sèche la peau et l’aide à croustiller. Si le filet est trop grand pour votre panier, on peut le cuire en deux phases : commencez peau en bas pour la première moitié, puis retournez peau en haut pour finir. Les durées sont des estimations de recettes publiées, pas nos propres tests ; finissez au thermomètre.',
      faqs: [
        {
          q: 'Combien de temps cuit un filet de dinde à la friteuse à air ?',
          a: 'Environ {MIN} minutes à {AF_F}°F ({AF_C}°C) pour un filet avec os de 1,4–1,8 kg, retourné à {FLIP} minutes. Un filet avec os de 1,8–2,7 kg demande environ {LARGE_MIN} minutes et un rôti sans os de 0,9–1,4 kg environ {SMALL_MIN}. Décidez toujours par la température, pas par le temps.',
        },
        {
          q: 'À quelle température le filet de dinde doit-il arriver ?',
          a: '{INT_F}°F ({INT_C}°C) dans la partie la plus épaisse est la température sûre USDA. Cuisez à {INT_C}°C, puis laissez reposer trois minutes avant de trancher.',
        },
        {
          q: 'Faut-il retourner le filet de dinde à la friteuse à air ?',
          a: 'Oui, une fois, vers la moitié. La face du bas reçoit moins d’air direct et reste plus pâle ; le retourner donne une couleur pareille des deux côtés.',
        },
        {
          q: 'Peut-on cuire un filet de dinde surgelé à la friteuse à air ?',
          a: 'Pas avec ce réglage. Un filet surgelé a besoin d’une température plus basse et de beaucoup plus de temps pour que le centre soit sûr avant que l’extérieur ne sèche. Utilisez un mode surgelé dédié ou décongelez d’abord.',
        },
        {
          q: 'Un filet de dinde avec os rentre-t-il dans le panier de ma friteuse à air ?',
          a: 'Vérifiez avant de l’assaisonner. Le filet doit tenir à plat, avec un doigt d’espace de chaque côté, sans toucher la résistance au-dessus. S’il touche la résistance ou les parois, la peau brûle et l’air n’atteint pas le dessous ; choisissez un filet sans os ou plus petit.',
        },
      ],
    },
    'reheat-turkey': {
      label: 'Dinde restante',
      metaTitle: 'Réchauffer la dinde à la friteuse à air : tranches moelleuses, pas sèches',
      metaDescription:
        'Réchauffez la dinde restante à la friteuse à air : {AF_F}°F ({AF_C}°C) pendant {MIN} minutes, retournée à {FLIP}, chaude à {INT_F}°F ({INT_C}°C). Tranches de filet et viande foncée, le filet de bouillon et la méthode au four.',
      metaKeywords: 'réchauffer dinde friteuse à air, comment réchauffer dinde friteuse sans huile, dinde restante air fryer, réchauffer filet de dinde friteuse à air',
      heading: 'Réchauffer la dinde à la friteuse à air',
      subDesc:
        'Tranches de filet de dinde et viande foncée du frigo, remises au chaud et moelleuses. Le réglage doux, le filet de bouillon et pourquoi le papier aluminium est votre allié.',
      cardDesc: 'Un filet de bouillon et du papier aluminium gardent le filet moelleux.',
      sizeLabels: { small: 'Quelques tranches de filet', medium: 'Tranches mixtes, filet et cuisse', large: 'Une portion généreuse d’assiette' },
      internalLine: 'Chaude au cœur à {INT_F}°F ({INT_C}°C) dans la tranche la plus épaisse : guide USDA pour les restes',
      failureHeading: 'Pourquoi la dinde réchauffée devient du cuir',
      failureBody:
        'Le filet de dinde est maigre, et au frigo le peu de gras qu’il a se fige et les fibres musculaires se tendent. Mettez des tranches froides direct dans une friteuse chaude et la surface sèche en croûte serrée avant que le milieu ne s’est réchauffé, vous laissant des morceaux gris et caoutchouteux qu’aucune sauce ne rattrape. La solution : chaleur douce et humidité. Un filet de bouillon de poulet ou de dinde au fond du plat, ou un léger pinceau de beurre fondu sur les tranches, donne à l’air de quoi faire de la vapeur pour que la viande chauffe avant que la surface ne scelle. Couvrez le plat en vrac de papier aluminium la première moitié du réchauffage, puis ôtez-le pour que les bords colorent. La viande foncée (cuisses, pilons) pardonne plus : son gras la garde moelleuse, et elle n’a besoin que d’atteindre le bas de la plage de température.',
      workedExampleHeading: 'Exemple concret : une assiette mixte de restes',
      workedExampleTemplate:
        'Deux tasses de dinde en tranches, mélange filet et cuisse, étalées dans un plat avec deux cuillères de bouillon tiède. Couvrez en vrac de papier aluminium et réchauffez à {AF_F}°F ({AF_C}°C) pendant {MEDIUM_MIN} minutes, en retournant les morceaux à {FLIP} minutes. Une petite assiette de tranches de filet demande environ {SMALL_MIN} minutes ; une grande portion mixte environ {LARGE_MIN}. Au four traditionnel la même assiette se réchauffe à {OVEN_F}°F ({OVEN_C}°C) pendant environ {OVEN_MIN} minutes, couverte la première moitié.',
      donenessHeading: 'Comment savoir qu’elle est prête',
      donenessBody:
        'Vérifiez une tranche de filet au thermomètre : le guide USDA dit {INT_F}°F ({INT_C}°C) pour les restes réchauffés. Les tranches doivent fumer quand on lève le papier, et la surface doit paraître brillante, pas sèche et mate. Une tranche de filet qui semble ferme et élastique a trop cuit.',
      prepHeading: 'Avant de l’enfourner',
      prepBody:
        'Sortez la dinde du frigo quelques minutes avant pour ôter le pire du froid. Séparez filet et viande foncée si vous pouvez, car elles finissent à des moments différents. Une saucière chaude à côté veut dire que vous servez les tranches dès qu’elles sont chaudes. Les durées sont des estimations de recettes publiées, pas nos propres tests ; finissez au thermomètre.',
      faqs: [
        {
          q: 'Combien de temps pour réchauffer la dinde à la friteuse à air ?',
          a: 'Environ {MIN} minutes à {AF_F}°F ({AF_C}°C) pour des tranches mixtes, retournées à {FLIP} minutes. Quelques tranches de filet demandent environ {SMALL_MIN} minutes et une grande portion mixte environ {LARGE_MIN}.',
        },
        {
          q: 'À quelle température la dinde réchauffée doit-elle arriver ?',
          a: '{INT_F}°F ({INT_C}°C) pour les tranches de filet, qui est le guide USDA pour les restes.',
        },
        {
          q: 'Pourquoi mon filet de dinde réchauffé sèche ?',
          a: 'La chaleur était trop forte ou les tranches n’avaient pas d’humidité. Un filet de bouillon et du papier aluminium la première moitié évitent que la surface ne scelle avant que le centre ne chauffe.',
        },
        {
          q: 'Peut-on réchauffer un filet de dinde entier ainsi ?',
          a: 'Oui, mais cela prend plus longtemps. Utilisez plutôt le préréglage filet de dinde, conçu pour cuire du cru et incluant le repos. Cette page est pour des restes déjà cuits.',
        },
        {
          q: 'Comment réchauffer la dinde au four ?',
          a: 'Dans un plat couvert avec bouillon à {OVEN_F}°F ({OVEN_C}°C) pendant environ {OVEN_MIN} minutes, en découvrant les dernières minutes si vous voulez de la couleur sur les bords.',
        },
      ],
    },
    'stuffing': {
      label: 'Farce (stuffing)',
      metaTitle: 'Farce à la friteuse à air : croûte croustillante, cœur chaud',
      metaDescription:
        'Faites cuire la farce à la friteuse à air : {AF_F}°F ({AF_C}°C) pendant {MIN} minutes, à {INT_F}°F ({INT_C}°C) au cœur. Cuit dans un plat, pas en vrac dans le panier, durées par taille et équivalent au four.',
      metaKeywords: 'farce friteuse à air, stuffing air fryer durée, comment cuire farce friteuse à air, dressing air fryer',
      heading: 'Farce à la friteuse à air',
      subDesc:
        'Farce à base de pain cuite dans un plat qui rentre dans le panier. Le réglage, pourquoi le cœur doit atteindre 165°F (74°C) et comment obtenir une croûte croustillante avant que le cœur ne passe.',
      cardDesc: 'Cuite dans un plat, pas en vrac : cœur à 165°F (74°C).',
      sizeLabels: { small: 'Petit plat, 13×13 cm', medium: 'Plat standard, 18×13 cm', large: 'Grand plat, 23×18 cm' },
      failureHeading: 'Pourquoi la croûte brûle avant que le cœur ne soit chaud',
      failureBody:
        'La farce est une couche épaisse et humide de pain, bouillon, légumes et gras. Dans une friteuse à air, la chaleur tape la partie exposée du dessus, donc la croûte dore puis brûle pendant que le cœur est encore du pain froid et humide. Le piège est de regarder la croûte et de croire que le plat est cuit. La seule preuve fiable est le cœur : une farce avec œuf ou légumes crus (oignon, céleri) doit atteindre {INT_F}°F ({INT_C}°C) pour être sûre, et cela prend son temps. Les solutions sont dans le plat et la température. Utilisez un plat peu profond pour que la chaleur ait moins de chemin, et le réglage plus bas ici pour que la croûte dore au même rythme que le cœur chauffe. Si la croûte est foncée avant que le cœur ne soit cuit, couvrez le plat de papier aluminium pour le reste de la cuisson.',
      workedExampleHeading: 'Exemple concret : un plat standard de farce à la saucisse',
      workedExampleTemplate:
        'Un plat de 18×13 cm de farce de pain avec saucisse, oignon, céleri et bouillon, mélangé juste assez pour être humide. Préchauffez {PREHEAT} minutes, cuisez à {AF_F}°F ({AF_C}°C) pendant {MEDIUM_MIN} minutes. Un petit plat de 13×13 cm demande environ {SMALL_MIN} minutes et un grand de 23×18 cm environ {LARGE_MIN}. Vérifiez le cœur au thermomètre ; il doit marquer {INT_F}°F ({INT_C}°C). Au four traditionnel le même plat demande {OVEN_F}°F ({OVEN_C}°C) pendant environ {OVEN_MIN} minutes.',
      donenessHeading: 'Comment savoir qu’elle est cuite',
      donenessBody:
        'Plantez un thermomètre au cœur même du plat : {INT_F}°F ({INT_C}°C) est la température sûre pour toute farce avec œuf, légumes crus ou viande. La croûte doit être dorée et croustillante, les bords se décollant légèrement du plat. Si la croûte est foncée et le cœur en dessous de 165°F (74°C), couvrez de papier aluminium et donnez trois minutes de plus.',
      prepHeading: 'Avant de l’enfourner',
      prepBody:
        'Utilisez un plat en métal ou céramique qui rentre dans le panier avec de l’espace autour ; ne cuisez pas la farce en vrac dans le panier — les miettes volent au ventilateur et la couche du bas brûle. Mélangez la farce juste assez pour qu’elle soit humide ; un mélange plus humide cuit plus vite et reste plus moelleux, un plus sec a besoin de la durée longue. Mettez des noisettes de beurre sur le dessus pour une meilleure croûte. Les durées sont des estimations de recettes publiées, pas nos propres tests ; finissez au thermomètre.',
      faqs: [
        {
          q: 'Combien de temps la farce met-elle à la friteuse à air ?',
          a: 'Environ {MIN} minutes à {AF_F}°F ({AF_C}°C) pour un plat standard de 18×13 cm. Un petit plat demande environ {SMALL_MIN} minutes et un grand environ {LARGE_MIN}. Vérifiez toujours le cœur au thermomètre.',
        },
        {
          q: 'À quelle température la farce doit-elle arriver ?',
          a: '{INT_F}°F ({INT_C}°C) au cœur. C’est la température sûre USDA pour farce avec œuf ou ingrédients crus.',
        },
        {
          q: 'Peut-on cuire la farce en vrac dans le panier ?',
          a: 'Non. Les miettes volent à l’élément et la couche du bas brûle. Utilisez un plat peu profond qui rentre.',
        },
        {
          q: 'Que faire si la croûte brûle et le cœur n’est pas chaud ?',
          a: 'Couvrez le plat en vrac de papier aluminium et continuez la cuisson. Le réglage plus bas ici est pensé pour freiner la croûte, mais chaque friteuse tourne un peu différemment.',
        },
        {
          q: 'Quel est l’équivalent au four ?',
          a: '{OVEN_F}°F ({OVEN_C}°C) pendant environ {OVEN_MIN} minutes dans un four traditionnel, ou {FAN_F}°F ({FAN_C}°C) pendant {FAN_MIN} minutes dans un four à chaleur tournante.',
        },
      ],
    },
    'dinner-rolls': {
      label: 'Petits pains à dîner',
      metaTitle: 'Réchauffer des petits pains à la friteuse à air : chauds, pas brûlés',
      metaDescription:
        'Réchauffez des petits pains à la friteuse à air : {AF_F}°F ({AF_C}°C) pendant {MIN} minutes. Pains précuits et pains de boulangerie, couverts de papier aluminium pour que la croûte ne brûle pas avant que le cœur ne chauffe.',
      metaKeywords: 'réchauffer petits pains friteuse à air, petits pains air fryer réchauffer, pains précuits friteuse sans huile, réchauffer pains boulangerie friteuse à air',
      heading: 'Réchauffer des petits pains à la friteuse à air',
      subDesc:
        'Pains précuits, pains de boulangerie ou pains précuits du frigo, réchauffés à cœur tendre et croûte légèrement colorée. Le réglage bas, la tente de papier aluminium et pourquoi plus de chaleur brûle la croûte.',
      cardDesc: 'Couvrez de papier aluminium : la croûte brûle avant que le cœur ne chauffe.',
      sizeLabels: { small: '2–3 petits pains', medium: '4–6 pains standard', large: '8–10 pains ou une demi-douzaine de gros' },
      failureHeading: 'Pourquoi la croûte brûle avant que le cœur ne soit tiède',
      failureBody:
        'Un petit pain est un dôme de pâte molle avec une croûte fine dessus. Dans une friteuse à air, la chaleur arrive d’en haut, donc la croûte — le point le plus haut — prend le coup plein et s’assombrit en minutes pendant que le cœur du pain est encore froid du frigo. Un réglage plus haut ne fait qu’élargir cet écart. La solution : température basse et tente de papier aluminium. Le papier refléchit la chaleur directe pour que la croûte chauffe au même rythme que l’intérieur, et la durée courte évite que les pains ne sèchent. Les pains précuits ne demandent qu’un coup de chaud rapide ; les pains de boulangerie du frigo ont besoin de la durée complète pour perdre leur froid.',
      workedExampleHeading: 'Exemple concret : un panier de pains précuits',
      workedExampleTemplate:
        'Six pains précuits, couverts d’une feuille volante de papier aluminium. Préchauffez {PREHEAT} minutes et chauffez à {AF_F}°F ({AF_C}°C) pendant {MEDIUM_MIN} minutes. Deux ou trois pains demandent environ {SMALL_MIN} minutes ; une demi-douzaine de gros pains de boulangerie environ {LARGE_MIN}. Au four traditionnel les mêmes pains chauffent à {OVEN_F}°F ({OVEN_C}°C) pendant environ {OVEN_MIN} minutes sur une plaque.',
      donenessHeading: 'Comment savoir qu’ils sont prêts',
      donenessBody:
        'Soulevez le papier et pressez le côté d’un pain : il doit être tiède et élastique, pas chaud et dur. La croûte doit être légèrement colorée, pas brune ni croustillante. Cassez-en un : la mie doit être moelleuse et fumante, sans centre froid et dense. Un pain qui paraît ferme et sec a trop cuit.',
      prepHeading: 'Avant de les enfourner',
      prepBody:
        'Rangez les pains en une seule couche avec un petit espace entre eux. Découpez un morceau de papier aluminium assez grand pour faire tente sur tout le groupe sans toucher les croûtes, et glissez les bords sous le fond du panier. Pas besoin d’huile ni de beurre ; un pinceau de beurre fondu va après si vous voulez une croûte brillante. Les durées sont des estimations de recettes publiées, pas nos propres tests ; finissez au thermomètre.',
      faqs: [
        {
          q: 'Combien de temps pour réchauffer des petits pains à la friteuse à air ?',
          a: 'Environ {MIN} minutes à {AF_F}°F ({AF_C}°C) pour 4–6 pains standard. Quelques pains demandent environ {SMALL_MIN} minutes et une fournée plus grosse environ {LARGE_MIN}.',
        },
        {
          q: 'Pourquoi mes pains brûlent-ils sur le dessus ?',
          a: 'La chaleur vient d’en haut et la croûte est le point le plus proche. Couvrez-les de papier aluminium pour que la croûte chauffe avec le reste du pain.',
        },
        {
          q: 'Peut-on réchauffer des pains surgelés à la friteuse à air ?',
          a: 'Oui, directement du congélateur. Ajoutez une ou deux minutes et gardez le papier la première moitié.',
        },
        {
          q: 'Et les pains à l’ail ou au fromage ?',
          a: 'Le même réglage bas convient. Le fromage dessus va à la dernière minute, sinon il brûle.',
        },
        {
          q: 'Comment réchauffer les pains au four ?',
          a: 'Sur une plaque à {OVEN_F}°F ({OVEN_C}°C) pendant environ {OVEN_MIN} minutes, couverts de papier aluminium.',
        },
      ],
    },
    'roast-potatoes': {
      label: 'Pommes de terre rôties',
      metaTitle: 'Pommes de terre rôties à la friteuse à air : croûte croustillante, cœur fondant',
      metaDescription:
        'Pommes de terre rôties style UK à la friteuse à air : {AF_F}°F ({AF_C}°C) pendant {MIN} minutes, retournées à {FLIP}. Blanchies, bords rugueux et la secousse qui les garde égales. Durées par taille et équivalent au four.',
      metaKeywords: 'pommes de terre rôties friteuse à air, roasties air fryer durée, comment faire roast potatoes friteuse à air, pommes de terre blanchies air fryer',
      heading: 'Pommes de terre rôties à la friteuse à air',
      subDesc:
        'Roasties UK : morceaux de pommes de terre blanchis aux bords rugueux, rôtis jusqu’à ce que la croûte soit dorée et le cœur fondant. Le réglage, l’unique retournement et pourquoi la surface rugueuse compte.',
      cardDesc: 'Blanchissez et rugosifiez les bords d’abord : la croûte se forme sur les bords.',
      sizeLabels: { small: 'Morceaux petits, de petites pommes de terre', medium: 'Moyens, de pommes de terre de 5–7 cm', large: 'Gros morceaux, de grosses pommes de terre en quarts' },
      failureHeading: 'Pourquoi la croûte est dure et le cœur cireux',
      failureBody:
        'Une pomme de terre rôtie n’est pas une frite. C’est un gros morceau de pomme de terre avec une croûte délibérée dehors et un cœur fondant, à la vapeur. Dans une friteuse à air, les bords sèchent et durcissent vite, et si la chaleur est trop forte la croûte devient une coquille rigide avant que l’amidon du cœur ne gélifie en fondant. Résultat : un extérieur croquant avec un noyau dense et cireux. La préparation fait le travail lourd ici. Blanchir les morceaux cinq minutes commence à gonfler l’amidon, et rugosifier les bords à la fourchette ou en secouant la poêle crée la surface irrégulière qui devient la croûte. Sans les deux étapes, la friteuse ne fait que frire l’extérieur. Le retournement à mi-cuisson égalise la couleur pour que les deux faces aient la même croûte.',
      workedExampleHeading: 'Exemple concret : un plateau de roasties pour quatre',
      workedExampleTemplate:
        'Quatre pommes de terre moyennes, chacune en quarts, blanchies cinq minutes, égouttées et secouées dans la poêle pour rugosifier les bords. Mélangez avec une cuillère à soupe d’huile et du sel. Préchauffez {PREHEAT} minutes, étalez face coupée en bas et cuisez à {AF_F}°F ({AF_C}°C) pendant {MEDIUM_MIN} minutes, en retournant à {FLIP} minutes. Les petits morceaux demandent environ {SMALL_MIN} minutes et les gros environ {LARGE_MIN}. Au four traditionnel les mêmes roasties demandent {OVEN_F}°F ({OVEN_C}°C) pendant environ {OVEN_MIN} minutes.',
      donenessHeading: 'Comment savoir qu’elles sont cuites',
      donenessBody:
        'Les bords rugueux doivent être bien dorés et croustillants, et les faces planes doivent avoir une croûte solide. Plantez un couteau au milieu d’un morceau : il doit entrer sans résistance, et l’intérieur doit paraître blanc et fondant, pas translucide ni cireux. Si l’extérieur est prêt et le cœur pas, baissez un peu la chaleur les dernières minutes au lieu de renoncer à la croûte.',
      prepHeading: 'Avant de les enfourner',
      prepBody:
        'Utilisez des pommes de terre farineuses : Maris Piper, King Edward ou russets. Coupez en morceaux égaux pour qu’ils finissent ensemble. Blanchissez dans l’eau salée cinq minutes exactement, égouttez bien et secouez la poêle pour rugosifier les bords. Mélangez avec assez d’huile pour enrober chaque morceau rugueux et salez. Ne remplissez pas le panier ; les morceaux ont besoin d’air sur toutes les faces pour croustiller. Les durées sont des estimations de recettes publiées, pas nos propres tests ; finissez au thermomètre.',
      faqs: [
        {
          q: 'Combien de temps les pommes de terre rôties mettent-elles à la friteuse à air ?',
          a: 'Environ {MIN} minutes à {AF_F}°F ({AF_C}°C) pour des morceaux moyens, retournés à {FLIP} minutes. Les petits demandent environ {SMALL_MIN} minutes et les gros environ {LARGE_MIN}.',
        },
        {
          q: 'Pourquoi blanchir et rugosifier les bords ?',
          a: 'Le blanchiment commence à gonfler l’amidon, et rugosifier les bords crée la surface qui devient la croûte. Sans les deux, la friteuse ne fait que frire l’extérieur et le cœur reste cireux.',
        },
        {
          q: 'Est-ce la même chose que pomme de terre au four ou frites ?',
          a: 'Non. La pomme de terre au four est entière et se vérifie à 205°F (96°C) dedans. Les frites sont fines et cuisent vite. Les roasties sont des gros morceaux blanchis qui ont besoin de la croûte et du cœur fondant ensemble.',
        },
        {
          q: 'Peut-on utiliser des pommes de terre à chair ferme ?',
          a: 'Elles ne deviendront pas fondantes. Les pommes de terre fermes donnent une texture plus ferme et crémeuse ; la croûte se forme mais le cœur reste dense.',
        },
        {
          q: 'Quel est l’équivalent au four ?',
          a: '{OVEN_F}°F ({OVEN_C}°C) pendant environ {OVEN_MIN} minutes dans un four traditionnel, ou {FAN_F}°F ({FAN_C}°C) pendant {FAN_MIN} minutes dans un four à chaleur tournante.',
        },
      ],
    },
    'pigs-in-blankets': {
      label: 'Chipolatas au bacon',
      metaTitle: 'Chipolatas au bacon à la friteuse à air : chipolatas enveloppées de bacon streaky',
      metaDescription:
        'Chipolatas au bacon (UK : chipolatas enveloppées de bacon streaky) à la friteuse à air : {AF_F}°F ({AF_C}°C) pendant {MIN} minutes, retournées à {FLIP}, bacon croustillant et chipolata à {INT_F}°F ({INT_C}°C). Le réglage modéré qui évite que le gras du bacon ne fume.',
      metaKeywords: 'chipolatas bacon friteuse à air, pigs in blankets air fryer durée, chipolatas bacon air fryer, combien de temps pigs in blankets friteuse à air',
      heading: 'Chipolatas au bacon à la friteuse à air',
      subDesc:
        'Pigs in blankets version UK : chipolatas enveloppées de bacon streaky, cuites jusqu’à ce que le bacon soit croustillant et la chipolata sûre à 160°F (71°C). Le réglage modéré, le retournement et la différence avec les pigs in a blanket américains.',
      cardDesc: 'Version UK : chipolatas en bacon. Chaleur modérée évite le bacon fumant.',
      sizeLabels: { small: 'Chipolatas mini, bacon fin', medium: 'Chipolatas standard, bacon normal', large: 'Saucisses épaisses ou bacon fumé' },
      failureHeading: 'Pourquoi le bacon fume et la chipolata reste froide',
      failureBody:
        'Un pig in blanket est une course entre le bacon et la chipolata. Le bacon est fin, gras et plein de sucres de la cure, donc il fond, dore et fume en minutes. La chipolata dedans est épaisse et dense, et elle a besoin de temps pour que la chaleur atteigne son centre. Mettez la friteuse fort et le bacon est brûlé et fumant avant que la chipolata n’atteigne une température sûre. Mettez-la trop douce et le bacon ne croustille jamais. Le réglage modéré ici (375°F / 190°C) est l’équilibre : le gras du bacon fond doucement au lieu de brûler, et la chipolata a le temps de monter à 160°F (71°C). Un retournement à mi-cuisson amène la face pâle du bacon dans le flux d’air pour que les deux faces croustillent pareil. La version US (saucisses type hot dog en pâte) n’est pas couverte ici : la pâte a besoin d’un autre réglage et la saucisse est déjà cuite, donc elle n’a besoin que de se réchauffer.',
      workedExampleHeading: 'Exemple concret : un plateau pour le matin de Noël',
      workedExampleTemplate:
        'Douze chipolatas standard, chacune enveloppée d’une demi-tranche de bacon streaky, pointes rentrées dessous. Préchauffez {PREHEAT} minutes, posez-les en une couche avec un petit espace entre chacune et cuisez à {AF_F}°F ({AF_C}°C) pendant {MEDIUM_MIN} minutes, en les retournant à {FLIP} minutes. Les chipolatas mini demandent environ {SMALL_MIN} minutes et les saucisses épaisses environ {LARGE_MIN}. Au four traditionnel le même plateau demande {OVEN_F}°F ({OVEN_C}°C) pendant environ {OVEN_MIN} minutes.',
      donenessHeading: 'Comment savoir qu’elles sont cuites',
      donenessBody:
        'Le bacon doit être croustillant et bien doré des deux faces, sans taches pâles et molles. La chipolata dedans doit atteindre {INT_F}°F ({INT_C}°C) au centre, mesuré avec une sonde fine à travers le bacon. Si le bacon est croustillant mais la chipolata en dessous de 160°F (71°C), baissez à 350°F (175°C) et donnez deux minutes de plus.',
      prepHeading: 'Avant de les enfourner',
      prepBody:
        'Utilisez des chipolatas (petites saucisses de porc), pas de frankfurters ni de hot dogs. Enveloppez chacune dans une demi-tranche de bacon streaky, en rentrant les pointes dessous pour qu’elles ne se défont pas. Pas besoin d’huile ; le bacon rend assez de gras. Si votre panier chauffe fort, tapissez-le de papier perforé pour attraper les gouttes et réduire la fumée. Laissez un espace d’un doigt entre les roulés pour que le bacon des côtés croustille aussi. Les durées sont des estimations de recettes publiées, pas nos propres tests ; finissez au thermomètre.',
      faqs: [
        {
          q: 'Combien de temps les pigs in blankets mettent-ils à la friteuse à air ?',
          a: 'Environ {MIN} minutes à {AF_F}°F ({AF_C}°C) pour des chipolatas standard, retournées à {FLIP} minutes. Les chipolatas mini demandent environ {SMALL_MIN} minutes et les saucisses épaisses environ {LARGE_MIN}.',
        },
        {
          q: 'Pourquoi le bacon fume-t-il à la friteuse à air ?',
          a: 'Le gras du bacon goutte dans le tiroir et brûle aux hautes températures. Cuisez à {AF_F}°F ({AF_C}°C), pas plus haut, et un filet d’eau dans le tiroir sous le panier attrape le gras.',
        },
        {
          q: 'À quelle température la chipolata doit-elle arriver ?',
          a: '{INT_F}°F ({INT_C}°C) au centre. C’est la température sûre pour une saucisse fraîche de porc.',
        },
        {
          q: 'Est-ce la même chose que les pigs in a blanket américains ?',
          a: 'Non. Les pigs in a blanket US sont des hot dogs ou saucisses enveloppés dans de la pâte (pâte feuilletée ou pâte à croissants). La pâte a besoin d’un autre réglage et le hot dog est déjà cuit, donc il n’a besoin que de se réchauffer.',
        },
        {
          q: 'Quel est l’équivalent au four ?',
          a: '{OVEN_F}°F ({OVEN_C}°C) pendant environ {OVEN_MIN} minutes dans un four traditionnel, ou {FAN_F}°F ({FAN_C}°C) pendant {FAN_MIN} minutes dans un four à chaleur tournante.',
        },
      ],
    },
    'reheat-ham': {
      label: 'Jambon restant',
      metaTitle: 'Réchauffer le jambon à la friteuse à air : glacé ou nature, sans brûler',
      metaDescription:
        'Réchauffez le jambon restant à la friteuse à air : {AF_F}°F ({AF_C}°C) pendant {MIN} minutes, retourné à {FLIP}. Jambon cuit à 140°F (60°C), restes à 165°F (74°C). Couvrez d’abord, glacez à la fin.',
      metaKeywords: 'réchauffer jambon friteuse à air, comment réchauffer jambon friteuse sans huile, jambon restant air fryer, réchauffer jambon glacé friteuse à air',
      heading: 'Réchauffer le jambon à la friteuse à air',
      subDesc:
        'Jambon totalement cuit (en spirale, avec ou sans os) et jambon restant du frigo, réchauffés sans brûler le glaçage. Le réglage bas, la couverture et les deux cibles distinctes pour jambon entier vs restes.',
      cardDesc: 'Couvrez, glacez à la fin : le sucre brûle d’abord.',
      sizeLabels: { small: '2–3 tranches', medium: '4–6 tranches', large: 'Tranches épaisses style filet' },
      internalLine: 'Jambon totalement cuit (de l’emballage) : {INT_F}°F ({INT_C}°C) pour réchauffer, puis repos',
      internalAltLine: 'Restes ou jambon réemballé : {INT_ALT_F}°F ({INT_ALT_C}°C) — guide USDA pour restes réchauffés',
      failureHeading: 'Pourquoi le glaçage brûle avant que le jambon ne soit tiède',
      failureBody:
        'La plupart des jambons viennent avec un glaçage à base de sucre (sucre brun, miel, érable, cola) qui caramélise à une température bien plus basse qu’il n’en faut pour chauffer un jambon froid. Dans une friteuse à air, le glaçage est dehors, dans l’air chaud, donc il devient foncé, puis amer et noir, pendant que la viande dedans est encore froide du frigo. La solution : séparer les deux tâches. Réchauffez le jambon couvert, pour que la chaleur douce pénètre sans que le glaçage voie le ventilateur. Puis découvrez, badigeonnez de glaçage frais ou tiède, et donnez une ou deux minutes à la même température pour qu’il prenne. Les cibles diffèrent aussi. Un jambon totalement cuit de l’emballage n’a besoin que d’atteindre {INT_F}°F ({INT_C}°C) pour être prêt à servir (USDA dit 140°F / 60°C pour jambon cuit sous vide). Le jambon restant qui a été tranché et gardé, ou un jambon de charcuterie, doit atteindre {INT_ALT_F}°F ({INT_ALT_C}°C), le guide USDA pour les restes.',
      workedExampleHeading: 'Exemple concret : un demi-jambon en spirale',
      workedExampleTemplate:
        'Un demi-jambon en spirale de 1,8 kg, quadrillé, couvert en vrac de papier aluminium. Préchauffez {PREHEAT} minutes et chauffez à {AF_F}°F ({AF_C}°C) pendant {MEDIUM_MIN} minutes, en le retournant à {FLIP} minutes. Ôtez le papier, badigeonnez de glaçage, et remettez deux minutes pour qu’il prenne. Quelques tranches demandent environ {SMALL_MIN} minutes ; un entier de 3,6 kg environ {LARGE_MIN}. Au four traditionnel le même jambon se chauffe à {OVEN_F}°F ({OVEN_C}°C) pendant environ {OVEN_MIN} minutes, couvert, puis glaçé.',
      donenessHeading: 'Comment savoir qu’il est prêt',
      donenessBody:
        'Pour un jambon cuit de l’emballage, {INT_F}°F ({INT_C}°C) dans la partie la plus épaisse, loin de l’os, est la cible. Pour des restes ou un jambon de charcuterie, {INT_ALT_F}°F ({INT_ALT_C}°C) est le guide USDA. La viande doit paraître humide et brillante, pas sèche ni grise sur les bords. Le glaçage, s’il est mis, doit bouillonner et être collant, pas noir.',
      prepHeading: 'Avant de l’enfourner',
      prepBody:
        'Sortez le jambon du frigo 20 minutes avant pour que le centre soit moins froid. S’il est en spirale, gardez-le dans son filet d’origine ou enveloppez-le de papier aluminium pour que les tranches ne s’écartent pas et ne sèchent pas. Gardez le sachet de glaçage pour le chauffer à part, ou faites le vôtre. Un filet d’eau ou de bouillon dans le paquet de papier garde l’air humide. Pas besoin d’huile ; le jambon porte son propre gras. Les durées sont des estimations de recettes publiées, pas nos propres tests ; finissez au thermomètre.',
      faqs: [
        {
          q: 'Combien de temps pour réchauffer le jambon à la friteuse à air ?',
          a: 'Environ {MIN} minutes à {AF_F}°F ({AF_C}°C) pour une portion de 1,4–1,8 kg, retourné à {FLIP} minutes. Quelques tranches demandent environ {SMALL_MIN} minutes et un entier de 3–4 kg environ {LARGE_MIN}.',
        },
        {
          q: 'À quelle température le jambon réchauffé doit-il arriver ?',
          a: 'Jambon cuit de l’emballage : {INT_F}°F ({INT_C}°C) pour réchauffer. Restes ou jambon de charcuterie : {INT_ALT_F}°F ({INT_ALT_C}°C), qui est le guide USDA pour les restes réchauffés.',
        },
        {
          q: 'Pourquoi mon glaçage de jambon brûle-t-il ?',
          a: 'Le sucre du glaçage caramélise bien avant que le jambon froid ne chauffe. Couvrez le jambon pour le réchauffage, puis découvrez, glacez et donnez une minute pour qu’il prenne.',
        },
        {
          q: 'Peut-on réchauffer un jambon en spirale sans le sécher ?',
          a: 'Oui. Gardez-le dans son filet ou enveloppez-le de papier aluminium, ajoutez un filet d’eau dedans et réchauffez couvert. Les tranches cuisent à la vapeur les unes des autres au lieu de sécher.',
        },
        {
          q: 'Comment réchauffer le jambon au four ?',
          a: 'Couvert à {OVEN_F}°F ({OVEN_C}°C) pendant environ {OVEN_MIN} minutes, puis découvrez, glacez et finissez quelques minutes.',
        },
      ],
    },
  },
};

export const presetsIndex: Dictionary['presetsIndex'] = {
  metaTitle: 'Préréglages friteuse à air : temps et température pour chaque aliment',
  metaDescription:
    'Temps et température à la friteuse à air pour le poulet, le saumon, le steak, les pommes de terre, la pâtisserie, les surgelés et les restes : chaque préréglage avec la température à cœur ou le test de cuisson, les durées par taille et l’équivalent au four.',
  metaKeywords: 'temps de cuisson air fryer, tableau temps température air fryer, préréglages air fryer',
  backLink: 'Tous les outils',
  heading: 'Préréglages d’aliments pour friteuse à air',
  intro:
    'Une page par aliment, chacune un véritable outil plutôt qu’une ligne de tableau : le réglage, quand retourner ou secouer, la température à cœur de chaque protéine, les durées par taille et l’équivalent au four dans les deux sens.',
  categories: {
    poultry: 'Volaille',
    meat: 'Viande',
    fish: 'Poissons et fruits de mer',
    veg: 'Légumes et pommes de terre',
    baked: 'Pâtisserie',
    reheat: 'Réchauffer',
    frozen: 'Surgelés',
  },
  howHeading: 'Comment ces préréglages sont établis',
  howBody:
    'Chaque préréglage part d’une friteuse à air à panier de 4 à 6 litres, préchauffée, avec l’aliment en une seule couche. Pour les préréglages de cuisson, les équivalents au four traditionnel et à chaleur tournante sont calculés par le même moteur que le convertisseur, ils concordent donc entre eux, et le convertisseur de la page est déjà réglé sur cet aliment. Les préréglages surgelés affichent à la place ce que dit l’emballage. Le réchauffage est différent : le moteur convertit des recettes de cuisson, pas des réchauffages, donc les durées de réchauffage et leurs équivalents au four sont saisis à la main, et le convertisseur de ces pages convertit des recettes au four. Chaque page commence par la façon précise dont cet aliment rate à la friteuse à air, car c’est cela qui décide du résultat plus que le chiffre sur le cadran. Pas d’e-mail, pas d’inscription, rien à installer.',
  relatedFlagshipLink: 'Convertisseur four vers friteuse à air',
  relatedChartLink: 'Tableau de conversion à imprimer',
  holidayGroupHeading: 'Cuisine de fête',
};
