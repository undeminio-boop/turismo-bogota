const data = {
    es: {
        nav: {
            brand: "Bogotá Mágica",
            rutas: "Rutas",
            cultura: "Cultura",
            gastronomia: "Gastronomía",
            eventos: "Eventos",
            mapa: "Mapa",
            creditos: "Créditos"
        },
        sections: {
            rutas: {
                title: "Rutas Turísticas y Paisajísticas",
                sub1: "Senderos de los Cerros Orientales",
                sub2: "Parques Metropolitanos y Urbanos",
                exp1_1: {
                    title: "Quebrada La Vieja",
                    desc: "Sumérgete en un sendero ecológico lleno de magia, donde el sonido del agua y la espesa vegetación te desconectarán del bullicio de la ciudad.",
                    img: "https://caminatasecologicasbogota.com/wp-content/uploads/2020/09/quebraba-la-vieja-senderismo--768x461.jpg"
                },
                exp1_2: {
                    title: "Cerro de Monserrate",
                    desc: "Asciende al guardián milenario de Bogotá. Disfruta de una vista panorámica inigualable y siente la energía espiritual que rodea su imponente santuario.",
                    img: "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/2f/02/24/25/caption.jpg?w=720&h=480&s=1"
                },
                exp1_3: {
                    title: "Parque Natural Chicaque / Ruta a Guadalupe",
                    desc: "Explora bosques de niebla de ensueño. Una aventura entre nubes, flora exótica y miradores que cortan la respiración en las alturas andinas.",
                    img: "https://bogota.gov.co/sites/default/files/styles/1050px/public/field/image/Cerro%20Guadalupe-2.jpg"
                },
                exp2_1: {
                    title: "Parque Metropolitano Simón Bolívar",
                    desc: "El pulmón verde de la capital. Un vasto oasis de lagos y senderos perfectos para recargar energías y disfrutar de la naturaleza en plenitud.",
                    img: "https://bogota.gov.co/sites/default/files/styles/1050px/public/field/image/simon-bolivar.jpg"
                },
                exp2_2: {
                    title: "Jardín Botánico José Celestino Mutis",
                    desc: "Un santuario de biodiversidad. Camina entre orquídeas y palmas de cera en un entorno iluminado que parece sacado de un cuento de hadas.",
                    img: "https://cdn.colombia.com/sdi/2023/07/26/jardin-botanico-de-bogota-abre-sus-puertas-en-horario-nocturno-1171405-1.webp"
                },
                exp2_3: {
                    title: "Parque de los Novios",
                    desc: "Romance y tranquilidad se unen en este pintoresco lago. Alimenta a los patos, navega en botes o simplemente relájate bajo los árboles centenarios.",
                    img: "https://bogota.gov.co/sites/default/files/styles/1050px/public/Slider1_0.jpg"
                }
            },
            cultura: {
                title: "Experiencias Culturales e Históricas",
                sub1: "Museos Emblemáticos del Centro",
                sub2: "Arquitectura y Patrimonio Histórico",
                exp1_1: {
                    title: "Museo del Oro",
                    desc: "Descubre los secretos dorados de las civilizaciones prehispánicas en la colección de orfebrería más impresionante y mágica del mundo.",
                    img: "https://d3nmwx7scpuzgc.cloudfront.net/sites/default/files/articulos/museo_del_oro-640x400.jpg"
                },
                exp1_2: {
                    title: "Museo Botero",
                    desc: "Déjate cautivar por las formas voluminosas y el arte vibrante del maestro Fernando Botero, en una hermosa casa colonial llena de encanto.",
                    img: "https://media-cdn.tripadvisor.com/media/attractions-splice-spp-674x446/06/6f/09/54.jpg"
                },
                exp1_3: {
                    title: "Casa Museo Quinta de Bolívar",
                    desc: "Viaja en el tiempo y recorre los pasillos y jardines donde alguna vez descansó el Libertador. Un remanso de historia y paz.",
                    img: "https://www.quintadebolivar.gov.co/PublishingImages/Fachada%201.jpg"
                },
                exp2_1: {
                    title: "La Candelaria",
                    desc: "Piérdete por callejones empedrados rodeados de coloridas fachadas coloniales, donde cada esquina cuenta una leyenda fascinante de la vieja Bogotá.",
                    img: "https://bogota.gov.co/sites/default/files/styles/1050px/public/2025-02/la_candelaria-1.jpg"
                },
                exp2_2: {
                    title: "Plaza de Bolívar y Catedral Primada",
                    desc: "El corazón político e histórico del país. Admira la majestuosidad de la Catedral y la imponente presencia de las edificaciones republicanas.",
                    img: "https://cdn-italiani-media.italiani.it/site-bogota/sites/107/2021/11/Plaza-de-Bolivar-1000x600.jpg"
                },
                exp2_3: {
                    title: "Teatro Colón",
                    desc: "Una joya arquitectónica de estilo neoclásico. Su interior profusamente decorado te transportará a una noche de gala en el siglo XIX.",
                    img: "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/0c/3c/aa/40/photo1jpg.jpg?w=700&h=400&s=1"
                }
            },
            gastronomia: {
                title: "Gastronomía Tradicional Bogotana",
                sub1: "Platos Típicos y Caldos Andinos",
                sub2: "Plazas de Mercado Emblemáticas",
                exp1_1: {
                    title: "Ajiaco Santafereño",
                    desc: "El alma de Bogotá en un plato. Una sopa espesa y reconfortante con tres tipos de papa, guasca y pollo, perfecta para los días fríos.",
                    img: "https://www.recetasnestle.com.co/sites/default/files/styles/recipe_detail_mobile/public/srh_recipes/f78cf6630b31638994b09b3b470b085c.webp?itok=ZyTkBWq_"
                },
                exp1_2: {
                    title: "Chocolate Santafereño con Almojábana",
                    desc: "Una tradición dulce y salada. Sumérgete en el ritual de remojar queso en el chocolate caliente, acompañado de una suave almojábana recién horneada.",
                    img: "https://cdn-images-cr.sindyk.com/SS6tlfTfgYRTA9zpy7UGzoilzdHedBo6URF-y9NVeUg/rs:fit/w:420/h:0/aHR0cHM6Ly9vY2Np/ZGVudGUuY28vd3At/Y29udGVudC91cGxv/YWRzLzIwMjMvMDUv/YWxtb2phYmFuYS1j/aG9jb2xhdGUtYnVu/ZWxvcy5qcGc.webp?v=1"
                },
                exp1_3: {
                    title: "Sancochos de Gallina y Fritanga",
                    desc: "Una explosión de sabores campesinos. Abundante, rústico y delicioso, un verdadero festín para compartir en familia y amigos.",
                    img: "https://www.infobae.com/resizer/v2/R4VENSPXO5DZBJ7M5CNWTKEAJQ.jpg?auth=e17bf2694a3eaf395d58a160b09cac133ff395e55f3e48295ed3c66173c5af23&smart=true&width=420&height=235&quality=85"
                },
                exp2_1: {
                    title: "Plaza de Paloquemao",
                    desc: "Un laberinto de colores y aromas. Descubre la mayor variedad de flores, frutas exóticas y hierbas en este mercado vibrante y auténtico.",
                    img: "https://radionacional-v3.s3.amazonaws.com/s3fs-public/styles/rnal_16_9_768/public/node/article/field_image/Plaza.jpg.webp?itok=Oq087zBA"
                },
                exp2_2: {
                    title: "Plaza de La Perseverancia",
                    desc: "El paraíso de la cocina popular. Famosa por sus cocineras tradicionales que preparan los mejores platos ancestrales con amor y sazón inigualable.",
                    img: "https://bogota.gov.co/sites/default/files/styles/1050px/public/2022-04/plaza-de-mercado-la-perseverancia.jpg"
                },
                exp2_3: {
                    title: "Mercado de las Flores",
                    desc: "Un espectáculo visual deslumbrante. Miles de flores colombianas de todos los matices y perfumes se concentran aquí creando un paisaje etéreo.",
                    img: "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/06/ad/73/b2/mercado-de-flores.jpg?w=800&h=-1&s=1"
                }
            },
            eventos: {
                title: "Eventos Comunitarios, Arte Urbano y Ferias",
                sub1: "Festivales al Parque",
                sub2: "Galerías a Cielo Abierto y Arte Urbano",
                exp1_1: {
                    title: "Rock al Parque",
                    desc: "Siente la vibración del festival gratuito más grande de Latinoamérica. Música estridente, mosh pits y una energía colectiva electrizante.",
                    img: "https://www.culturarecreacionydeporte.gov.co/sites/default/files/styles/1300/public/noticias/imagen/2024-10/rap_prensa_nueva_cinemateca_idartes_juan_santacruz_11_1_0.jpeg?itok=mNO2aZGb"
                },
                exp1_2: {
                    title: "Salsa al Parque",
                    desc: "El ritmo se apodera de la ciudad. Baila bajo las estrellas al compás de las mejores orquestas nacionales e internacionales en una gran fiesta urbana.",
                    img: "https://radionacional-v3.s3.amazonaws.com/s3fs-public/styles/rnal_16_9_768/public/node/article/field_image/Salsa%20al%20parque.png.webp?itok=L_Kb0HEN"
                },
                exp1_3: {
                    title: "Jazz al Parque",
                    desc: "Tardes melancólicas y mágicas llenas de improvisación. Relájate sobre el césped mientras las notas del saxofón flotan en el frío aire bogotano.",
                    img: "https://imagenes2.eltiempo.com/files/image_834_372/uploads/2023/09/04/64f638a588b62.png"
                },
                exp2_1: {
                    title: "Ruta de Graffitis en el Centro",
                    desc: "Los muros grises cobran vida. Camina por La Candelaria y maravíllate con los impresionantes murales que cuentan historias de resistencia y cultura.",
                    img: "https://assets.turismocity.com/cdn-cgi/image/format=auto,width=500,height=440,fit=cover/Arte-urbano-en-Colombia.jpeg"
                },
                exp2_2: {
                    title: "Corredor Cultural Eje Ambiental",
                    desc: "Un paseo poético a lo largo del canal de agua que atraviesa el centro, bordeado de palmas, cuenteros, artesanos y la vibrante vida universitaria.",
                    img: "https://elturismoencolombia.com/wp-content/uploads/2023/06/Avenida-Jimenez-de-Bogota-Colombia-768x462.jpg"
                },
                exp2_3: {
                    title: "Ferias de Emprendimiento y Mercado de Pulgas",
                    desc: "Encuentra tesoros vintage, antigüedades y diseño independiente en mercados como Usaquén, llenos de bohemia, música y encanto dominical.",
                    img: "https://d2yoo3qu6vrk5d.cloudfront.net/pulzo-lite/images-resized/PP2942721A-h-o.webp"
                }
            },
            creditos: {
                title: "Créditos y Bibliografía",
                author: "Autor: Fausto Rosario Espitia (Estudiante de Ingeniería - UNAD).",
                bibTitle: "Referencias Bibliográficas"
            }
        }
    },
    en: {
        nav: {
            brand: "Magical Bogotá",
            rutas: "Routes",
            cultura: "Culture",
            gastronomia: "Gastronomy",
            eventos: "Events",
            mapa: "Map",
            creditos: "Credits"
        },
        sections: {
            rutas: {
                title: "Touristic and Scenic Routes",
                sub1: "Eastern Hills Trails",
                sub2: "Metropolitan and Urban Parks",
                exp1_1: {
                    title: "Quebrada La Vieja",
                    desc: "Immerse yourself in a magical ecological trail, where the sound of water and dense vegetation will disconnect you from the city's hustle.",
                    img: "https://caminatasecologicasbogota.com/wp-content/uploads/2020/09/quebraba-la-vieja-senderismo--768x461.jpg"
                },
                exp1_2: {
                    title: "Monserrate Hill",
                    desc: "Ascend to Bogotá's millennial guardian. Enjoy an unparalleled panoramic view and feel the spiritual energy surrounding its imposing sanctuary.",
                    img: "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/2f/02/24/25/caption.jpg?w=720&h=480&s=1"
                },
                exp1_3: {
                    title: "Chicaque Natural Park / Route to Guadalupe",
                    desc: "Explore dreamy cloud forests. An adventure among clouds, exotic flora, and viewpoints that take your breath away in the Andean heights.",
                    img: "https://bogota.gov.co/sites/default/files/styles/1050px/public/field/image/Cerro%20Guadalupe-2.jpg"
                },
                exp2_1: {
                    title: "Simón Bolívar Metropolitan Park",
                    desc: "The green lung of the capital. A vast oasis of lakes and perfect trails to recharge energies and enjoy nature to the fullest.",
                    img: "https://bogota.gov.co/sites/default/files/styles/1050px/public/field/image/simon-bolivar.jpg"
                },
                exp2_2: {
                    title: "José Celestino Mutis Botanical Garden",
                    desc: "A biodiversity sanctuary. Walk among orchids and wax palms in an illuminated environment straight out of a fairy tale.",
                    img: "https://cdn.colombia.com/sdi/2023/07/26/jardin-botanico-de-bogota-abre-sus-puertas-en-horario-nocturno-1171405-1.webp"
                },
                exp2_3: {
                    title: "Los Novios Park",
                    desc: "Romance and tranquility meet in this picturesque lake. Feed the ducks, navigate in boats, or simply relax under century-old trees.",
                    img: "https://bogota.gov.co/sites/default/files/styles/1050px/public/Slider1_0.jpg"
                }
            },
            cultura: {
                title: "Cultural and Historical Experiences",
                sub1: "Emblematic Downtown Museums",
                sub2: "Architecture and Historical Heritage",
                exp1_1: {
                    title: "Gold Museum",
                    desc: "Discover the golden secrets of pre-Hispanic civilizations in the most impressive and magical goldsmith collection in the world.",
                    img: "https://d3nmwx7scpuzgc.cloudfront.net/sites/default/files/articulos/museo_del_oro-640x400.jpg"
                },
                exp1_2: {
                    title: "Botero Museum",
                    desc: "Be captivated by the voluminous forms and vibrant art of master Fernando Botero, in a beautiful colonial house full of charm.",
                    img: "https://media-cdn.tripadvisor.com/media/attractions-splice-spp-674x446/06/6f/09/54.jpg"
                },
                exp1_3: {
                    title: "Quinta de Bolívar House Museum",
                    desc: "Travel back in time and walk the halls and gardens where the Liberator once rested. A haven of history and peace.",
                    img: "https://www.quintadebolivar.gov.co/PublishingImages/Fachada%201.jpg"
                },
                exp2_1: {
                    title: "La Candelaria",
                    desc: "Get lost in cobbled alleys surrounded by colorful colonial facades, where every corner tells a fascinating legend of old Bogotá.",
                    img: "https://bogota.gov.co/sites/default/files/styles/1050px/public/2025-02/la_candelaria-1.jpg"
                },
                exp2_2: {
                    title: "Plaza de Bolívar and Primatial Cathedral",
                    desc: "The political and historical heart of the country. Admire the majesty of the Cathedral and the imposing presence of republican buildings.",
                    img: "https://cdn-italiani-media.italiani.it/site-bogota/sites/107/2021/11/Plaza-de-Bolivar-1000x600.jpg"
                },
                exp2_3: {
                    title: "Colón Theater",
                    desc: "A neoclassical architectural jewel. Its profusely decorated interior will transport you to a 19th-century gala night.",
                    img: "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/0c/3c/aa/40/photo1jpg.jpg?w=700&h=400&s=1"
                }
            },
            gastronomia: {
                title: "Traditional Bogotana Gastronomy",
                sub1: "Typical Dishes and Andean Broths",
                sub2: "Emblematic Market Squares",
                exp1_1: {
                    title: "Ajiaco Santafereño",
                    desc: "The soul of Bogotá on a plate. A thick and comforting soup with three types of potato, guasca, and chicken, perfect for cold days.",
                    img: "https://www.recetasnestle.com.co/sites/default/files/styles/recipe_detail_mobile/public/srh_recipes/f78cf6630b31638994b09b3b470b085c.webp?itok=ZyTkBWq_"
                },
                exp1_2: {
                    title: "Chocolate Santafereño with Almojábana",
                    desc: "A sweet and savory tradition. Dive into the ritual of dipping cheese in hot chocolate, accompanied by a soft freshly baked almojábana.",
                    img: "https://cdn-images-cr.sindyk.com/SS6tlfTfgYRTA9zpy7UGzoilzdHedBo6URF-y9NVeUg/rs:fit/w:420/h:0/aHR0cHM6Ly9vY2Np/ZGVudGUuY28vd3At/Y29udGVudC91cGxv/YWRzLzIwMjMvMDUv/YWxtb2phYmFuYS1j/aG9jb2xhdGUtYnVu/ZWxvcy5qcGc.webp?v=1"
                },
                exp1_3: {
                    title: "Hen Sancochos and Fritanga",
                    desc: "An explosion of peasant flavors. Abundant, rustic, and delicious, a true feast to share with family and friends.",
                    img: "https://www.infobae.com/resizer/v2/R4VENSPXO5DZBJ7M5CNWTKEAJQ.jpg?auth=e17bf2694a3eaf395d58a160b09cac133ff395e55f3e48295ed3c66173c5af23&smart=true&width=420&height=235&quality=85"
                },
                exp2_1: {
                    title: "Paloquemao Square",
                    desc: "A maze of colors and aromas. Discover the greatest variety of flowers, exotic fruits, and herbs in this vibrant and authentic market.",
                    img: "https://radionacional-v3.s3.amazonaws.com/s3fs-public/styles/rnal_16_9_768/public/node/article/field_image/Plaza.jpg.webp?itok=Oq087zBA"
                },
                exp2_2: {
                    title: "La Perseverancia Square",
                    desc: "The paradise of popular cuisine. Famous for its traditional cooks who prepare the best ancestral dishes with unmatched love and seasoning.",
                    img: "https://bogota.gov.co/sites/default/files/styles/1050px/public/2022-04/plaza-de-mercado-la-perseverancia.jpg"
                },
                exp2_3: {
                    title: "Flower Market",
                    desc: "A dazzling visual spectacle. Thousands of Colombian flowers of all shades and perfumes concentrate here creating an ethereal landscape.",
                    img: "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/06/ad/73/b2/mercado-de-flores.jpg?w=800&h=-1&s=1"
                }
            },
            eventos: {
                title: "Community Events, Urban Art and Fairs",
                sub1: "Park Festivals",
                sub2: "Open-Air Galleries and Urban Art",
                exp1_1: {
                    title: "Rock al Parque",
                    desc: "Feel the vibration of Latin America's largest free festival. Loud music, mosh pits, and an electrifying collective energy.",
                    img: "https://www.culturarecreacionydeporte.gov.co/sites/default/files/styles/1300/public/noticias/imagen/2024-10/rap_prensa_nueva_cinemateca_idartes_juan_santacruz_11_1_0.jpeg?itok=mNO2aZGb"
                },
                exp1_2: {
                    title: "Salsa al Parque",
                    desc: "The rhythm takes over the city. Dance under the stars to the beat of the best national and international orchestras in a great urban party.",
                    img: "https://radionacional-v3.s3.amazonaws.com/s3fs-public/styles/rnal_16_9_768/public/node/article/field_image/Salsa%20al%20parque.png.webp?itok=L_Kb0HEN"
                },
                exp1_3: {
                    title: "Jazz al Parque",
                    desc: "Melancholic and magical afternoons full of improvisation. Relax on the grass while saxophone notes float in the cold Bogotano air.",
                    img: "https://imagenes2.eltiempo.com/files/image_834_372/uploads/2023/09/04/64f638a588b62.png"
                },
                exp2_1: {
                    title: "Downtown Graffiti Route",
                    desc: "Grey walls come alive. Walk through La Candelaria and marvel at the impressive murals that tell stories of resistance and culture.",
                    img: "https://assets.turismocity.com/cdn-cgi/image/format=auto,width=500,height=440,fit=cover/Arte-urbano-en-Colombia.jpeg"
                },
                exp2_2: {
                    title: "Eje Ambiental Cultural Corridor",
                    desc: "A poetic walk along the water channel that crosses downtown, bordered by palms, storytellers, artisans, and vibrant university life.",
                    img: "https://elturismoencolombia.com/wp-content/uploads/2023/06/Avenida-Jimenez-de-Bogota-Colombia-768x462.jpg"
                },
                exp2_3: {
                    title: "Entrepreneurship Fairs and Flea Markets",
                    desc: "Find vintage treasures, antiques, and independent design in markets like Usaquén, full of bohemia, music, and Sunday charm.",
                    img: "https://d2yoo3qu6vrk5d.cloudfront.net/pulzo-lite/images-resized/PP2942721A-h-o.webp"
                }
            },
            creditos: {
                title: "Credits and Bibliography",
                author: "Author: Fausto Rosario Espitia (Engineering Student - UNAD).",
                bibTitle: "Bibliographic References"
            }
        }
    }
};

