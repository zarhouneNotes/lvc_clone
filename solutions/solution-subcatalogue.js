(function () {
    'use strict';

    const solutionsByPage = {
        '1-faux-plafonds.html': [
            ['9-faux-plafond-modulaire.html', 'Faux plafond modulaire', 'Des plafonds modulaires faciles à intégrer, entretenir et adapter à chaque espace intérieur.'],
            ['10-faux-plafond-continu.html', 'Faux plafond continu', 'Des plafonds continus aux finitions soignées pour des espaces élégants et confortables.'],
            ['77-faux-plafond-monolithique.html', 'Faux plafond monolithique', 'Une finition monolithique sobre et homogène pour valoriser les volumes et le confort acoustique.']
        ],
        '9-faux-plafond-modulaire.html': [
            ['31-dalles.html', 'Dalles', 'Des dalles de plafond aux finitions variées pour répondre aux exigences de vos espaces.'],
            ['32-ossatures.html', 'Ossatures', 'Des ossatures fiables pour une pose précise et durable de vos plafonds modulaires.'],
            ['33-accessoires.html', 'Accessoires', 'Les accessoires essentiels pour compléter vos systèmes et soigner chaque détail de pose.']
        ],
        '10-faux-plafond-continu.html': [
            ['34-plaques.html', 'Plaques', 'Des plaques adaptées aux besoins de performance, de finition et de résistance de vos cloisons.'],
            ['35-ossatures.html', 'Ossatures', 'Des structures robustes pour réaliser des plafonds continus stables et parfaitement alignés.'],
            ['37-accessoires.html', 'Accessoires', 'Des accessoires de montage et de finition pour compléter efficacement votre installation.'],
            ['38-enduits-et-colles.html', 'Enduits et colles', 'Des produits de collage et de finition pour obtenir des surfaces régulières et durables.'],
            ['44-isolation.html', 'Isolation', 'Des solutions isolantes pour améliorer le confort thermique et acoustique de vos espaces.'],
            ['55-trappes-de-visite.html', 'Trappes de visite', 'Des trappes discrètes pour accéder facilement aux installations intégrées dans vos plafonds.']
        ],
        '41-isolations-and-toitures.html': [
            ['54-isolations.html', 'Isolations', 'Des matériaux isolants pour améliorer le confort et les performances de vos bâtiments.'],
            ['42-etancheite.html', 'Étanchéité', 'Des membranes et systèmes d’étanchéité pour protéger durablement toitures et ouvrages.'],
            ['47-bruit-d-impact.html', 'Bruit d’impact', 'Des solutions pour limiter les bruits d’impact et améliorer le confort acoustique des sols.']
        ],
        '2-cloisons-et-contre-cloisons.html': [
            ['11-plaques.html', 'Plaques', 'Des plaques conçues pour réaliser des cloisons adaptées aux contraintes de vos projets.'],
            ['12-ossatures.html', 'Ossatures', 'Des profils robustes pour construire des cloisons stables et assurer une pose précise.'],
            ['13-accessoires.html', 'Accessoires', 'Les accessoires nécessaires pour assembler et finaliser vos systèmes de cloisonnement.'],
            ['14-enduits-et-colles.html', 'Enduits et colles', 'Des produits de collage et de finition pour des parois régulières et durables.'],
            ['45-isolations.html', 'Isolations', 'Des isolants adaptés aux cloisons pour renforcer le confort acoustique et thermique.'],
            ['15-carreaux-de-platre.html', 'Carreaux de plâtre', 'Des carreaux pratiques et résistants pour aménager et séparer vos espaces intérieurs.']
        ],
        '69-ossatures-legeres.html': [
            ['71-structure-lsf-light-steel-framing.html', 'Structure LSF (Light Steel Framing)', 'Une structure légère en acier pour des constructions précises, solides et performantes.']
        ],
        '5-faux-planchers.html': [
            ['19-dalles-planchers-techniques.html', 'Dalles planchers techniques', 'Des dalles résistantes pour composer des planchers techniques selon vos besoins.'],
            ['56-structure-planchers-techniques.html', 'Structures planchers techniques', 'Des structures réglables pour installer des planchers techniques stables et accessibles.'],
            ['57-colles-planchers-techniques.html', 'Colles planchers techniques', 'Des colles adaptées à la pose et à la finition des planchers techniques.']
        ],
        '6-revetements-de-sols-souples.html': [
            ['46-moquette.html', 'Moquette', 'Des moquettes confortables et résistantes pour aménager vos espaces professionnels.'],
            ['60-pvc-et-vinyle.html', 'PVC et vinyle', 'Des revêtements en PVC et vinyle faciles à entretenir, disponibles en finitions variées.'],
            ['48-autonivelant.html', 'Autonivelant', 'Des produits autonivelants pour préparer des supports réguliers avant la pose du revêtement.'],
            ['82-parquet.html', 'PARQUET', 'Une solution élégante et confortable, disponible dans différents décors, textures et finitions.']
        ],
        '61-traitement-de-murs-et-sols.html': [
            ['63-primaire-d-adherence.html', 'Primaire d’adhérence', 'Des primaires qui préparent les supports et renforcent l’adhérence des finitions.'],
            ['64-anti-humidite.html', 'Anti-humidité', 'Des traitements conçus pour protéger vos murs et sols contre les problèmes d’humidité.'],
            ['65-rebouchage-et-lissage.html', 'Rebouchage et lissage', 'Des enduits pour reboucher, lisser et préparer vos surfaces avant finition.'],
            ['48-autonivelant.html', 'Autonivelant', 'Des produits autonivelants pour préparer des supports réguliers avant la pose du revêtement.']
        ],
        '78-revetement-acoustique-decoratif.html': [
            ['80-panneau-en-bois.html', 'Panneau en bois', 'Des panneaux décoratifs en bois pour habiller vos espaces et améliorer leur acoustique.'],
            ['81-panneau-en-fibres-de-polyester-recyclees.html', 'Panneau en fibres de polyester recyclées', 'Des panneaux acoustiques décoratifs fabriqués à partir de fibres de polyester recyclées.'],
            ['79-plaque-perforee-acoustique.html', 'Plaque perforée acoustique', 'Des plaques perforées qui associent finition soignée et absorption acoustique.']
        ],
        '8-projection-de-mortiers.html': [
            ['24-machines-de-projection.html', 'Machines de projection', 'Des machines performantes pour projeter les mortiers avec régularité sur chantier.'],
            ['25-pieces-de-rechange.html', 'Pièces de rechange', 'Des pièces de rechange pour maintenir vos équipements de projection en service.'],
            ['26-outillages.html', 'Outillages', 'Des outils adaptés pour accompagner les travaux de projection et de finition.'],
            ['27-baguettes.html', 'Baguettes', 'Des baguettes pratiques pour réaliser des finitions précises et protéger les arêtes.'],
            ['28-mailles.html', 'Mailles', 'Des mailles de renfort pour consolider les enduits et limiter les fissurations.']
        ]
    };

    const rootSolutions = {
        '1-faux-plafonds.html': 'Faux plafonds',
        '41-isolations-and-toitures.html': 'Isolation & étanchéité',
        '2-cloisons-et-contre-cloisons.html': 'Cloisons & doublages',
        '69-ossatures-legeres.html': 'Ossatures légères',
        '5-faux-planchers.html': 'Faux planchers',
        '72-cloisons-mobiles.html': 'Cloisons mobiles',
        '6-revetements-de-sols-souples.html': 'Revêtements de sols souples',
        '73-cloisons-amovibles.html': 'Cloisons amovibles',
        '61-traitement-de-murs-et-sols.html': 'PROTECTION ET TRAITEMENT DES SURFACES',
        '74-cabines-acoustiques.html': 'Cabines acoustiques',
        '78-revetement-acoustique-decoratif.html': 'Revêtement acoustique décoratif',
        '75-cabines-sanitaires.html': 'Cabines sanitaires',
        '8-projection-de-mortiers.html': 'Projection de mortiers'
    };

    const rootSolutionIntros = {
        '5-faux-planchers.html': {
            paragraphs: [
                'Chez LVC DISTRIBUTION, nous proposons des solutions de faux planchers techniques conçues pour répondre aux exigences des bâtiments professionnels, tertiaires et industriels.'
            ],
            image: '../assets_frontend/imgs/faux-planchers-cover.jpeg',
            heroImage: '../assets_frontend/imgs/faux-planchers-cover.jpeg',
            imageAlt: 'Faux plancher technique pour un bâtiment professionnel'
        },
        '6-revetements-de-sols-souples.html': {
            paragraphs: [
                'Chez LVC DISTRIBUTION, nous proposons une gamme de revêtements de sols souples adaptés aux exigences des projets résidentiels, commerciaux, tertiaires et industriels.'
            ],
            image: 'https://i.pinimg.com/1200x/18/94/16/189416adeaad07598b02a2f6579992a3.jpg',
            imageAlt: 'Revêtement de sol souple dans un espace intérieur'
        },
        '82-parquet.html': {
            paragraphs: [
                'Le parquet est une solution de revêtement de sol qui associe élégance, confort et esthétique. Disponible dans différents décors, textures et finitions, il permet de créer des espaces chaleureux et contemporains, adaptés aussi bien aux environnements résidentiels qu’aux espaces professionnels.',
                'LVC Distribution propose différentes solutions de parquet afin de répondre aux exigences esthétiques et techniques des projets d’aménagement intérieur.'
            ],
            image: '../assets_frontend/imgs/parquet-cover.jpeg',
            heroImage: '../assets_frontend/imgs/parquet-cover.jpeg',
            imageAlt: 'Parquet dans un espace intérieur contemporain'
        },
        '61-traitement-de-murs-et-sols.html': {
            paragraphs: [
                'Chez LVC DISTRIBUTION, nous proposons une gamme de produits et de solutions destinés à la préparation, au traitement et à la protection des surfaces intérieures et extérieures.',
                'Les murs, sols, façades et ouvrages en béton sont quotidiennement exposés à différentes contraintes : humidité, infiltrations, fissuration, usure, agressions chimiques et dégradations liées aux conditions environnementales.',
                'Pour répondre à ces exigences, nous mettons à disposition des professionnels du bâtiment des solutions adaptées permettant de préserver les supports, d’améliorer leur résistance et de prolonger leur durée de vie.'
            ],
            image: '../assets_frontend/imgs/protection-traitement-surfaces-cover.jpeg',
            heroImage: '../assets_frontend/imgs/protection-traitement-surfaces-cover.jpeg',
            imageAlt: 'Protection et traitement des surfaces du bâtiment'
        },
        '8-projection-de-mortiers.html': {
            paragraphs: [
                'Chez LVC DISTRIBUTION, nous proposons une gamme de machines de projection d’enduits, d’équipements et de pièces de rechange destinés aux professionnels du bâtiment et aux entreprises spécialisées dans les travaux de finition.'
            ],
            image: '../assets_frontend/imgs/projection-mortiers-cover.jpeg',
            heroImage: '../assets_frontend/imgs/projection-mortiers-cover.jpeg',
            imageAlt: 'Machine et équipements de projection de mortiers'
        }
    };

    const currentPage = decodeURIComponent(window.location.pathname.split('/').pop());
    const subSolution = Object.keys(solutionsByPage).reduce(function (match, page) {
        if (match) {
            return match;
        }

        const child = solutionsByPage[page].find(function (solution) {
            return solution[0] === currentPage;
        });

        return child ? { page: page, name: child[1] } : null;
    }, null);
    const currentName = subSolution ? subSolution.name : rootSolutions[currentPage];

    if (!currentName) {
        return;
    }

    const header = document.querySelector('header.header_absolute');
    const pageSlider = document.querySelector('.page_slider');
    if (!header || !pageSlider) {
        throw new Error('Unable to find the solution page header or hero.');
    }
    const heroSlideImage = pageSlider.querySelector('img[src]');
    if (!heroSlideImage) {
        throw new Error('Unable to find a hero image for the solution page.');
    }

    document.body.classList.add('solution-detail-page');

    const hero = document.createElement('section');
    hero.className = 'solution-detail-hero';

    const heroImage = document.createElement('img');
    heroImage.className = 'solution-detail-hero__image';
    heroImage.src = rootSolutionIntros[currentPage] && rootSolutionIntros[currentPage].heroImage
        ? rootSolutionIntros[currentPage].heroImage
        : heroSlideImage.getAttribute('src');
    heroImage.alt = '';
    heroImage.fetchPriority = 'high';

    const heroContent = document.createElement('div');
    heroContent.className = 'solution-detail-hero__content';
    const eyebrow = document.createElement('p');
    eyebrow.className = 'solution-detail-hero__eyebrow';
    eyebrow.textContent = 'Nos solutions';
    const heroTitle = document.createElement('h1');
    heroTitle.textContent = currentName;

    heroContent.append(eyebrow, heroTitle);
    hero.append(heroImage, heroContent);
    header.after(hero);
    pageSlider.remove();

    if (currentPage === '1-faux-plafonds.html') {
        document.body.classList.add('faux-plafonds-static-page');
        return;
    }

    if (currentPage === '41-isolations-and-toitures.html') {
        document.body.classList.add('isolation-static-page');
        return;
    }

    const rootIntro = rootSolutionIntros[currentPage];
    let solutionIntro = null;
    if (rootIntro) {
        solutionIntro = document.createElement('section');
        solutionIntro.className = 'solution-image-intro';

        const introContent = document.createElement('div');
        introContent.className = 'solution-image-intro__content';
        const introEyebrow = document.createElement('p');
        introEyebrow.className = 'solution-description__eyebrow';
        introEyebrow.textContent = 'La solution';
        const introTitle = document.createElement('h2');
        introTitle.textContent = currentName;
        introContent.append(introEyebrow, introTitle);

        rootIntro.paragraphs.forEach(function (paragraph) {
            const text = document.createElement('p');
            text.textContent = paragraph;
            introContent.append(text);
        });

        const introImage = document.createElement('img');
        introImage.src = rootIntro.image;
        introImage.alt = rootIntro.imageAlt;
        introImage.loading = 'lazy';

        const visual = document.createElement('figure');
        visual.className = 'solution-image-intro__visual';
        visual.append(introImage);
        solutionIntro.append(introContent, visual);
        hero.after(solutionIntro);
    }

    if (currentPage === '82-parquet.html') {
        document.body.classList.add('parquet-detail-page');
        const details = document.createElement('section');
        details.className = 'parquet-details';
        details.id = 'parquet-details';

        const products = document.createElement('div');
        products.className = 'parquet-products';
        const productsTitle = document.createElement('h2');
        productsTitle.textContent = 'Nos solutions de parquet';
        const productGrid = document.createElement('div');
        productGrid.className = 'parquet-products__grid';

        const parquetSolutions = [
            ['Parquet stratifié', 'Une solution pratique et esthétique, proposée dans une large gamme de décors et d’aspects bois. Il convient notamment aux espaces résidentiels et à certains locaux professionnels, selon sa classe d’usage.', '../assets_frontend/imgs/parquet-stratifié.jpeg', 'Parquet stratifié dans un intérieur moderne'],
            ['Parquet vinyle (SPC / LVT)', 'Un revêtement polyvalent, disponible en lames ou en dalles. Selon le produit, il offre une bonne résistance à l’humidité, un entretien facile et des performances adaptées aux espaces à passage fréquent.', '../assets_frontend/imgs/parquet-vinyle-spc-lvt.jpeg', 'Parquet vinyle SPC ou LVT'],
            ['Parquet contrecollé', 'Un revêtement composé d’une couche supérieure en bois véritable. Il apporte un rendu naturel et authentique et s’intègre dans des projets recherchant une finition bois de qualité.', '../assets_frontend/imgs/parquet-contrecollé.jpeg', 'Parquet contrecollé en bois véritable']
        ];

        parquetSolutions.forEach(function (solution) {
            const card = document.createElement('article');
            card.className = 'parquet-product';
            const image = document.createElement('img');
            image.src = solution[2];
            image.alt = solution[3];
            image.loading = 'lazy';
            const copy = document.createElement('div');
            const title = document.createElement('h3');
            title.textContent = solution[0];
            const text = document.createElement('p');
            text.textContent = solution[1];
            copy.append(title, text);
            card.append(image, copy);
            productGrid.append(card);
        });

        products.append(productsTitle, productGrid);

        const info = document.createElement('div');
        info.className = 'parquet-info';
        const applications = document.createElement('section');
        const applicationsTitle = document.createElement('h2');
        applicationsTitle.textContent = 'Domaines d’application';
        const applicationsList = document.createElement('ul');
        ['Habitations et appartements', 'Bureaux et espaces administratifs', 'Hôtels et établissements touristiques', 'Commerces et espaces commerciaux', 'Salles de réunion et espaces professionnels'].forEach(function (item) {
            const li = document.createElement('li');
            li.textContent = item;
            applicationsList.append(li);
        });
        applications.append(applicationsTitle, applicationsList);

        const advantages = document.createElement('section');
        const advantagesTitle = document.createElement('h2');
        advantagesTitle.textContent = 'Les avantages';
        const advantagesList = document.createElement('ul');
        ['Esthétique naturelle et élégante', 'Large choix de couleurs, de motifs et de finitions', 'Confort d’utilisation au quotidien', 'Entretien simple, selon les recommandations du fabricant', 'Différentes solutions adaptées aux contraintes de chaque projet'].forEach(function (item) {
            const li = document.createElement('li');
            li.textContent = item;
            advantagesList.append(li);
        });
        advantages.append(advantagesTitle, advantagesList);
        info.append(applications, advantages);

        const cta = document.createElement('section');
        cta.className = 'parquet-cta';
        cta.setAttribute('aria-labelledby', 'parquet-cta-title');
        const ctaCopy = document.createElement('div');
        const ctaEyebrow = document.createElement('p');
        ctaEyebrow.className = 'parquet-card__eyebrow';
        ctaEyebrow.textContent = 'Choix sur mesure';
        const ctaTitle = document.createElement('h2');
        ctaTitle.id = 'parquet-cta-title';
        ctaTitle.textContent = 'Choisir le parquet adapté à votre projet';
        const ctaText = document.createElement('p');
        ctaText.textContent = 'Le choix du revêtement dépend notamment de la destination du local, de l’intensité du trafic, de l’exposition à l’humidité, du support existant et du rendu esthétique recherché. Les caractéristiques techniques doivent être vérifiées sur la fiche technique du produit sélectionné.';
        ctaCopy.append(ctaEyebrow, ctaTitle, ctaText);
        const ctaLink = document.createElement('a');
        ctaLink.className = 'parquet-cta__button';
        ctaLink.href = '../contact.html';
        ctaLink.append(document.createTextNode('Parler à un conseiller '));
        const ctaArrow = document.createElement('span');
        ctaArrow.setAttribute('aria-hidden', 'true');
        ctaArrow.textContent = '→';
        ctaLink.append(ctaArrow);
        cta.append(ctaCopy, ctaLink);

        details.append(products, info, cta);
        const detailsAnchor = solutionIntro || hero;
        detailsAnchor.after(details);
    }

    document.querySelectorAll('ul.products > li.product').forEach(function (productCard) {
        const details = productCard.querySelector('.product-card__details');
        const copyContainer = productCard.querySelector('.product-wrap .wrap-right');
        if (details && copyContainer && details.parentElement !== copyContainer) {
            copyContainer.append(details);
        }
    });

    const subSolutions = solutionsByPage[currentPage];
    const productSection = document.getElementById('list-produits');
    if (!productSection) {
        throw new Error('Unable to find the solution product catalogue.');
    }
    productSection.hidden = true;

    if (currentPage === '2-cloisons-et-contre-cloisons.html') {
        return;
    }

    if (!subSolutions) {
        return;
    }

    const productGridSection = productSection.nextElementSibling;
    if (!productGridSection || !productGridSection.querySelector('.products.columns-4')) {
        throw new Error('Unable to find the solution product catalogue.');
    }
    productGridSection.classList.add('solution-parent-product-list');

    const images = [
        '../storage/projects/October2021/2KdoafN3tu7y6eONsNBb-cropped.jpg',
        '../storage/projects/October2021/20Ka4CbIwrFFD9gzXPGT-cropped.jpg',
        '../storage/projects/October2021/62DEJqkpVwryCzrArPdf-cropped.jpg',
        '../storage/projects/October2021/3mLmTKcoutAZied6dgeZ-cropped.jpg',
        '../storage/projects/October2021/lQtYzDlj4aYk3saMrTyV-cropped.webp',
        '../storage/projects/October2021/fk0FD8AglC2uM4TP6YQw-cropped.jpg'
    ];
    const subSolutionImages = {
        '9-faux-plafond-modulaire.html': 'https://i.pinimg.com/1200x/72/39/8c/72398cc34d98c6e9fa8b6b1b8fedba9b.jpg',
        '10-faux-plafond-continu.html': 'https://i.pinimg.com/736x/97/cf/66/97cf66c5a1886a6df0dc1fa7c06c427a.jpg',
        '77-faux-plafond-monolithique.html': 'https://www.reso.fr/wp-content/uploads/2019/07/mono-acoustic-2.jpg',
        '54-isolations.html': 'https://i.pinimg.com/736x/91/bf/d5/91bfd569ed6149329457ebff490ce878.jpg',
        '42-etancheite.html': 'https://i.pinimg.com/1200x/36/fd/69/36fd69b1ade785902387255ad51f0d11.jpg',
        '34-plaques.html': 'https://i.pinimg.com/736x/04/fe/39/04fe399abd40aa7d7925ef307d95224a.jpg',
        '35-ossatures.html': 'https://www.mexisteel.com/fr/wp-content/uploads/2018/10/MAISON-AVEC-ETAGE-16.jpg',
        '37-accessoires.html': 'https://i.pinimg.com/1200x/fa/26/30/fa2630319b28e65f6c908c693fb05b34.jpg',
        '38-enduits-et-colles.html': 'https://i.pinimg.com/736x/9a/23/91/9a23914e628abd19f3e10efd873e72b4.jpg',
        '44-isolation.html': 'https://i.pinimg.com/736x/91/bf/d5/91bfd569ed6149329457ebff490ce878.jpg',
        '11-plaques.html': 'https://i.pinimg.com/736x/04/fe/39/04fe399abd40aa7d7925ef307d95224a.jpg',
        '12-ossatures.html': 'https://www.mexisteel.com/fr/wp-content/uploads/2018/10/MAISON-AVEC-ETAGE-16.jpg',
        '13-accessoires.html': 'https://i.pinimg.com/1200x/fa/26/30/fa2630319b28e65f6c908c693fb05b34.jpg',
        '14-enduits-et-colles.html': 'https://i.pinimg.com/736x/9a/23/91/9a23914e628abd19f3e10efd873e72b4.jpg',
        '45-isolations.html': 'https://i.pinimg.com/736x/91/bf/d5/91bfd569ed6149329457ebff490ce878.jpg',
        '15-carreaux-de-platre.html': 'https://i.pinimg.com/1200x/9d/69/37/9d693788139a889e71310512f9b9fa48.jpg',
        '71-structure-lsf-light-steel-framing.html': 'https://i.pinimg.com/1200x/23/44/63/234463ec8fe29cd9ba5a96021ddc83c1.jpg',
        '19-dalles-planchers-techniques.html': '../assets_frontend/imgs/dalles-planchers-techniques.jpeg',
        '56-structure-planchers-techniques.html': '../assets_frontend/imgs/structures-planchers-techniques.jpeg',
        '57-colles-planchers-techniques.html': '../assets_frontend/imgs/colles-planchers-techniques.jpeg',
        '46-moquette.html': 'https://i.pinimg.com/736x/4e/d5/c0/4ed5c0850c5dd750e657810a4e1bebc2.jpg',
        '60-pvc-et-vinyle.html': '../assets_frontend/imgs/solution-pvc-vinyle.jpeg',
        '82-parquet.html': '../assets_frontend/imgs/parquet-cover.jpeg',
        '47-bruit-d-impact.html': 'https://i.pinimg.com/1200x/47/20/d3/4720d3edf4df374c725892ed31ab388f.jpg',
        '48-autonivelant.html': 'https://i.pinimg.com/1200x/41/52/b9/4152b9bd0ecce625b9817c7e30073ec3.jpg',
        '63-primaire-d-adherence.html': '../assets_frontend/imgs/primaire-adherence.jpeg',
        '64-anti-humidite.html': 'https://i.pinimg.com/736x/6f/16/51/6f16511376bccc7e7892bf19a2e96012.jpg',
        '65-rebouchage-et-lissage.html': 'https://i.pinimg.com/1200x/10/f3/48/10f348badac29bf0808c521171a31c16.jpg',
        '80-panneau-en-bois.html': 'https://i.pinimg.com/736x/88/e4/22/88e422cb77726efd1513acb8b4cead79.jpg',
        '81-panneau-en-fibres-de-polyester-recyclees.html': 'https://i.pinimg.com/1200x/f3/8d/73/f38d73da11c11499b476e4b7979e7156.jpg',
        '79-plaque-perforee-acoustique.html': 'https://i.pinimg.com/736x/09/e7/65/09e7653d2fb8c57588549960b5e2d09e.jpg',
        '24-machines-de-projection.html': '../assets_frontend/imgs/machines-projection-mortiers.jpeg',
        '25-pieces-de-rechange.html': '../assets_frontend/imgs/pieces-rechange-projection.jpeg',
        '26-outillages.html': '../assets_frontend/imgs/outillages-projection.jpeg',
        '27-baguettes.html': '../assets_frontend/imgs/baguettes-projection.jpeg',
        '28-mailles.html': '../assets_frontend/imgs/mailles-projection.jpeg'
    };

    const catalogue = document.createElement('section');
    catalogue.className = 'solution-subcatalogue';

    const heading = document.createElement('div');
    heading.className = 'solution-subcatalogue__heading';
    const title = document.createElement('h2');
    title.textContent = 'Notre gamme de produits';
    heading.append(title);

    const grid = document.createElement('div');
    grid.className = 'solution-subcatalogue__grid';

    subSolutions.forEach(function (solution, index) {
        const [href, name, description] = solution;
        const card = document.createElement('article');
        card.className = 'solution-card';

        const imageLink = document.createElement('a');
        imageLink.className = 'solution-card__image';
        imageLink.href = href;
        const image = document.createElement('img');
        image.src = subSolutionImages[href] || images[index % images.length];
        image.alt = 'Découvrir ' + name;
        image.loading = 'lazy';
        imageLink.append(image);

        const body = document.createElement('div');
        body.className = 'solution-card__body';
        const cardTitle = document.createElement('h3');
        const titleLink = document.createElement('a');
        titleLink.href = href;
        titleLink.textContent = name;
        cardTitle.append(titleLink);

        const text = document.createElement('p');
        text.textContent = description;

        const cardLink = document.createElement('a');
        cardLink.className = 'solution-card__link';
        cardLink.href = href;
        cardLink.append(document.createTextNode('Découvrir'));
        const arrow = document.createElement('span');
        arrow.setAttribute('aria-hidden', 'true');
        arrow.textContent = '→';
        cardLink.append(arrow);

        body.append(cardTitle, text, cardLink);
        card.append(imageLink, body);
        grid.append(card);
    });

    catalogue.append(heading, grid);
    const solutionOverview = document.getElementById('solution-description');
    const catalogueAnchor = solutionOverview || solutionIntro || hero;
    if (catalogueAnchor) {
        catalogueAnchor.after(catalogue);
    } else {
        hero.after(catalogue);
    }
}());
