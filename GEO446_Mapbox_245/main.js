//token
mapboxgl.accessToken = "pk.eyJ1IjoibWVlazluZyIsImEiOiJjbW4yeWwzcnIxYzdiMnJxc3E3bjRsa2t2In0.vHWKpoI1EHGSAbbzqXbKJg"

//1. create map
var map = new mapboxgl.Map({
    container: 'map', // container id
    style: 'mapbox://styles/mapbox/streets-v11', // stylesheet location
    center: [100.5, 13.7], // starting position [lng, lat]
    zoom: 5,   // starting zoom
    projection: 'mercator' // display the map as a 3D globe
});
// =====================================

// 2) Add map controls

// =====================================

map.addControl(new mapboxgl.NavigationControl(), 'top-right');

map.addControl(new mapboxgl.ScaleControl(), 'bottom-left');

 

// =====================================

// 3) Load vector tileset and add layer

// =====================================

map.on('load', () => {
    // Define source ที่ถูก
    map.addSource('roads-source', {
        type: 'vector',
        url: 'mapbox://meek9ng.o6zdv4h20mzn'
    });

    // Layer 1 - Polygon
    map.addLayer({
        id: 'bangkok_district_topo',
        type: 'fill',  // แก้เป็น 'fill'
        source: 'roads-source',  // ใช้ source เดียวกัน
        'source-layer': '6ed50678779e563dc447',
        paint: {
            'fill-color': '#ff4d4d',
            'fill-opacity': 0.5
        }
    });

    // Layer 2 - Point
    map.addLayer({
        id: 'hospital_district_topo',
        type: 'circle',  // แก้เป็น 'circle'
        source: 'roads-source',
        'source-layer': '5a6f132ec339cdda22ee',
        minzoom: 0,
        maxzoom: 24,
        paint: {
            'circle-color': '#4d94ff',
            'circle-radius': [
                'interpolate',
                ['linear'],
                ['zoom'],
                5, 4,
                15, 8
            ],
            'circle-opacity': 0.8,
            'circle-stroke-width': 2,
            'circle-stroke-color': '#fff'
        }
    });

    console.log('Layer added');

    // Add layer toggle functionality
    document.getElementById('district-toggle').addEventListener('change', (e) => {
        map.setLayoutProperty(
            'bangkok_district_topo',
            'visibility',
            e.target.checked ? 'visible' : 'none'
        );
    });

    document.getElementById('hospital-toggle').addEventListener('change', (e) => {
        map.setLayoutProperty(
            'hospital_district_topo',
            'visibility',
            e.target.checked ? 'visible' : 'none'
        );
    });

});

 

// =====================================

// 4) Popup on click

// =====================================

map.on('click', 'hospital_district_topo', (e) => {

    const feature = e.features[0];

    const props = feature.properties || {};

 

    const popupHTML = `

        <div style="font-size: 13px; line-height: 1.5;">

            <b>Hospital</b><br>

            <pre style="margin: 6px 0 0; white-space: pre-wrap;">${JSON.stringify(props, null, 2)}</pre>

        </div>

    `;

 

    new mapboxgl.Popup()

        .setLngLat(e.lngLat)

        .setHTML(popupHTML)

        .addTo(map);

});

map.on('click', 'bangkok_district_topo', (e) => {

    const feature = e.features[0];

    const props = feature.properties || {};

 

    const popupHTML = `

        <div style="font-size: 13px; line-height: 1.5;">

            <b>Bangkok District</b><br>

            <pre style="margin: 6px 0 0; white-space: pre-wrap;">${JSON.stringify(props, null, 2)}</pre>

        </div>

    `;

 

    new mapboxgl.Popup()

        .setLngLat(e.lngLat)

        .setHTML(popupHTML)

        .addTo(map);

});

 

// =====================================

// 5) Change cursor on hover

// =====================================

map.on('mouseenter', 'hospital_district_topo', () => {

    map.getCanvas().style.cursor = 'pointer';

});

 

map.on('mouseleave', 'hospital_district_topo', () => {

    map.getCanvas().style.cursor = '';

});

map.on('mouseenter', 'bangkok_district_topo', () => {

    map.getCanvas().style.cursor = 'pointer';

});

 

map.on('mouseleave', 'bangkok_district_topo', () => {

    map.getCanvas().style.cursor = '';

});