let currentLang = 'es';
let mapInstance = null;

// Routing logic
const routes = ['rutas', 'cultura', 'gastronomia', 'eventos', 'mapa', 'creditos'];

function renderContent() {
    const hash = window.location.hash.substring(1) || 'rutas';
    const mainContent = document.getElementById('app-content');
    const langData = data[currentLang];

    if (hash === 'mapa') {
        mainContent.innerHTML = `
            <div class="section-container glass" style="padding: 2rem;">
                <h2 class="section-title" data-i18n="sections.mapa.title">${currentLang === 'es' ? 'Mapa Interactivo' : 'Interactive Map'}</h2>
                <div id="map"></div>
            </div>
        `;
        initMap();
    } else if (hash === 'creditos') {
        mainContent.innerHTML = `
            <div class="section-container glass credits-container">
                <h2 class="section-title">${langData.sections.creditos.title}</h2>
                <p class="credits-author">${langData.sections.creditos.author}</p>
                <h3 class="subsection-title">${langData.sections.creditos.bibTitle}</h3>
                <ul class="credits-list">
                    <li>Costa, S. Piñeiro, O. (2014). Estrategias de comunicación multimedia. Capítulo 1. Editorial UOC.</li>
                    <li>Molina, N. Tovar, N. Sánchez, L. (2022). Proceso de formulación y gestión de proyectos de investigación. Sello Editorial UNAD.</li>
                    <li>Muñoz, C. González, S. (2009). El diseño de materiales de aprendizaje multimedia. Bubok Publishing S.L.</li>
                    <li>Perles, J. (2025). UF1586 Integración de la funcionalidad en productos multimedia. IC Editorial.</li>
                    <li>Saza, Ilber, D. (2019-2020). [Serie de Objetos Virtuales Informativos sobre Adobe Animate y Captivate]. UNAD.</li>
                </ul>
            </div>
        `;
    } else if (routes.includes(hash)) {
        const sec = langData.sections[hash];
        mainContent.innerHTML = `
            <div class="section-container">
                <h2 class="section-title">${sec.title}</h2>
                
                <div class="glass" style="padding: 2rem; border-radius: 20px; margin-bottom: 3rem;">
                    <h3 class="subsection-title">${sec.sub1}</h3>
                    <div class="grid-container">
                        ${createCard(sec.exp1_1)}
                        ${createCard(sec.exp1_2)}
                        ${createCard(sec.exp1_3)}
                    </div>
                </div>

                <div class="glass" style="padding: 2rem; border-radius: 20px;">
                    <h3 class="subsection-title">${sec.sub2}</h3>
                    <div class="grid-container">
                        ${createCard(sec.exp2_1)}
                        ${createCard(sec.exp2_2)}
                        ${createCard(sec.exp2_3)}
                    </div>
                </div>
            </div>
        `;
    }
    updateNavTranslations();
}

function createCard(exp) {
    return `
        <div class="card glass">
            <img src="${exp.img}" alt="${exp.title}" class="card-img" loading="lazy">
            <div class="card-content">
                <h4 class="card-title">${exp.title}</h4>
                <p class="card-text">${exp.desc}</p>
            </div>
        </div>
    `;
}

function initMap() {
    if (mapInstance) {
        mapInstance.remove();
    }
    
    // Bogota coordinates
    mapInstance = L.map('map').setView([4.6097, -74.0817], 12);
    
    L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}', {
        attribution: 'Tiles &copy; Esri &mdash; Source: Esri, DeLorme, NAVTEQ, USGS',
        maxZoom: 19
    }).addTo(mapInstance);

    const locations = [
        { name: 'Monserrate', lat: 4.6053, lng: -74.0555 },
        { name: 'Museo del Oro', lat: 4.6018, lng: -74.0718 },
        { name: 'La Candelaria', lat: 4.5968, lng: -74.0734 },
        { name: 'Parque Simón Bolívar', lat: 4.6582, lng: -74.0945 }
    ];

    locations.forEach(loc => {
        L.marker([loc.lat, loc.lng]).addTo(mapInstance)
            .bindPopup(`<b>${loc.name}</b>`);
    });
}

// Translation logic
function toggleLanguage() {
    currentLang = currentLang === 'es' ? 'en' : 'es';
    document.getElementById('lang-toggle').innerText = currentLang === 'es' ? 'EN' : 'ES';
    renderContent();
}

function updateNavTranslations() {
    const langData = data[currentLang].nav;
    document.querySelector('[data-i18n="brand"]').innerText = langData.brand;
    document.querySelector('[data-i18n="nav_rutas"]').innerText = langData.rutas;
    document.querySelector('[data-i18n="nav_cultura"]').innerText = langData.cultura;
    document.querySelector('[data-i18n="nav_gastronomia"]').innerText = langData.gastronomia;
    document.querySelector('[data-i18n="nav_eventos"]').innerText = langData.eventos;
    document.querySelector('[data-i18n="nav_mapa"]').innerText = langData.mapa;
    document.querySelector('[data-i18n="nav_creditos"]').innerText = langData.creditos;
}

// Event Listeners
window.addEventListener('hashchange', renderContent);
document.getElementById('lang-toggle').addEventListener('click', toggleLanguage);

// Initialize
window.addEventListener('DOMContentLoaded', () => {
    if (!window.location.hash) {
        window.location.hash = '#rutas';
    } else {
        renderContent();
    }
});
